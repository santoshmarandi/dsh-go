const DEFAULT_CDP_URL = 'http://127.0.0.1:9222'
const TERMUX_FORWARD_CMD = 'adb forward tcp:9222 localabstract:chrome_devtools_remote'

export function getCdpBaseUrl() {
  const raw = (process.env.DSH_CDP_URL || DEFAULT_CDP_URL).trim()
  return raw.replace(/\/+$/, '')
}

function combineSignals(signal, timeoutMs) {
  const timer = AbortSignal.timeout(timeoutMs)
  return signal ? AbortSignal.any([signal, timer]) : timer
}

export async function cdpHttpJson(path, { method = 'GET', signal, timeoutMs = 5000 } = {}) {
  const base = getCdpBaseUrl()
  const url = `${base}${path}`
  let res
  try {
    res = await fetch(url, { method, signal: combineSignals(signal, timeoutMs) })
  } catch (err) {
    const msg = err?.cause?.code || err?.message || String(err)
    throw new Error(
      `Chrome CDP unreachable at ${base} (${msg}). Forward Android Chrome DevTools first: "${TERMUX_FORWARD_CMD}" (e.g. in Termux with Wireless Debugging / adb).`,
    )
  }
  const text = await res.text()
  if (!res.ok) {
    throw new Error(`CDP HTTP ${res.status} on ${path}: ${text.slice(0, 300)}`)
  }
  return text ? JSON.parse(text) : null
}

export async function getBrowserVersion(signal) {
  return cdpHttpJson('/json/version', { signal, timeoutMs: 4000 })
}

export async function listTargets({ includeAll = false, signal } = {}) {
  const raw = await cdpHttpJson('/json/list', { signal, timeoutMs: 5000 })
  const list = Array.isArray(raw) ? raw : []
  return list
    .filter((t) => includeAll || t.type === 'page')
    .map((t) => ({
      id: String(t.id || ''),
      type: String(t.type || ''),
      title: String(t.title || ''),
      url: String(t.url || ''),
      wsUrl: normalizeWsUrl(t.webSocketDebuggerUrl),
    }))
}

function normalizeWsUrl(rawWsUrl) {
  if (!rawWsUrl || typeof rawWsUrl !== 'string') return ''
  try {
    const base = new URL(getCdpBaseUrl())
    const ws = new URL(rawWsUrl)
    ws.hostname = base.hostname
    ws.port = base.port || (base.protocol === 'https:' ? '443' : '80')
    ws.protocol = base.protocol === 'https:' ? 'wss:' : 'ws:'
    return ws.toString()
  } catch {
    return rawWsUrl
  }
}

export async function resolvePageTarget(targetId, signal) {
  const targets = await listTargets({ includeAll: false, signal })
  if (targetId) {
    const found = targets.find((t) => t.id === targetId)
    if (!found) {
      throw new Error(`Chrome tab "${targetId}" not found. Call cdp_tabs to list open tabs.`)
    }
    if (!found.wsUrl) throw new Error(`Tab "${targetId}" has no WebSocket debugger URL.`)
    return found
  }
  const first = targets.find((t) => t.wsUrl && !t.url.startsWith('devtools://')) || targets.find((t) => t.wsUrl)
  if (!first) throw new Error('No open Chrome page tab found. Call cdp_open to open a tab.')
  return first
}

export async function openTab(url = 'about:blank', signal) {
  const { targetId } = await withBrowserSession(
    ({ send }) => send('Target.createTarget', { url }),
    { signal },
  )
  await new Promise((r) => setTimeout(r, 150))
  const found = await resolvePageTarget(String(targetId), signal).catch(() => null)
  return found || {
    id: String(targetId || ''),
    type: 'page',
    title: '',
    url,
    wsUrl: normalizeWsUrl(`${getCdpBaseUrl().replace(/^http/, 'ws')}/devtools/page/${targetId}`),
  }
}

export async function activateTab(targetId, signal) {
  await withBrowserSession(
    ({ send }) => send('Target.activateTarget', { targetId }),
    { signal },
  )
  return resolvePageTarget(targetId, signal)
}

