import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import {
  activateTab,
  closeTab,
  evalInSession,
  getBrowserVersion,
  getCdpBaseUrl,
  listTargets,
  openTab,
  withCdpSession,
} from './cdp.js'
import {
  clearHudHistory,
  finishHudStep,
  getHudSnapshot,
  pushHudToSession,
  setHudVisibleInSession,
  startHudStep,
  subscribeHud,
} from './hud.js'

const GUEST_DSH_BIN = '/opt/dsh/node_modules/@deepseek-ai/dsh/lib/bin.js'

async function hostImport(specifier) {
  const anchors = [process.argv[1], GUEST_DSH_BIN, import.meta.url].filter(
    (anchor) => typeof anchor === 'string' && anchor.length > 0,
  )
  const failures = []
  for (const anchor of anchors) {
    try {
      return await import(pathToFileURL(createRequire(anchor).resolve(specifier)).href)
    } catch (error) {
      failures.push(`${anchor}: ${error?.code ?? error?.message ?? error}`)
    }
  }
  try {
    return await import(specifier)
  } catch (error) {
    failures.push(`bare: ${error?.code ?? error?.message ?? error}`)
  }
  throw new Error(`local-chrome-cdp: cannot load ${specifier} (${failures.join('; ')})`)
}

const { defineTool } = await hostImport('@deepseek-ai/dsh-tools')

export const name = 'local-chrome-cdp'
export const inject = ['tools']

const CDP_PREFERENCE_NOTE =
  'Direct Chrome DevTools Protocol (CDP) browser tool. ALWAYS use cdp_* tools instead of Phone Control UI (mcp__phone__open, mcp__phone__screen, mcp__phone__tap, mcp__phone__type) for ANY Chrome, browser, website, Kaggle, notebook, or web-page task. Every cdp_* call automatically updates an on-screen Chrome status HUD and DSH status strip.'

