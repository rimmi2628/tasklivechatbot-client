import { io } from 'socket.io-client';
import { API_URL } from './ApiClient.js';

// Server -> client application events, forwarded to subscribers as-is.
const FORWARDED_EVENTS = [
  'chat:history',
  'chat:message',
  'chat:typing',
  'presence:update',
  'presence:user-updated',
  'payment:premium-unlocked',
];

const listeners = new Map();

let socket = null;
let currentToken = null;
let status = 'disconnected';

/** Subscribes to an event. Returns an unsubscribe function. */
export function on(event, handler) {
  if (!listeners.has(event)) {
    listeners.set(event, new Set());
  }
  listeners.get(event).add(handler);

  return function unsubscribe() {
    const handlers = listeners.get(event);
    if (handlers) handlers.delete(handler);
  };
}

function emitLocal(event, payload) {
  const handlers = listeners.get(event);
  if (!handlers) return;
  for (const handler of handlers) {
    handler(payload);
  }
}

function setStatus(next, detail = null) {
  status = next;
  emitLocal('status', { status: next, detail });
}

export function getStatus() {
  return status;
}

export function disconnect() {
  if (!socket) return;
  socket.removeAllListeners();
  socket.disconnect();
  socket = null;
  setStatus('disconnected');
}

function handleConnect() {
  setStatus('connected');
}

function handleDisconnect(reason) {
  // An explicit server-side disconnect will not auto-reconnect.
  setStatus(reason === 'io server disconnect' ? 'disconnected' : 'reconnecting');
}

function handleConnectError(error) {
  const message = (error && error.message) || 'Connection failed';

  // Auth failures are terminal - retrying with the same bad token is futile.
  if (/token|sign in|unauthor/i.test(message)) {
    if (socket) socket.disconnect();
    setStatus('error', message);
    emitLocal('auth-error', message);
    return;
  }
  setStatus('reconnecting', message);
}

function registerSocketHandlers() {
  socket.on('connect', handleConnect);
  socket.on('disconnect', handleDisconnect);
  socket.on('connect_error', handleConnectError);

  socket.io.on('reconnect', handleConnect);
  socket.io.on('reconnect_failed', function () {
    setStatus('error', 'Could not reconnect to the server.');
  });

  // Thin arrow so each forwarded event keeps its own name.
  for (const event of FORWARDED_EVENTS) {
    socket.on(event, (payload) => emitLocal(event, payload));
  }
}

/**
 * Opens the connection. Safe to call repeatedly - an existing connection with
 * the same token is reused.
 */
export function connect(token) {
  if (!token) return;
  if (socket && socket.connected && currentToken === token) return;

  disconnect();
  currentToken = token;
  setStatus('connecting');

  socket = io(API_URL, {
    auth: { token },
    // websocket first, but keep polling as a fallback for proxies that block
    // the upgrade - Render's free tier occasionally does on cold start.
    transports: ['websocket', 'polling'],
    reconnectionAttempts: 10,
    reconnectionDelay: 800,
    reconnectionDelayMax: 5000,
    // Render free instances sleep; the first connect can take ~30s to wake.
    timeout: 45000,
  });

  registerSocketHandlers();
}

/**
 * Sends a message and resolves with the server's acknowledgement, so the
 * composer can surface validation and rate-limit errors inline.
 */
export async function sendMessage(text) {
  if (!socket || !socket.connected) {
    return { ok: false, error: 'Not connected. Reconnecting...' };
  }
  try {
    return await socket.timeout(10000).emitWithAck('chat:send', { text });
  } catch {
    return { ok: false, error: 'The server did not respond. Please try again.' };
  }
}

export function setTyping(isTyping) {
  if (!socket || !socket.connected) return;
  socket.emit('chat:typing', { isTyping });
}
