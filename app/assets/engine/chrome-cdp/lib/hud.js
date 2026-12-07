import { evalInSession } from './cdp.js'

const MAX_STEPS = 8
let nextStepId = 1

const state = {
  active: null,
  lastStatus: 'idle',
  lastUpdatedAt: 0,
  lastTool: '',
  lastDetail: '',
  lastError: '',
  steps: [],
}

const listeners = new Set()

function notify() {
  for (const fn of listeners) {
    try {
      fn()
    } catch {}
  }
}

export function subscribeHud(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function clearHudHistory() {
  state.steps = []
  state.lastError = ''
  if (!state.active) {
    state.lastStatus = 'idle'
    state.lastTool = ''
    state.lastDetail = ''
    state.lastUpdatedAt = 0
  }
  notify()
}

export function getHudSnapshot() {
  return {
    active: state.active ? { ...state.active } : null,
    lastStatus: state.lastStatus,
    lastUpdatedAt: state.lastUpdatedAt,
    lastTool: state.lastTool,
    lastDetail: state.lastDetail,
    lastError: state.lastError,
    steps: state.steps.map((s) => ({ ...s })),
  }
}

export function startHudStep(tool, detail) {
  const now = Date.now()
  const entry = {
    id: nextStepId++,
    tool: String(tool || ''),
    detail: String(detail || tool || '').slice(0, 120),
    status: 'running',
    startedAt: now,
    durationMs: 0,
    error: '',
  }
  state.active = entry
  state.lastStatus = 'running'
  state.lastUpdatedAt = now
  state.lastTool = entry.tool
  state.lastDetail = entry.detail
  state.lastError = ''
  state.steps = [entry, ...state.steps].slice(0, MAX_STEPS)
  notify()
  return entry
}

export function finishHudStep(entry, { ok = true, detail, error } = {}) {
  const now = Date.now()
  if (entry) {
    entry.status = ok ? 'done' : 'error'
    entry.durationMs = Math.max(0, now - entry.startedAt)
    if (detail) entry.detail = String(detail).slice(0, 120)
    if (error) entry.error = String(error).slice(0, 160)
  }
  if (state.active?.id === entry?.id) {
    state.active = null
  }
  state.lastStatus = ok ? 'done' : 'error'
  state.lastUpdatedAt = now
  state.lastTool = entry?.tool || state.lastTool
  state.lastDetail = entry?.detail || state.lastDetail
  state.lastError = ok ? '' : String(error || 'Unknown error').slice(0, 160)
  notify()
}

export function formatHudPayload() {
  const snap = getHudSnapshot()
  const active = snap.active
  return {
    status: active ? 'running' : snap.lastStatus,
    tool: active ? active.tool : snap.lastTool,
    detail: active ? active.detail : snap.lastDetail,
    error: snap.lastError,
    startedAt: active ? active.startedAt : snap.lastUpdatedAt,
    steps: snap.steps.slice(0, 4).map((s) => ({
      tool: s.tool,
      detail: s.detail,
      status: s.status,
      durationMs: s.durationMs,
    })),
  }
}

export function buildHudScript(payload) {
  return `(() => {
    const data = ${JSON.stringify(payload)};
    const ID = '__dsh_cdp_hud__';
    const rootTarget = document.documentElement || document.body;
    if (!rootTarget) return false;

    let box = document.getElementById(ID);
    if (!box) {
      box = document.createElement('div');
      box.id = ID;
      box.setAttribute('aria-hidden', 'true');
      box.style.cssText = [
        'position:fixed',
        'right:10px',
        'bottom:12px',
        'z-index:2147483647',
        'max-width:min(310px,calc(100vw - 20px))',
        'background:rgba(15,23,42,0.92)',
        'color:#f8fafc',
        'border:1px solid rgba(148,163,184,0.32)',
        'border-radius:14px',
        'padding:8px 11px',
        'box-shadow:0 8px 24px rgba(2,6,23,0.45)',
        'font-family:system-ui,-apple-system,sans-serif',
        'font-size:12px',
        'line-height:1.35',
        'pointer-events:none',
        'backdrop-filter:blur(8px)',
        '-webkit-backdrop-filter:blur(8px)'
      ].join(';');
      rootTarget.appendChild(box);
    }

    while (box.firstChild) box.removeChild(box.firstChild);

    const header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:3px;';

    const left = document.createElement('div');
    left.style.cssText = 'display:flex;align-items:center;gap:6px;font-weight:700;font-size:11px;letter-spacing:0.02em;';

    const dot = document.createElement('span');
    const dotColor = data.status === 'running' ? '#38bdf8' : data.status === 'error' ? '#ef4444' : '#22c55e';
    dot.style.cssText = 'width:8px;height:8px;border-radius:999px;display:inline-block;flex-shrink:0;background:' + dotColor + ';box-shadow:0 0 8px ' + dotColor + ';';

    const title = document.createElement('span');
    title.textContent = data.status === 'running' ? 'DSH CDP · RUNNING' : data.status === 'error' ? 'DSH CDP · ERROR' : 'DSH CDP · DONE';
    title.style.cssText = 'color:' + (data.status === 'running' ? '#7dd3fc' : data.status === 'error' ? '#fca5a5' : '#86efac') + ';';

    left.appendChild(dot);
    left.appendChild(title);

    const timerEl = document.createElement('span');
    timerEl.style.cssText = 'color:#94a3b8;font-variant-numeric:tabular-nums;font-size:11px;';

    header.appendChild(left);
    header.appendChild(timerEl);
    box.appendChild(header);

    const current = document.createElement('div');
    current.style.cssText = 'font-weight:600;color:#ffffff;font-size:12px;word-break:break-word;';
    current.textContent = data.detail || data.tool || 'Connected';
    box.appendChild(current);

    if (data.status === 'error' && data.error) {
      const errEl = document.createElement('div');
      errEl.style.cssText = 'margin-top:3px;color:#fca5a5;font-size:11px;word-break:break-word;';
      errEl.textContent = data.error;
      box.appendChild(errEl);
    }

    if (Array.isArray(data.steps) && data.steps.length > 0) {
      const list = document.createElement('div');
      list.style.cssText = 'margin-top:5px;padding-top:4px;border-top:1px solid rgba(148,163,184,0.2);display:flex;flex-direction:column;gap:2px;';
      for (const s of data.steps) {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:10.5px;color:#cbd5e1;';
        const nameEl = document.createElement('span');
        nameEl.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
        const mark = s.status === 'running' ? '● ' : s.status === 'error' ? '✕ ' : '✓ ';
        nameEl.textContent = mark + (s.detail || s.tool);
        const durEl = document.createElement('span');
        durEl.style.cssText = 'color:#64748b;flex-shrink:0;font-variant-numeric:tabular-nums;';
        durEl.textContent = s.status === 'running' ? 'live' : ((s.durationMs || 0) / 1000).toFixed(1) + 's';
        row.appendChild(nameEl);
        row.appendChild(durEl);
        list.appendChild(row);
      }
      box.appendChild(list);
    }

    const baseTime = Number(data.startedAt) || Date.now();
    const renderTick = () => {
      const sec = Math.max(0, Math.floor((Date.now() - baseTime) / 1000));
      if (data.status === 'running') {
        const m = Math.floor(sec / 60);
        const r = String(sec % 60).padStart(2, '0');
        timerEl.textContent = m + ':' + r;
      } else {
        timerEl.textContent = sec + 's ago';
      }
    };
    renderTick();

    if (window.__dshCdpHudInterval) clearInterval(window.__dshCdpHudInterval);
    window.__dshCdpHudInterval = setInterval(() => {
      if (!document.getElementById(ID)) {
        clearInterval(window.__dshCdpHudInterval);
        return;
      }
      renderTick();
    }, 1000);
    return true;
  })()`
}

export async function pushHudToSession(send) {
  await evalInSession(send, buildHudScript(formatHudPayload())).catch(() => {})
}

export async function setHudVisibleInSession(send, visible) {
  await evalInSession(
    send,
    `(() => { const el = document.getElementById('__dsh_cdp_hud__'); if (el) el.style.display = ${visible ? "'block'" : "'none'"}; })()`,
  ).catch(() => {})
}