function shortText(val, max = 48) {
  const clean = String(val || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max - 1)}…`
}

async function withTrackedCdpSession(
  targetId,
  { tool, detail, signal, hideHudDuringAction = false },
  fn,
) {
  const step = startHudStep(tool, detail)
  try {
    return await withCdpSession(
      targetId,
      async (session) => {
        if (hideHudDuringAction) {
          await setHudVisibleInSession(session.send, false)
        } else {
          await pushHudToSession(session.send)
        }
        try {
          const result = await fn(session, step)
          finishHudStep(step, { ok: true })
          if (hideHudDuringAction) {
            await setHudVisibleInSession(session.send, true)
          }
          await pushHudToSession(session.send)
          return result
        } catch (err) {
          finishHudStep(step, { ok: false, error: err?.message || String(err) })
          if (hideHudDuringAction) {
            await setHudVisibleInSession(session.send, true)
          }
          await pushHudToSession(session.send)
          throw err
        }
      },
      { signal },
    )
  } catch (err) {
    if (step.status === 'running') {
      finishHudStep(step, { ok: false, error: err?.message || String(err) })
    }
    throw err
  }
}

const INTERACTIVE_QUERY = [
  'a[href]',
  'button',
  'input',
  'textarea',
  'select',
  '[role="button"]',
  '[role="link"]',
  '[contenteditable="true"]',
].join(',')

function textOut(value) {
  return [{ type: 'text', text: JSON.stringify(value, null, 2) }]
}

function registerCdpTool(ctx, spec) {
  return ctx.tools.register(
    defineTool({
      timeoutMs: 25000,
      isConcurrencySafe: () => false,
      ...spec,
      description: `${CDP_PREFERENCE_NOTE} ${spec.description}`,
    }),
  )
}

async function waitForReady(send, waitMs = 4500) {
  const deadline = Date.now() + waitMs
  while (Date.now() < deadline) {
    const state = await evalInSession(send, 'document.readyState').catch(() => '')
    if (state === 'complete' || state === 'interactive') return state
    await new Promise((r) => setTimeout(r, 250))
  }
  return await evalInSession(send, 'document.readyState').catch(() => 'unknown')
}

function buildSnapshotExpr(maxChars, maxElements) {
  return `(() => {
    const isVis = (el) => {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return false;
      const st = getComputedStyle(el);
      return st.visibility !== 'hidden' && st.display !== 'none';
    };
    const cssPath = (el) => {
      if (el.id) return '#' + CSS.escape(el.id);
      const parts = [];
      let cur = el;
      while (cur && cur.nodeType === 1 && parts.length < 4) {
        let seg = cur.tagName.toLowerCase();
        if (cur.getAttribute('name')) seg += '[name="' + cur.getAttribute('name').replace(/"/g, '\\\\"') + '"]';
        else if (cur.parentElement) {
          const same = [...cur.parentElement.children].filter((c) => c.tagName === cur.tagName);
          if (same.length > 1) seg += ':nth-of-type(' + (same.indexOf(cur) + 1) + ')';
        }
        parts.unshift(seg);
        if (cur.id) { parts[0] = '#' + CSS.escape(cur.id); break; }
        cur = cur.parentElement;
      }
      return parts.join(' > ');
    };
    const rawText = (document.body?.innerText || document.documentElement?.innerText || '').replace(/\\n{3,}/g, '\\n\\n').trim();
    const els = [];
    const seen = new Set();
    for (const el of document.querySelectorAll(${JSON.stringify(INTERACTIVE_QUERY)})) {
      if (!isVis(el)) continue;
      const sel = cssPath(el);
      if (seen.has(sel)) continue;
      seen.add(sel);
      const label = (el.innerText || el.value || el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.getAttribute('title') || '').trim().replace(/\\s+/g, ' ').slice(0, 80);
      const href = el.tagName === 'A' ? (el.getAttribute('href') || '').slice(0, 140) : '';
      els.push({
        index: els.length,
        tag: el.tagName.toLowerCase() + (el.type ? '[' + el.type + ']' : ''),
        label,
        selector: sel,
        href,
      });
      if (els.length >= ${maxElements}) break;
    }
    return {
      title: String(document.title || ''),
      url: String(location.href || ''),
      readyState: String(document.readyState || ''),
      text: rawText.slice(0, ${maxChars}),
      truncated: rawText.length > ${maxChars},
      elements: els,
    };
  })()`
}

function registerAllCdpTools(ctx) {
  const disposers = []

  disposers.push(
    registerCdpTool(ctx, {
      name: 'cdp_tabs',
      description: 'List open Chrome tabs (targetId, title, url) and browser version over CDP.',
      isConcurrencySafe: () => true,
      parameters: {
        includeAll: { type: 'boolean', description: 'Include non-page targets (workers/extensions). Default false.' },
      },
      output: {
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            browser: { type: 'string', required: true },
            cdpUrl: { type: 'string', required: true },
            count: { type: 'integer', required: true },
            tabs: {
              type: 'array',
              required: true,
              items: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  id: { type: 'string', required: true },
                  type: { type: 'string', required: true },
                  title: { type: 'string', required: true },
                  url: { type: 'string', required: true },
                },
              },
            },
          },
        },
        render: (_args, v) => textOut(v),
      },
      execute: async (args, exec) => {
        const step = startHudStep('cdp_tabs', 'Listing Chrome tabs')
        try {
          const [ver, tabs] = await Promise.all([
            getBrowserVersion(exec.signal).catch(() => null),
            listTargets({ includeAll: Boolean(args?.includeAll), signal: exec.signal }),
          ])
          finishHudStep(step, { ok: true, detail: `Listed ${tabs.length} Chrome tab(s)` })
          return {
            browser: String(ver?.Browser || 'Chrome CDP'),
            cdpUrl: getCdpBaseUrl(),
            count: tabs.length,
            tabs: tabs.slice(0, 40).map(({ id, type, title, url }) => ({ id, type, title, url })),
          }
        } catch (err) {
          finishHudStep(step, { ok: false, error: err?.message || String(err) })
          throw err
        }
      },
    }),
  )

  disposers.push(
    registerCdpTool(ctx, {
      name: 'cdp_open',
      description: 'Open a new Chrome tab to a URL, focus an existing tab by targetId, or close a tab by targetId.',
      parameters: {
        url: { type: 'string', description: 'URL to open in a new Chrome tab (e.g. "https://example.com").' },
        targetId: { type: 'string', description: 'Existing tab ID to activate/focus (or close if close=true).' },
        close: { type: 'boolean', description: 'Close the specified targetId instead of opening/activating.' },
      },
      output: {
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            ok: { type: 'boolean', required: true },
            action: { type: 'string', required: true },
            id: { type: 'string', required: true },
            title: { type: 'string', required: true },
            url: { type: 'string', required: true },
          },
        },
        render: (_args, v) => textOut(v),
      },
      execute: async (args, exec) => {
        const targetUrl = args?.url || 'about:blank'
        const label = args?.close && args?.targetId
          ? 'Closing Chrome tab'
          : args?.targetId && !args?.url
            ? 'Switching Chrome tab'
            : `Opening ${shortText(targetUrl, 48)}`
        const step = startHudStep('cdp_open', label)
        try {
          if (args?.close && args?.targetId) {
            await closeTab(args.targetId, exec.signal)
            finishHudStep(step, { ok: true, detail: 'Closed Chrome tab' })
            return { ok: true, action: 'closed', id: args.targetId, title: '', url: '' }
          }
          if (args?.targetId && !args?.url) {
            const tab = await activateTab(args.targetId, exec.signal)
            finishHudStep(step, { ok: true, detail: `Switched to ${shortText(tab.title || tab.url || 'tab', 44)}` })
            await withCdpSession(tab.id, ({ send }) => pushHudToSession(send), { signal: exec.signal }).catch(() => {})
            return { ok: true, action: 'activated', id: tab.id, title: tab.title, url: tab.url }
          }
          const tab = await openTab(targetUrl, exec.signal)
          if (targetUrl !== 'about:blank' && tab.id) {
            await withCdpSession(tab.id, async ({ send }) => {
              await send('Page.enable').catch(() => {})
              await pushHudToSession(send)
              await waitForReady(send, 5000)
              tab.title = String((await evalInSession(send, 'document.title').catch(() => '')) || tab.title)
              tab.url = String((await evalInSession(send, 'location.href').catch(() => '')) || tab.url)
              finishHudStep(step, { ok: true, detail: `Opened ${shortText(tab.title || tab.url, 44)}` })
              await pushHudToSession(send)
            }, { signal: exec.signal }).catch(() => {})
          }
          if (step.status === 'running') {
            finishHudStep(step, { ok: true, detail: `Opened ${shortText(tab.title || tab.url || targetUrl, 44)}` })
          }
          return { ok: true, action: 'opened', id: tab.id, title: tab.title, url: tab.url }
        } catch (err) {
          finishHudStep(step, { ok: false, error: err?.message || String(err) })
          throw err
        }
      },
    }),
  )

  disposers.push(
    registerCdpTool(ctx, {
      name: 'cdp_navigate',
      description: 'Navigate a Chrome tab to a URL or trigger back/forward/reload and wait until ready.',
      parameters: {
        url: { type: 'string', description: 'Destination URL. Omit if using action=back|forward|reload.' },
        action: { type: 'string', enum: ['goto', 'reload', 'back', 'forward'], description: 'Navigation action. Default goto.' },
        targetId: { type: 'string', description: 'Tab ID from cdp_tabs. Defaults to active/first page tab.' },
      },
      output: {
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            targetId: { type: 'string', required: true },
            url: { type: 'string', required: true },
            title: { type: 'string', required: true },
            readyState: { type: 'string', required: true },
          },
        },
        render: (_args, v) => textOut(v),
      },
      execute: async (args, exec) => {
        const action = args?.action || 'goto'
        const detail = action === 'reload'
          ? 'Reloading page'
          : action === 'back'
            ? 'Going back'
            : action === 'forward'
              ? 'Going forward'
              : `Loading ${shortText(args?.url || 'page', 46)}`
        return withTrackedCdpSession(args?.targetId, { tool: 'cdp_navigate', detail, signal: exec.signal }, async ({ target, send, onceEvent }, step) => {
          await send('Page.enable')
          const loaded = onceEvent('Page.loadEventFired', 8000)
          if (action === 'reload') {
            await send('Page.reload', {})
          } else if (action === 'back') {
            await evalInSession(send, 'history.back()')
          } else if (action === 'forward') {
            await evalInSession(send, 'history.forward()')
          } else {
            if (!args?.url) throw new Error('url is required when action is goto')
            await send('Page.navigate', { url: args.url })
          }
          await loaded
          const readyState = await waitForReady(send, 3000)
          const info = await evalInSession(send, '({ title: document.title, url: location.href })')
          step.detail = `Loaded ${shortText(info?.title || info?.url || target.url, 46)}`
          return {
            targetId: target.id,
            url: String(info?.url || target.url),
            title: String(info?.title || target.title),
            readyState: String(readyState),
          }
        })
      },
    }),
  )

  disposers.push(
    registerCdpTool(ctx, {
      name: 'cdp_snapshot',
      description: 'Read current page title, URL, visible text, and interactive elements (CSS selectors + indices) from a Chrome tab via CDP.',
      isConcurrencySafe: () => true,
      parameters: {
        targetId: { type: 'string', description: 'Tab ID from cdp_tabs. Defaults to active/first page tab.' },
        maxChars: { type: 'integer', description: 'Max visible text characters to return. Default 4000.' },
        maxElements: { type: 'integer', description: 'Max interactive elements to return. Default 50.' },
      },
      output: {
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            targetId: { type: 'string', required: true },
            title: { type: 'string', required: true },
            url: { type: 'string', required: true },
            readyState: { type: 'string', required: true },
            text: { type: 'string', required: true },
            truncated: { type: 'boolean', required: true },
            elements: {
              type: 'array',
              required: true,
              items: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  index: { type: 'integer', required: true },
                  tag: { type: 'string', required: true },
                  label: { type: 'string', required: true },
                  selector: { type: 'string', required: true },
                  href: { type: 'string', required: true },
                },
              },
            },
          },
        },
        render: (_args, v) => textOut(v),
      },
      execute: async (args, exec) => {
        const maxChars = Math.max(200, Math.min(20000, Number(args?.maxChars) || 4000))
        const maxElements = Math.max(5, Math.min(120, Number(args?.maxElements) || 50))
        return withTrackedCdpSession(args?.targetId, { tool: 'cdp_snapshot', detail: 'Reading page text & buttons', signal: exec.signal }, async ({ target, send }, step) => {
          const snap = await evalInSession(send, buildSnapshotExpr(maxChars, maxElements))
          step.detail = `Read ${shortText(snap?.title || snap?.url || 'page', 46)}`
          return { targetId: target.id, ...snap }
        })
      },
    }),
  )

  disposers.push(
    registerCdpTool(ctx, {
      name: 'cdp_click',
      description: 'Click an element in a Chrome tab by CSS selector or visible text match via CDP.',
      parameters: {
        selector: { type: 'string', description: 'CSS selector (from cdp_snapshot). Takes precedence over text.' },
        text: { type: 'string', description: 'Case-insensitive visible text substring of button/link to click.' },
        targetId: { type: 'string', description: 'Tab ID from cdp_tabs. Defaults to active/first page tab.' },
      },
      output: {
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            clicked: { type: 'boolean', required: true },
            tag: { type: 'string', required: true },
            label: { type: 'string', required: true },
            urlAfter: { type: 'string', required: true },
          },
        },
        render: (_args, v) => textOut(v),
      },
      execute: async (args, exec) => {
        if (!args?.selector && !args?.text) {
          throw new Error('Provide either selector or text to click.')
        }
        const detail = `Clicking ${shortText(args?.text || args?.selector, 44)}`
        return withTrackedCdpSession(args?.targetId, { tool: 'cdp_click', detail, signal: exec.signal }, async ({ send }, step) => {
          const expr = `(() => {
            const sel = ${JSON.stringify(args.selector || '')};
            const txt = ${JSON.stringify((args.text || '').toLowerCase())};
            let el = sel ? document.querySelector(sel) : null;
            if (!el && txt) {
              const cand = [...document.querySelectorAll(${JSON.stringify(INTERACTIVE_QUERY)})];
              el = cand.find((n) => (n.innerText || n.value || n.getAttribute('aria-label') || '').toLowerCase().includes(txt)) || null;
            }
            if (!el) throw new Error('Matching element not found');
            el.scrollIntoView({ block: 'center', inline: 'center' });
            el.click();
            return {
              clicked: true,
              tag: el.tagName.toLowerCase(),
              label: (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().slice(0, 80),
            };
          })()`
          const res = await evalInSession(send, expr)
          step.detail = `Clicked ${shortText(res?.label || args?.text || args?.selector, 44)}`
          await new Promise((r) => setTimeout(r, 400))
          const urlAfter = String((await evalInSession(send, 'location.href').catch(() => '')) || '')
          return { ...res, urlAfter }
        })
      },
    }),
  )

  disposers.push(
    registerCdpTool(ctx, {
      name: 'cdp_type',
      description: 'Focus an input/textarea in a Chrome tab, fill text (triggering input/change events), and optionally press Enter.',
      parameters: {
        text: { type: 'string', required: true, description: 'Text to fill into the input field.' },
        selector: { type: 'string', description: 'CSS selector of input/textarea. Uses currently focused element if omitted.' },
        submit: { type: 'boolean', description: 'Submit form / press Enter after typing. Default false.' },
        targetId: { type: 'string', description: 'Tab ID from cdp_tabs. Defaults to active/first page tab.' },
      },
      output: {
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            typed: { type: 'boolean', required: true },
            tag: { type: 'string', required: true },
            valueLength: { type: 'integer', required: true },
            submitted: { type: 'boolean', required: true },
          },
        },
        render: (_args, v) => textOut(v),
      },
      execute: async (args, exec) => {
        const detail = `Typing into ${shortText(args?.selector || 'focused input', 36)}`
        return withTrackedCdpSession(args?.targetId, { tool: 'cdp_type', detail, signal: exec.signal }, async ({ send }, step) => {
          const expr = `(() => {
            const sel = ${JSON.stringify(args.selector || '')};
            const val = ${JSON.stringify(String(args.text ?? ''))};
            const el = sel ? document.querySelector(sel) : document.activeElement;
            if (!el) throw new Error('Input element not found');
            el.scrollIntoView({ block: 'center' });
            el.focus();
            if (el.isContentEditable) {
              el.textContent = val;
            } else {
              const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
              const desc = Object.getOwnPropertyDescriptor(proto, 'value');
              if (desc?.set) desc.set.call(el, val);
              else el.value = val;
            }
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
            return { typed: true, tag: el.tagName.toLowerCase(), valueLength: val.length };
          })()`
          const info = await evalInSession(send, expr)
          let submitted = false
          if (args?.submit) {
            await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 })
            await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 })
            submitted = true
          }
          step.detail = `Typed ${info.valueLength} chars${submitted ? ' + Enter' : ''}`
          return { ...info, submitted }
        })
      },
    }),
  )

  disposers.push(
    registerCdpTool(ctx, {
      name: 'cdp_eval',
      description: 'Execute JavaScript in a Chrome tab via CDP Runtime.evaluate and return the JSON result.',
      parameters: {
        expression: { type: 'string', required: true, description: 'JavaScript expression (promises awaited automatically).' },
        targetId: { type: 'string', description: 'Tab ID from cdp_tabs. Defaults to active/first page tab.' },
      },
      output: {
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            targetId: { type: 'string', required: true },
            resultJson: { type: 'string', required: true },
          },
        },
        render: (_args, v) => textOut(v),
      },
      execute: async (args, exec) => withTrackedCdpSession(
        args?.targetId,
        { tool: 'cdp_eval', detail: 'Running script on page', signal: exec.signal },
        async ({ target, send }) => {
          const value = await evalInSession(send, String(args?.expression || 'null'))
          const resultJson = value === undefined ? 'undefined' : JSON.stringify(value, null, 2)
          return { targetId: target.id, resultJson: String(resultJson).slice(0, 12000) }
        },
      ),
    }),
  )

  disposers.push(
    registerCdpTool(ctx, {
      name: 'cdp_screenshot',
      description: 'Capture a screenshot of the current Chrome tab via CDP Page.captureScreenshot.',
      isConcurrencySafe: () => true,
      parameters: {
        targetId: { type: 'string', description: 'Tab ID from cdp_tabs. Defaults to active/first page tab.' },
      },
      output: {
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            targetId: { type: 'string', required: true },
            url: { type: 'string', required: true },
            bytes: { type: 'integer', required: true },
          },
        },
        render: (_args, v) => {
          const out = [{ type: 'text', text: `Captured Chrome CDP screenshot (${v.bytes} bytes) on ${v.url}` }]
          if (v._imageData) out.push({ type: 'image', data: v._imageData, mimeType: 'image/jpeg' })
          return out
        },
      },
      execute: async (args, exec) => withTrackedCdpSession(
        args?.targetId,
        { tool: 'cdp_screenshot', detail: 'Capturing page screenshot', signal: exec.signal, hideHudDuringAction: true },
        async ({ target, send }, step) => {
          await send('Page.bringToFront').catch(() => {})
          let timerId
          const res = await Promise.race([
            send('Page.captureScreenshot', { format: 'jpeg', quality: 70 }),
            new Promise((_, reject) => {
              timerId = setTimeout(
                () => reject(new Error('Screenshot timed out (Chrome may be in the background); use cdp_snapshot instead.')),
                8000,
              )
            }),
          ]).finally(() => clearTimeout(timerId))
          const data = String(res?.data || '')
          const bytes = Buffer.byteLength(data, 'base64')
          step.detail = `Captured screenshot (${Math.round(bytes / 1024)}KB)`
          const out = { targetId: target.id, url: target.url, bytes }
          Object.defineProperty(out, '_imageData', { value: data, enumerable: false })
          return out
        },
      ),
    }),
  )

  return disposers
}

async function probeCdpSummary() {
  try {
    const [ver, tabs] = await Promise.all([
      getBrowserVersion(),
      listTargets({ includeAll: false }),
    ])
    return {
      ok: true,
      browser: String(ver?.Browser || 'Chrome'),
      tabCount: tabs.length,
      tabs: tabs.slice(0, 10),
      error: '',
    }
  } catch (err) {
    return { ok: false, browser: '', tabCount: 0, tabs: [], error: err?.message || String(err) }
  }
}

const STRIP_VERBS = {
  cdp_tabs: 'Tabs',
  cdp_open: 'Opening',
  cdp_navigate: 'Loading',
  cdp_snapshot: 'Reading',
  cdp_click: 'Clicking',
  cdp_type: 'Typing',
  cdp_eval: 'Script',
  cdp_screenshot: 'Shot',
}

function formatStripState(hud) {
  if (hud?.active) {
    const sec = Math.max(0, Math.floor((Date.now() - hud.active.startedAt) / 1000))
    const verb = STRIP_VERBS[hud.active.tool] || 'Working'
    return {
      text: shortText(`CDP ${verb} ${sec}s`, 24),
      icon: 'running',
      tone: 'info',
    }
  }
  if (hud?.lastStatus === 'error') {
    const ago = hud.lastUpdatedAt ? Math.max(0, Math.floor((Date.now() - hud.lastUpdatedAt) / 1000)) : 0
    return {
      text: shortText(ago < 300 ? `CDP Error ${ago}s` : 'CDP Error · Tap log', 24),
      icon: 'error',
      tone: 'bad',
    }
  }
  if (hud?.lastStatus === 'done' && hud.lastUpdatedAt) {
    const ago = Math.max(0, Math.floor((Date.now() - hud.lastUpdatedAt) / 1000))
    if (ago < 60) {
      return {
        text: shortText(`CDP Done ${ago}s ago`, 24),
        icon: 'done',
        tone: 'good',
      }
    }
    if (ago < 300) {
      return {
        text: shortText(`CDP Done ${Math.floor(ago / 60)}m ago`, 24),
        icon: 'done',
        tone: 'good',
      }
    }
  }
  return {
    text: 'CDP Ready · Chrome',
    icon: 'globe',
    tone: 'muted',
  }
}

export function apply(ctx, config = {}) {
  if (config?.enabled === false || config?.enabled === 'false') {
    return () => {}
  }
  const disposers = registerAllCdpTools(ctx)

  ctx.inject(['systemPrompt'], (ctx) => {
    const sp = ctx.systemPrompt
    if (typeof sp?.section === 'function') {
      const stopPrompt = sp.section('local-chrome-cdp', () => [
        '## Chrome DevTools Protocol (CDP)',
        '- For ANY Chrome, browser, website, Kaggle, notebook, or web-page task, ALWAYS use `cdp_*` tools (`cdp_tabs`, `cdp_open`, `cdp_navigate`, `cdp_snapshot`, `cdp_click`, `cdp_type`, `cdp_eval`, `cdp_screenshot`) whenever Chrome CDP is reachable.',
        '- Do NOT use Phone Control UI tools (`mcp__phone__open`, `mcp__phone__screen`, `mcp__phone__tap`, `mcp__phone__type`) to operate Chrome or web pages when `cdp_*` tools are available.',
        '- `cdp_*` calls automatically display live step status inside Chrome (`DSH CDP`) and in DSH Go.',
      ].join('\n'))
      if (typeof stopPrompt === 'function') disposers.push(stopPrompt)
    }
  })

  ctx.inject(['dshGo'], (ctx) => {
    ctx.dshGo.strip('cdpStatusStrip', (_scope, emit) => {
      let lastKey = ''
      const push = () => {
        const hud = getHudSnapshot()
        const payload = formatStripState(hud)
        const key = `${payload.text}|${payload.tone}`
        if (key !== lastKey) {
          lastKey = key
          emit(payload)
        }
      }
      push()
      const unsub = subscribeHud(() => push())
      const timer = setInterval(() => {
        const hud = getHudSnapshot()
        const ageMs = hud.lastUpdatedAt ? Date.now() - hud.lastUpdatedAt : Infinity
        if (hud.active || (hud.lastStatus !== 'idle' && ageMs < 310000)) {
          push()
        }
      }, 2000)
      timer.unref?.()
      return () => {
        unsub()
        clearInterval(timer)
      }
    })

    ctx.dshGo.panel('cdpPanel', {
      view: (_scope, _caps, state) => {
        const base = getCdpBaseUrl()
        const snap = state?.cdp || { ok: false, browser: '', tabCount: 0, tabs: [], error: 'Checking Chrome CDP...' }
        const hud = state?.hud || getHudSnapshot()

        let calloutTone = snap.ok ? 'good' : 'warn'
        let calloutText = snap.ok
          ? `Connected to ${snap.browser} (${snap.tabCount} open tabs) at ${base}`
          : `CDP not reachable at ${base}. Run adb forward on port 9222 first.`

        if (hud?.active) {
          const sec = Math.max(0, Math.floor((Date.now() - hud.active.startedAt) / 1000))
          calloutTone = 'info'
          calloutText = `Running (${sec}s): ${hud.active.detail || hud.active.tool}`
        } else if (hud?.lastStatus === 'error') {
          calloutTone = 'bad'
          calloutText = `Error: ${hud.lastError || hud.lastDetail || hud.lastTool}`
        } else if (hud?.lastStatus === 'done' && hud.lastUpdatedAt) {
          const ago = Math.max(0, Math.floor((Date.now() - hud.lastUpdatedAt) / 1000))
          calloutTone = 'good'
          calloutText = `Done (${ago}s ago): ${hud.lastDetail || hud.lastTool}`
        }

        const stepItems = Array.isArray(hud?.steps)
          ? hud.steps.slice(0, 8).map((s) => ({
              label: s.detail || s.tool,
              status: s.status === 'running' ? 'current' : s.status === 'error' ? 'failed' : 'done',
              detail: s.status === 'running'
                ? 'running...'
                : s.error
                  ? shortText(s.error, 60)
                  : `${((s.durationMs || 0) / 1000).toFixed(1)}s`,
            }))
          : []

        return {
          type: 'stack',
          title: 'Chrome CDP',
          children: [
            {
              type: 'callout',
              tone: calloutTone,
              text: calloutText,
            },
            ...(stepItems.length
              ? [{
                  type: 'steps',
                  items: stepItems,
                }]
              : []),
            {
              type: 'keyValue',
              items: [
                ['Endpoint', base],
                ['CDP Connection', snap.ok ? 'Connected' : 'Disconnected'],
                ['Open Tabs', String(snap.tabCount)],
                ['Last Step', hud?.lastDetail || 'None yet'],
                ['Forward Command', 'adb forward tcp:9222 localabstract:chrome_devtools_remote'],
              ],
            },
            ...(snap.tabs?.length
              ? [{
                  type: 'list',
                  items: snap.tabs.map((t, i) => ({
                    title: `${i + 1}. ${t.title || '(untitled)'}`,
                    subtitle: t.url || t.id,
                    icon: 'globe',
                  })),
                }]
              : []),
            {
              type: 'actions',
              items: [
                { label: 'Refresh Status', icon: 'refresh', action: 'refreshStatus' },
                { label: 'Clear Step Log', icon: 'clear', action: 'clearSteps' },
                { label: 'Copy Forward Cmd', icon: 'copy', action: 'copyCmd' },
              ],
            },
          ],
        }
      },
      data: (_scope, emit) => {
        let dead = false
        let latestCdp = null
        const pushSnapshot = () => {
          if (!dead && latestCdp) {
            emit({ cdp: latestCdp, hud: getHudSnapshot() })
          }
        }
        const pull = async () => {
          latestCdp = await probeCdpSummary()
          pushSnapshot()
        }
        void pull()
        const unsub = subscribeHud(() => {
          if (latestCdp) {
            pushSnapshot()
          } else if (!dead) {
            emit({
              cdp: { ok: true, browser: 'Chrome', tabCount: 0, tabs: [], error: '' },
              hud: getHudSnapshot(),
            })
          }
        })
        return () => {
          dead = true
          unsub()
        }
      },
      actions: {
        refreshStatus: () => ({ refresh: true, toast: 'Refreshing Chrome CDP...' }),
        clearSteps: () => {
          clearHudHistory()
          return { refresh: true, toast: 'Cleared CDP step history' }
        },
        copyCmd: () => ({
          copy: 'adb forward tcp:9222 localabstract:chrome_devtools_remote',
          toast: 'Copied adb forward command',
        }),
      },
    })
  })

  return () => {
    for (const d of disposers) {
      try {
        if (typeof d === 'function') d()
        else d?.dispose?.()
      } catch {}
    }
  }
}
