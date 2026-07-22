import loadScript from './loadScript.js';

const GSI_SCRIPT = 'https://accounts.google.com/gsi/client';

export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

export const isConfigured =
  Boolean(GOOGLE_CLIENT_ID) && !GOOGLE_CLIENT_ID.startsWith('your-client-id');

let initialised = false;

export async function initialise(onCredential) {
  if (!isConfigured) {
    throw new Error(
      'NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set. Add it to client/.env.local and restart the dev server.'
    );
  }

  await loadScript(GSI_SCRIPT);
  if (!window.google || !window.google.accounts || !window.google.accounts.id) {
    throw new Error('Google Identity Services failed to load.');
  }

  window.google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: (response) => onCredential(response.credential),
    auto_select: false,
    cancel_on_tap_outside: true,
  });

  initialised = true;
}

/** Renders Google's official button into the given element. */
export function renderButton(element) {
  if (!initialised || !element) return;
  window.google.accounts.id.renderButton(element, {
    theme: 'filled_black',
    size: 'large',
    shape: 'pill',
    text: 'continue_with',
    width: 280,
  });
}

export function disableAutoSelect() {
  if (typeof window === 'undefined') return;
  if (window.google && window.google.accounts && window.google.accounts.id) {
    window.google.accounts.id.disableAutoSelect();
  }
}