export async function closeTab(targetId, signal) {
  await withBrowserSession(
    ({ send }) => send('Target.closeTarget', { targetId }),
    { signal },
  )
  return { closed: true, targetId }
}

export async function withBrowserSession(fn, { signal, timeoutMs = 15000 } = {}) {
  const ver = await getBrowserVersion(signal)
  const wsUrl = normalizeWsUrl(ver?.webSocketDebuggerUrl)
  if (!wsUrl) throw new Error('Browser WebSocket debugger URL missing from /json/version')
  return connectWsSession(wsUrl, { target: { id: 'browser', url: '' }, fn, signal, timeoutMs })
}

export async function withCdpSession(targetId, fn, { signal, timeoutMs = 20000 } = {}) {
  const target = await resolvePageTarget(targetId, signal)
  return connectWsSession(target.wsUrl, { target, fn, signal, timeoutMs })
}

async function connectWsSession(wsUrl, { target, fn, signal, timeoutMs = 20000 }) {
  const WS = globalThis.WebSocket
  if (typeof WS !== 'function') {
    throw new Error('Global WebSocket is unavailable in this Node.js runtime.')
  }

  const ws = new WS(wsUrl)
  let nextId = 1
  const pending = new Map()
  const listeners = new Map()
  let closed = false

  const cleanup = () => {
    if (closed) return
    closed = true
    for (const { reject, timer } of pending.values()) {
      clearTimeout(timer)
      reject(new Error('CDP WebSocket closed'))
    }
    pending.clear()
    listeners.clear()
    try { ws.close() } catch {}
  }

  const onAbort = () => cleanup()
  signal?.addEventListener('abort', onAbort, { once: true })

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      cleanup()
      reject(new Error(`Timed out connecting to CDP tab ${target.id}`))
    }, Math.min(timeoutMs, 6000))

    ws.addEventListener('open', () => {
      clearTimeout(timer)
      resolve()
    }, { once: true })

    ws.addEventListener('error', (ev) => {
      clearTimeout(timer)
      cleanup()
      reject(new Error(`CDP WebSocket error: ${ev?.message || 'connection failed'}`))
    }, { once: true })

    ws.addEventListener('message', (ev) => {
      let msg
      try {
        msg = JSON.parse(typeof ev.data === 'string' ? ev.data : String(ev.data))
      } catch {
        return
      }
      if (typeof msg.id === 'number' && pending.has(msg.id)) {
        const entry = pending.get(msg.id)
        pending.delete(msg.id)
        clearTimeout(entry.timer)
        if (msg.error) {
          entry.reject(new Error(`CDP ${entry.method}: ${msg.error.message || JSON.stringify(msg.error)}`))
        } else {
          entry.resolve(msg.result ?? {})
        }
        return
      }
      if (msg.method && listeners.has(msg.method)) {
        for (const cb of [...listeners.get(msg.method)]) {
          try { cb(msg.params ?? {}) } catch {}
        }
      }
    })

    ws.addEventListener('close', () => cleanup(), { once: true })
  })

  const send = (method, params = {}, callTimeoutMs = 12000) => {
    if (closed) return Promise.reject(new Error('CDP session is closed'))
    const id = nextId++
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`CDP call timed out: ${method}`))
      }, callTimeoutMs)
      pending.set(id, { method, resolve, reject, timer })
      ws.send(JSON.stringify({ id, method, params }))
    })
  }

  const onceEvent = (method, waitMs = 10000) => new Promise((resolve) => {
    const set = listeners.get(method) || new Set()
    listeners.set(method, set)
    const timer = setTimeout(() => {
      set.delete(handler)
      resolve(false)
    }, waitMs)
    const handler = () => {
      clearTimeout(timer)
      set.delete(handler)
      resolve(true)
    }
    set.add(handler)
  })

  try {
    return await fn({ target, send, onceEvent })
  } finally {
    signal?.removeEventListener('abort', onAbort)
    cleanup()
  }
}

export async function evalInSession(send, expression) {
  const res = await send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  })
  if (res.exceptionDetails) {
    const desc = res.exceptionDetails.exception?.description || res.exceptionDetails.text || 'Evaluation failed'
    throw new Error(desc)
  }
  return res.result?.value
}
