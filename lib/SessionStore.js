const TOKEN_KEY = 'tasklivechat.token';


// Checked per call rather than once at load: this module is imported during
// SSR, where `window` is absent at import time but present later.
function isBrowser() {
  return typeof window !== 'undefined';
}

export function read() {
  if (!isBrowser()) return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    // Private-browsing modes can throw on localStorage access.
    return null;
  }
}

export function save(token) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
  } catch {
    /* non-fatal: the session just will not survive a reload */
  }
}

export function clear() {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* non-fatal */
  }
}
