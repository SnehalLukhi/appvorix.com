// Minimal click/lead tracker using localStorage; can be replaced with analytics later.
// Only event names and non-personal metadata are stored, never form values.
const KEY = 'appvorix-tracking'

export function track(eventName, payload = {}) {
  try {
    const now = new Date().toISOString()
    const prev = JSON.parse(localStorage.getItem(KEY) || '[]')
    prev.push({ event: eventName, at: now, ...payload })
    localStorage.setItem(KEY, JSON.stringify(prev.slice(-100)))
  } catch {
    // Storage can be blocked (private mode, quota). Tracking is best-effort only.
  }
}

export function getEvents() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}
