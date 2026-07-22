import * as sessionStore from './SessionStore.js';

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://tasklivechatbot-server.onrender.com').replace(/\/$/, '');

function createApiError(status, message) {
  const error = new Error(message);
  error.name = 'ApiError';
  error.status = status;
  error.isApiError = true;
  return error;
}

export async function request(path, options = {}) {
  const method = options.method || 'GET';
  const body = options.body || null;
  const auth = options.auth !== false;

  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = sessionStore.read();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw createApiError(0, 'Cannot reach the server. Check that the backend is running.');
  }

  const contentType = response.headers.get('content-type') || '';
  let payload = {};
  if (contentType.includes('application/json')) {
    try {
      payload = await response.json();
    } catch {
      payload = {};
    }
  }

  if (!response.ok) {
    throw createApiError(response.status, payload.error || `Request failed (${response.status})`);
  }
  return payload;
}


export async function loginWithGoogle(credential) {
  return request('/api/auth/google', { method: 'POST', body: { credential }, auth: false });
}

export async function fetchCurrentUser() {
  return request('/api/auth/me');
}

/** Local development only - see the dev-login handler on the server. */
export async function devLogin(name) {
  return request('/api/auth/dev-login', { method: 'POST', body: { name }, auth: false });
}

// --- ai ---

export async function suggestReplies() {
  return request('/api/ai/suggest-replies', { method: 'POST' });
}

export async function summarizeConversation() {
  return request('/api/ai/summarize', { method: 'POST' });
}

// --- payment ---

export async function fetchPaymentConfig() {
  return request('/api/payment/config', { auth: false });
}

export async function createOrder() {
  return request('/api/payment/order', { method: 'POST' });
}

export async function verifyPayment(orderId, paymentId, signature) {
  return request('/api/payment/verify', {
    method: 'POST',
    body: { orderId, paymentId, signature },
  });
}
