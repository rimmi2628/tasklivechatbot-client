(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/SessionStore.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clear",
    ()=>clear,
    "read",
    ()=>read,
    "save",
    ()=>save
]);
const TOKEN_KEY = 'tasklivechat.token';
// Checked per call rather than once at load: this module is imported during
// SSR, where `window` is absent at import time but present later.
function isBrowser() {
    return ("TURBOPACK compile-time value", "object") !== 'undefined';
}
function read() {
    if (!isBrowser()) //TURBOPACK unreachable
    ;
    try {
        return window.localStorage.getItem(TOKEN_KEY);
    } catch  {
        // Private-browsing modes can throw on localStorage access.
        return null;
    }
}
function save(token) {
    if (!isBrowser()) //TURBOPACK unreachable
    ;
    try {
        window.localStorage.setItem(TOKEN_KEY, token);
    } catch  {
    /* non-fatal: the session just will not survive a reload */ }
}
function clear() {
    if (!isBrowser()) //TURBOPACK unreachable
    ;
    try {
        window.localStorage.removeItem(TOKEN_KEY);
    } catch  {
    /* non-fatal */ }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/ApiClient.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_URL",
    ()=>API_URL,
    "createOrder",
    ()=>createOrder,
    "devLogin",
    ()=>devLogin,
    "fetchCurrentUser",
    ()=>fetchCurrentUser,
    "fetchPaymentConfig",
    ()=>fetchPaymentConfig,
    "loginWithGoogle",
    ()=>loginWithGoogle,
    "request",
    ()=>request,
    "suggestReplies",
    ()=>suggestReplies,
    "summarizeConversation",
    ()=>summarizeConversation,
    "verifyPayment",
    ()=>verifyPayment
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$SessionStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/SessionStore.js [app-client] (ecmascript)");
;
const API_URL = (("TURBOPACK compile-time value", "http://localhost:4001") || 'http://localhost:4000').replace(/\/$/, '');
function createApiError(status, message) {
    const error = new Error(message);
    error.name = 'ApiError';
    error.status = status;
    error.isApiError = true;
    return error;
}
async function request(path, options = {}) {
    const method = options.method || 'GET';
    const body = options.body || null;
    const auth = options.auth !== false;
    const headers = {
        'Content-Type': 'application/json'
    };
    if (auth) {
        const token = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$SessionStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"]();
        if (token) headers.Authorization = `Bearer ${token}`;
    }
    let response;
    try {
        response = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined
        });
    } catch  {
        throw createApiError(0, 'Cannot reach the server. Check that the backend is running.');
    }
    const contentType = response.headers.get('content-type') || '';
    let payload = {};
    if (contentType.includes('application/json')) {
        try {
            payload = await response.json();
        } catch  {
            payload = {};
        }
    }
    if (!response.ok) {
        throw createApiError(response.status, payload.error || `Request failed (${response.status})`);
    }
    return payload;
}
async function loginWithGoogle(credential) {
    return request('/api/auth/google', {
        method: 'POST',
        body: {
            credential
        },
        auth: false
    });
}
async function fetchCurrentUser() {
    return request('/api/auth/me');
}
async function devLogin(name) {
    return request('/api/auth/dev-login', {
        method: 'POST',
        body: {
            name
        },
        auth: false
    });
}
async function suggestReplies() {
    return request('/api/ai/suggest-replies', {
        method: 'POST'
    });
}
async function summarizeConversation() {
    return request('/api/ai/summarize', {
        method: 'POST'
    });
}
async function fetchPaymentConfig() {
    return request('/api/payment/config', {
        auth: false
    });
}
async function createOrder() {
    return request('/api/payment/order', {
        method: 'POST'
    });
}
async function verifyPayment(orderId, paymentId, signature) {
    return request('/api/payment/verify', {
        method: 'POST',
        body: {
            orderId,
            paymentId,
            signature
        }
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/loadScript.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>loadScript
]);
const pending = new Map();
function loadScript(src) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (pending.has(src)) return pending.get(src);
    const promise = new Promise((resolve, reject)=>{
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing?.dataset.loaded === 'true') {
            resolve();
            return;
        }
        const script = existing || document.createElement('script');
        script.src = src;
        script.async = true;
        script.defer = true;
        script.addEventListener('load', ()=>{
            script.dataset.loaded = 'true';
            resolve();
        });
        script.addEventListener('error', ()=>{
            pending.delete(src);
            reject(new Error(`Failed to load ${src}`));
        });
        if (!existing) document.head.appendChild(script);
    });
    pending.set(src, promise);
    return promise;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/GoogleSignIn.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GOOGLE_CLIENT_ID",
    ()=>GOOGLE_CLIENT_ID,
    "disableAutoSelect",
    ()=>disableAutoSelect,
    "initialise",
    ()=>initialise,
    "isConfigured",
    ()=>isConfigured,
    "renderButton",
    ()=>renderButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$loadScript$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/loadScript.js [app-client] (ecmascript)");
;
const GSI_SCRIPT = 'https://accounts.google.com/gsi/client';
const GOOGLE_CLIENT_ID = ("TURBOPACK compile-time value", "") || '';
const isConfigured = Boolean(GOOGLE_CLIENT_ID) && !GOOGLE_CLIENT_ID.startsWith('your-client-id');
let initialised = false;
async function initialise(onCredential) {
    if (!isConfigured) {
        throw new Error('NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set. Add it to client/.env.local and restart the dev server.');
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$loadScript$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(GSI_SCRIPT);
    if (!window.google || !window.google.accounts || !window.google.accounts.id) {
        throw new Error('Google Identity Services failed to load.');
    }
    window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response)=>onCredential(response.credential),
        auto_select: false,
        cancel_on_tap_outside: true
    });
    initialised = true;
}
function renderButton(element) {
    if (!initialised || !element) return;
    window.google.accounts.id.renderButton(element, {
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        width: 280
    });
}
function disableAutoSelect() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.disableAutoSelect();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/useSession.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>useSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ApiClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$SessionStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/SessionStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$GoogleSignIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/GoogleSignIn.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function useSession() {
    _s();
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('loading');
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [token, setToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Restore a previous session once, on mount.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSession.useEffect": ()=>{
            let cancelled = false;
            const restore = {
                "useSession.useEffect.restore": async ()=>{
                    const storedToken = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$SessionStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"]();
                    if (!storedToken) {
                        setStatus('anonymous');
                        return;
                    }
                    try {
                        const { user: restored } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchCurrentUser"]();
                        if (cancelled) return;
                        setUser(restored);
                        setToken(storedToken);
                        setStatus('authenticated');
                    } catch (caught) {
                        if (cancelled) return;
                        // 401 means the token expired or the server restarted and lost the
                        // in-memory user. Either way, a fresh sign-in is required.
                        if (caught.status === 401) {
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$SessionStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clear"]();
                        } else {
                            setError(caught.message);
                        }
                        setStatus('anonymous');
                    }
                }
            }["useSession.useEffect.restore"];
            restore();
            return ({
                "useSession.useEffect": ()=>{
                    cancelled = true;
                }
            })["useSession.useEffect"];
        }
    }["useSession.useEffect"], []);
    const signIn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSession.useCallback[signIn]": async (credential)=>{
            setError(null);
            try {
                const { token: issued, user: signedIn } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loginWithGoogle"](credential);
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$SessionStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["save"](issued);
                setToken(issued);
                setUser(signedIn);
                setStatus('authenticated');
            } catch (caught) {
                setError(caught.message);
                setStatus('anonymous');
            }
        }
    }["useSession.useCallback[signIn]"], []);
    /** Local development only - bypasses Google so the chat can be exercised. */ const devSignIn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSession.useCallback[devSignIn]": async (name)=>{
            setError(null);
            try {
                const { token: issued, user: signedIn } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["devLogin"](name);
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$SessionStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["save"](issued);
                setToken(issued);
                setUser(signedIn);
                setStatus('authenticated');
            } catch (caught) {
                setError(caught.message);
            }
        }
    }["useSession.useCallback[devSignIn]"], []);
    const signOut = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSession.useCallback[signOut]": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$GoogleSignIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["disableAutoSelect"]();
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$SessionStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clear"]();
            setToken(null);
            setUser(null);
            setError(null);
            setStatus('anonymous');
        }
    }["useSession.useCallback[signOut]"], []);
    /** Merges server-pushed profile changes, e.g. the premium unlock. */ const mergeUser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSession.useCallback[mergeUser]": (patch)=>{
            setUser({
                "useSession.useCallback[mergeUser]": (current)=>current ? {
                        ...current,
                        ...patch
                    } : current
            }["useSession.useCallback[mergeUser]"]);
        }
    }["useSession.useCallback[mergeUser]"], []);
    return {
        status,
        user,
        token,
        error,
        signIn,
        devSignIn,
        signOut,
        mergeUser,
        setError
    };
}
_s(useSession, "9nSYnbJkf+0+nCCvQkxj5HLU5k0=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/ChatSocketClient.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "connect",
    ()=>connect,
    "disconnect",
    ()=>disconnect,
    "getStatus",
    ()=>getStatus,
    "on",
    ()=>on,
    "sendMessage",
    ()=>sendMessage,
    "setTyping",
    ()=>setTyping
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/socket.io-client/build/esm/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ApiClient.js [app-client] (ecmascript)");
;
;
// Server -> client application events, forwarded to subscribers as-is.
const FORWARDED_EVENTS = [
    'chat:history',
    'chat:message',
    'chat:typing',
    'presence:update',
    'presence:user-updated',
    'payment:premium-unlocked'
];
const listeners = new Map();
let socket = null;
let currentToken = null;
let status = 'disconnected';
function on(event, handler) {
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
    for (const handler of handlers){
        handler(payload);
    }
}
function setStatus(next, detail = null) {
    status = next;
    emitLocal('status', {
        status: next,
        detail
    });
}
function getStatus() {
    return status;
}
function disconnect() {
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
    const message = error && error.message || 'Connection failed';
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
    socket.io.on('reconnect_failed', function() {
        setStatus('error', 'Could not reconnect to the server.');
    });
    // Thin arrow so each forwarded event keeps its own name.
    for (const event of FORWARDED_EVENTS){
        socket.on(event, (payload)=>emitLocal(event, payload));
    }
}
function connect(token) {
    if (!token) return;
    if (socket && socket.connected && currentToken === token) return;
    disconnect();
    currentToken = token;
    setStatus('connecting');
    socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["io"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_URL"], {
        auth: {
            token
        },
        // websocket first, but keep polling as a fallback for proxies that block
        // the upgrade - Render's free tier occasionally does on cold start.
        transports: [
            'websocket',
            'polling'
        ],
        reconnectionAttempts: 10,
        reconnectionDelay: 800,
        reconnectionDelayMax: 5000,
        // Render free instances sleep; the first connect can take ~30s to wake.
        timeout: 45000
    });
    registerSocketHandlers();
}
async function sendMessage(text) {
    if (!socket || !socket.connected) {
        return {
            ok: false,
            error: 'Not connected. Reconnecting...'
        };
    }
    try {
        return await socket.timeout(10000).emitWithAck('chat:send', {
            text
        });
    } catch  {
        return {
            ok: false,
            error: 'The server did not respond. Please try again.'
        };
    }
}
function setTyping(isTyping) {
    if (!socket || !socket.connected) return;
    socket.emit('chat:typing', {
        isTyping
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/useChatRoom.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>useChatRoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ChatSocketClient.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const TYPING_TIMEOUT_MS = 3000;
function useChatRoom({ token, onPremiumUnlocked, onAuthError }) {
    _s();
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [presence, setPresence] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        count: 0,
        users: []
    });
    const [typingUsers, setTypingUsers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [connection, setConnection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: 'disconnected',
        detail: null
    });
    // Callbacks live in refs so changing them does not tear down the socket.
    const premiumHandler = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onPremiumUnlocked);
    const authErrorHandler = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onAuthError);
    premiumHandler.current = onPremiumUnlocked;
    authErrorHandler.current = onAuthError;
    const typingTimers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useChatRoom.useEffect": ()=>{
            if (!token) {
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["disconnect"]();
                setMessages([]);
                setPresence({
                    count: 0,
                    users: []
                });
                return undefined;
            }
            const unsubscribers = [
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["on"]('status', setConnection),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["on"]('chat:history', {
                    "useChatRoom.useEffect": (payload)=>{
                        setMessages(payload.messages || []);
                    }
                }["useChatRoom.useEffect"]),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["on"]('chat:message', {
                    "useChatRoom.useEffect": (message)=>{
                        setMessages({
                            "useChatRoom.useEffect": (current)=>// Reconnects can replay a message we already hold.
                                current.some({
                                    "useChatRoom.useEffect": (existing)=>existing.id === message.id
                                }["useChatRoom.useEffect"]) ? current : [
                                    ...current,
                                    message
                                ]
                        }["useChatRoom.useEffect"]);
                    }
                }["useChatRoom.useEffect"]),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["on"]('presence:update', {
                    "useChatRoom.useEffect": (payload)=>{
                        setPresence({
                            count: payload.count || 0,
                            users: payload.users || []
                        });
                    }
                }["useChatRoom.useEffect"]),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["on"]('presence:user-updated', {
                    "useChatRoom.useEffect": ({ user: updated })=>{
                        setPresence({
                            "useChatRoom.useEffect": (current)=>({
                                    ...current,
                                    users: current.users.map({
                                        "useChatRoom.useEffect": (member)=>member.id === updated.id ? updated : member
                                    }["useChatRoom.useEffect"])
                                })
                        }["useChatRoom.useEffect"]);
                    }
                }["useChatRoom.useEffect"]),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["on"]('chat:typing', {
                    "useChatRoom.useEffect": ({ userId, name, isTyping })=>{
                        setTypingUsers({
                            "useChatRoom.useEffect": (current)=>{
                                const others = current.filter({
                                    "useChatRoom.useEffect.others": (entry)=>entry.userId !== userId
                                }["useChatRoom.useEffect.others"]);
                                return isTyping ? [
                                    ...others,
                                    {
                                        userId,
                                        name
                                    }
                                ] : others;
                            }
                        }["useChatRoom.useEffect"]);
                        // Clear stale indicators if the "stopped typing" event never arrives.
                        const timers = typingTimers.current;
                        clearTimeout(timers.get(userId));
                        if (isTyping) {
                            timers.set(userId, setTimeout({
                                "useChatRoom.useEffect": ()=>{
                                    setTypingUsers({
                                        "useChatRoom.useEffect": (current)=>current.filter({
                                                "useChatRoom.useEffect": (entry)=>entry.userId !== userId
                                            }["useChatRoom.useEffect"])
                                    }["useChatRoom.useEffect"]);
                                    timers.delete(userId);
                                }
                            }["useChatRoom.useEffect"], TYPING_TIMEOUT_MS));
                        }
                    }
                }["useChatRoom.useEffect"]),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["on"]('payment:premium-unlocked', {
                    "useChatRoom.useEffect": (payload)=>{
                        premiumHandler.current?.(payload);
                    }
                }["useChatRoom.useEffect"]),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["on"]('auth-error', {
                    "useChatRoom.useEffect": (message)=>{
                        authErrorHandler.current?.(message);
                    }
                }["useChatRoom.useEffect"])
            ];
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["connect"](token);
            return ({
                "useChatRoom.useEffect": ()=>{
                    unsubscribers.forEach({
                        "useChatRoom.useEffect": (unsubscribe)=>unsubscribe()
                    }["useChatRoom.useEffect"]);
                    typingTimers.current.forEach({
                        "useChatRoom.useEffect": (timer)=>clearTimeout(timer)
                    }["useChatRoom.useEffect"]);
                    typingTimers.current.clear();
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["disconnect"]();
                }
            })["useChatRoom.useEffect"];
        }
    }["useChatRoom.useEffect"], [
        token
    ]);
    const sendMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useChatRoom.useCallback[sendMessage]": async (text)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sendMessage"](text)
    }["useChatRoom.useCallback[sendMessage]"], []);
    const setTyping = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useChatRoom.useCallback[setTyping]": (isTyping)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ChatSocketClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTyping"](isTyping)
    }["useChatRoom.useCallback[setTyping]"], []);
    return {
        messages,
        presence,
        typingUsers,
        connection,
        sendMessage,
        setTyping,
        isConnected: connection.status === 'connected'
    };
}
_s(useChatRoom, "Oqk3h+ZcceBpGyc88L93H576GAU=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/LoginScreen.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LoginScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$GoogleSignIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/GoogleSignIn.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const DEV_LOGIN_ENABLED = ("TURBOPACK compile-time value", "true") === 'true';
function LoginScreen({ onCredential, onDevSignIn, error }) {
    _s();
    const buttonSlot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [setupError, setSetupError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [devName, setDevName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LoginScreen.useEffect": ()=>{
            let cancelled = false;
            const setup = {
                "LoginScreen.useEffect.setup": async ()=>{
                    try {
                        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$GoogleSignIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialise"]({
                            "LoginScreen.useEffect.setup": (credential)=>{
                                if (!cancelled) onCredential(credential);
                            }
                        }["LoginScreen.useEffect.setup"]);
                        if (!cancelled) __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$GoogleSignIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["renderButton"](buttonSlot.current);
                    } catch (caught) {
                        // With dev login available this is expected, not an error worth showing.
                        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                        ;
                    }
                }
            }["LoginScreen.useEffect.setup"];
            setup();
            return ({
                "LoginScreen.useEffect": ()=>{
                    cancelled = true;
                }
            })["LoginScreen.useEffect"];
        }
    }["LoginScreen.useEffect"], [
        onCredential
    ]);
    const message = setupError || error;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "centered",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "login-card",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: "AI Live Chat"
                }, void 0, false, {
                    fileName: "[project]/components/LoginScreen.jsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Real-time chat with Gemini-powered replies and summaries."
                }, void 0, false, {
                    fileName: "[project]/components/LoginScreen.jsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "feature-list",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "💬"
                                }, void 0, false, {
                                    fileName: "[project]/components/LoginScreen.jsx",
                                    lineNumber: 45,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Live room over WebSockets — messages arrive instantly"
                                }, void 0, false, {
                                    fileName: "[project]/components/LoginScreen.jsx",
                                    lineNumber: 46,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/LoginScreen.jsx",
                            lineNumber: 44,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "✨"
                                }, void 0, false, {
                                    fileName: "[project]/components/LoginScreen.jsx",
                                    lineNumber: 49,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Gemini suggests replies from the actual conversation"
                                }, void 0, false, {
                                    fileName: "[project]/components/LoginScreen.jsx",
                                    lineNumber: 50,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/LoginScreen.jsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "⭐"
                                }, void 0, false, {
                                    fileName: "[project]/components/LoginScreen.jsx",
                                    lineNumber: 53,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Unlock AI summaries with a one-time premium upgrade"
                                }, void 0, false, {
                                    fileName: "[project]/components/LoginScreen.jsx",
                                    lineNumber: 54,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/LoginScreen.jsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/LoginScreen.jsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this),
                message ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "notice error inline",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: message
                    }, void 0, false, {
                        fileName: "[project]/components/LoginScreen.jsx",
                        lineNumber: 60,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/LoginScreen.jsx",
                    lineNumber: 59,
                    columnNumber: 11
                }, this) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "google-button-slot",
                    ref: buttonSlot
                }, void 0, false, {
                    fileName: "[project]/components/LoginScreen.jsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this),
                ("TURBOPACK compile-time truthy", 1) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    className: "dev-login",
                    onSubmit: (event)=>{
                        event.preventDefault();
                        onDevSignIn(devName.trim() || 'Dev User');
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "dev-login-label",
                            children: "Local development sign-in"
                        }, void 0, false, {
                            fileName: "[project]/components/LoginScreen.jsx",
                            lineNumber: 74,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "dev-login-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: devName,
                                    onChange: (event)=>setDevName(event.target.value),
                                    placeholder: "Your name",
                                    maxLength: 40
                                }, void 0, false, {
                                    fileName: "[project]/components/LoginScreen.jsx",
                                    lineNumber: 76,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    className: "ghost-button",
                                    children: "Continue"
                                }, void 0, false, {
                                    fileName: "[project]/components/LoginScreen.jsx",
                                    lineNumber: 82,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/LoginScreen.jsx",
                            lineNumber: 75,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/LoginScreen.jsx",
                    lineNumber: 67,
                    columnNumber: 11
                }, this) : "TURBOPACK unreachable"
            ]
        }, void 0, true, {
            fileName: "[project]/components/LoginScreen.jsx",
            lineNumber: 39,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/LoginScreen.jsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s(LoginScreen, "Ig8LVCvxhp9k6RuNo8PQF91xsaM=");
_c = LoginScreen;
var _c;
__turbopack_context__.k.register(_c, "LoginScreen");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Avatar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Avatar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function Avatar({ src, name = '', size = 'md' }) {
    _s();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const className = `avatar ${size === 'sm' ? 'sm' : ''}`;
    const initials = name.split(' ').filter(Boolean).slice(0, 2).map((part)=>part[0].toUpperCase()).join('');
    if (!src || failed) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `${className} avatar-fallback`,
            "aria-hidden": "true",
            children: initials || '?'
        }, void 0, false, {
            fileName: "[project]/components/Avatar.jsx",
            lineNumber: 19,
            columnNumber: 7
        }, this);
    }
    return(// Plain <img>: these are third-party URLs and the optimizer adds no value here.
    // eslint-disable-next-line @next/next/no-img-element
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        className: className,
        src: src,
        alt: name,
        referrerPolicy: "no-referrer",
        onError: ()=>setFailed(true)
    }, void 0, false, {
        fileName: "[project]/components/Avatar.jsx",
        lineNumber: 28,
        columnNumber: 5
    }, this));
}
_s(Avatar, "BFa/7w0IiJnSoWJxZHxuU4kOwF4=");
_c = Avatar;
var _c;
__turbopack_context__.k.register(_c, "Avatar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ChatHeader.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChatHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Avatar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Avatar.jsx [app-client] (ecmascript)");
'use client';
;
;
const STATUS_LABEL = {
    connected: 'Live',
    connecting: 'Connecting…',
    reconnecting: 'Reconnecting…',
    disconnected: 'Offline',
    error: 'Connection error'
};
function ChatHeader({ user, presence, connection, onSignOut }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "header",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Avatar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                src: user.picture,
                name: user.name
            }, void 0, false, {
                fileName: "[project]/components/ChatHeader.jsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "header-identity",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "header-name",
                        children: [
                            user.name,
                            user.isPremium ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "badge",
                                children: "⭐ PREMIUM"
                            }, void 0, false, {
                                fileName: "[project]/components/ChatHeader.jsx",
                                lineNumber: 21,
                                columnNumber: 29
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ChatHeader.jsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "header-meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `status-dot ${connection.status}`
                            }, void 0, false, {
                                fileName: "[project]/components/ChatHeader.jsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: STATUS_LABEL[connection.status] || connection.status
                            }, void 0, false, {
                                fileName: "[project]/components/ChatHeader.jsx",
                                lineNumber: 25,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "presence-text",
                                children: [
                                    "· ",
                                    presence.count,
                                    " ",
                                    presence.count === 1 ? 'person' : 'people',
                                    " online"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ChatHeader.jsx",
                                lineNumber: 26,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ChatHeader.jsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ChatHeader.jsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "ghost-button",
                onClick: onSignOut,
                children: "Sign out"
            }, void 0, false, {
                fileName: "[project]/components/ChatHeader.jsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ChatHeader.jsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c = ChatHeader;
var _c;
__turbopack_context__.k.register(_c, "ChatHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/MessageList.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MessageList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Avatar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Avatar.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function formatTime(isoString) {
    return new Date(isoString).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });
}
function MessageList({ messages, currentUserId }) {
    _s();
    const scrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pinnedToBottom = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    // Only auto-scroll when the user is already near the bottom, so reading
    // history is not interrupted by incoming messages.
    const handleScroll = ()=>{
        const element = scrollRef.current;
        if (!element) return;
        const distanceFromBottom = element.scrollHeight - element.scrollTop - element.clientHeight;
        pinnedToBottom.current = distanceFromBottom < 120;
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MessageList.useEffect": ()=>{
            const element = scrollRef.current;
            if (element && pinnedToBottom.current) {
                element.scrollTop = element.scrollHeight;
            }
        }
    }["MessageList.useEffect"], [
        messages
    ]);
    if (messages.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "messages",
            ref: scrollRef,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "empty-state",
                children: "No messages yet. Say hello — everyone in the room sees it instantly."
            }, void 0, false, {
                fileName: "[project]/components/MessageList.jsx",
                lineNumber: 33,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/MessageList.jsx",
            lineNumber: 32,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "messages",
        ref: scrollRef,
        onScroll: handleScroll,
        children: messages.map((message)=>{
            const isOwn = message.userId === currentUserId;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `message-row ${isOwn ? 'own' : ''}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Avatar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: message.picture,
                        name: message.name,
                        size: "sm"
                    }, void 0, false, {
                        fileName: "[project]/components/MessageList.jsx",
                        lineNumber: 46,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "message-body",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "message-head",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "message-author",
                                        children: isOwn ? 'You' : message.name
                                    }, void 0, false, {
                                        fileName: "[project]/components/MessageList.jsx",
                                        lineNumber: 49,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "message-time",
                                        children: formatTime(message.createdAt)
                                    }, void 0, false, {
                                        fileName: "[project]/components/MessageList.jsx",
                                        lineNumber: 50,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/MessageList.jsx",
                                lineNumber: 48,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bubble",
                                children: message.text
                            }, void 0, false, {
                                fileName: "[project]/components/MessageList.jsx",
                                lineNumber: 52,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/MessageList.jsx",
                        lineNumber: 47,
                        columnNumber: 13
                    }, this)
                ]
            }, message.id, true, {
                fileName: "[project]/components/MessageList.jsx",
                lineNumber: 45,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/components/MessageList.jsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_s(MessageList, "hKj2agdGoLBIBeXWwFS6VlML/d8=");
_c = MessageList;
var _c;
__turbopack_context__.k.register(_c, "MessageList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/MessageComposer.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MessageComposer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const TYPING_DEBOUNCE_MS = 1500;
function MessageComposer({ onSend, onTyping, disabled, suggestions, onUseSuggestion }) {
    _s();
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [sending, setSending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const textareaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const typingTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isTyping = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Grow the textarea with its content, up to the CSS max-height.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MessageComposer.useEffect": ()=>{
            const element = textareaRef.current;
            if (!element) return;
            element.style.height = 'auto';
            element.style.height = `${Math.min(element.scrollHeight, 140)}px`;
        }
    }["MessageComposer.useEffect"], [
        text
    ]);
    const stopTyping = ()=>{
        clearTimeout(typingTimer.current);
        if (isTyping.current) {
            isTyping.current = false;
            onTyping(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MessageComposer.useEffect": ()=>stopTyping
    }["MessageComposer.useEffect"], []); // eslint-disable-line react-hooks/exhaustive-deps
    const handleChange = (event)=>{
        setText(event.target.value);
        if (error) setError(null);
        if (!isTyping.current && event.target.value.trim()) {
            isTyping.current = true;
            onTyping(true);
        }
        clearTimeout(typingTimer.current);
        typingTimer.current = setTimeout(stopTyping, TYPING_DEBOUNCE_MS);
    };
    const handleSubmit = async (event)=>{
        event?.preventDefault();
        const trimmed = text.trim();
        if (!trimmed || sending) return;
        setSending(true);
        stopTyping();
        const result = await onSend(trimmed);
        setSending(false);
        if (result?.ok) {
            setText('');
            textareaRef.current?.focus();
        } else {
            setError(result?.error || 'Could not send message.');
        }
    };
    const handleKeyDown = (event)=>{
        // Enter sends, Shift+Enter adds a newline.
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSubmit();
        }
    };
    const applySuggestion = (suggestion)=>{
        setText(suggestion);
        onUseSuggestion();
        textareaRef.current?.focus();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            suggestions.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "suggestions",
                children: suggestions.map((suggestion, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "suggestion-chip",
                        onClick: ()=>applySuggestion(suggestion),
                        children: suggestion
                    }, index, false, {
                        fileName: "[project]/components/MessageComposer.jsx",
                        lineNumber: 90,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/MessageComposer.jsx",
                lineNumber: 88,
                columnNumber: 9
            }, this) : null,
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notice error",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/components/MessageComposer.jsx",
                        lineNumber: 104,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setError(null),
                        "aria-label": "Dismiss",
                        children: "×"
                    }, void 0, false, {
                        fileName: "[project]/components/MessageComposer.jsx",
                        lineNumber: 105,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/MessageComposer.jsx",
                lineNumber: 103,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "composer",
                onSubmit: handleSubmit,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        ref: textareaRef,
                        value: text,
                        onChange: handleChange,
                        onKeyDown: handleKeyDown,
                        placeholder: disabled ? 'Connecting…' : 'Type a message… (Enter to send)',
                        rows: 1,
                        maxLength: 1000,
                        disabled: disabled
                    }, void 0, false, {
                        fileName: "[project]/components/MessageComposer.jsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        className: "send-button",
                        disabled: disabled || !text.trim() || sending,
                        children: sending ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "spinner"
                        }, void 0, false, {
                            fileName: "[project]/components/MessageComposer.jsx",
                            lineNumber: 123,
                            columnNumber: 22
                        }, this) : 'Send'
                    }, void 0, false, {
                        fileName: "[project]/components/MessageComposer.jsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/MessageComposer.jsx",
                lineNumber: 111,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(MessageComposer, "YsJTcVNMZF97KLplIxu846om8ow=");
_c = MessageComposer;
var _c;
__turbopack_context__.k.register(_c, "MessageComposer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/RazorpayCheckout.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureScriptLoaded",
    ()=>ensureScriptLoaded,
    "start",
    ()=>start
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$loadScript$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/loadScript.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ApiClient.js [app-client] (ecmascript)");
;
;
const CHECKOUT_SCRIPT = 'https://checkout.razorpay.com/v1/checkout.js';
async function ensureScriptLoaded() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$loadScript$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(CHECKOUT_SCRIPT);
    if (!window.Razorpay) {
        throw new Error('Razorpay checkout failed to initialise.');
    }
}
async function start(user, onStatus = ()=>{}) {
    onStatus('Loading checkout...');
    await ensureScriptLoaded();
    onStatus('Creating order...');
    const order = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createOrder"]();
    return new Promise(function(resolve, reject) {
        // Fires after the user completes payment in the widget.
        async function onPaymentComplete(response) {
            try {
                onStatus('Verifying payment...');
                const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["verifyPayment"](response.razorpay_order_id, response.razorpay_payment_id, response.razorpay_signature);
                resolve({
                    status: 'verified',
                    payment: result
                });
            } catch (error) {
                reject(error);
            }
        }
        const checkout = new window.Razorpay({
            key: order.keyId,
            order_id: order.orderId,
            amount: order.amount,
            currency: order.currency,
            name: 'AI Live Chat',
            description: 'Premium - AI conversation summaries',
            prefill: {
                name: user && user.name || '',
                email: user && user.email || ''
            },
            theme: {
                color: '#6366f1'
            },
            handler: onPaymentComplete,
            modal: {
                ondismiss: function() {
                    resolve({
                        status: 'dismissed'
                    });
                }
            }
        });
        checkout.on('payment.failed', function(event) {
            const description = event && event.error ? event.error.description : null;
            reject(new Error(description || 'Payment failed. Please try again.'));
        });
        onStatus('Opening checkout...');
        checkout.open();
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/MarkdownLite.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MarkdownLite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
'use client';
;
;
function renderInline(text) {
    return text.split(/(\*\*[^*]+\*\*)/g).map((part, index)=>{
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: part.slice(2, -2)
            }, index, false, {
                fileName: "[project]/components/MarkdownLite.jsx",
                lineNumber: 9,
                columnNumber: 14
            }, this);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: part
        }, index, false, {
            fileName: "[project]/components/MarkdownLite.jsx",
            lineNumber: 11,
            columnNumber: 12
        }, this);
    });
}
function MarkdownLite({ text }) {
    const lines = text.split('\n');
    const blocks = [];
    let bullets = [];
    const flushBullets = ()=>{
        if (bullets.length === 0) return;
        blocks.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            children: bullets.map((bullet, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    children: renderInline(bullet)
                }, index, false, {
                    fileName: "[project]/components/MarkdownLite.jsx",
                    lineNumber: 25,
                    columnNumber: 11
                }, this))
        }, `ul-${blocks.length}`, false, {
            fileName: "[project]/components/MarkdownLite.jsx",
            lineNumber: 23,
            columnNumber: 7
        }, this));
        bullets = [];
    };
    lines.forEach((line)=>{
        const trimmed = line.trim();
        if (/^[-*•]\s+/.test(trimmed)) {
            bullets.push(trimmed.replace(/^[-*•]\s+/, ''));
            return;
        }
        flushBullets();
        if (trimmed) {
            blocks.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: renderInline(trimmed)
            }, `p-${blocks.length}`, false, {
                fileName: "[project]/components/MarkdownLite.jsx",
                lineNumber: 42,
                columnNumber: 19
            }, this));
        }
    });
    flushBullets();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: blocks
    }, void 0, false);
}
_c = MarkdownLite;
var _c;
__turbopack_context__.k.register(_c, "MarkdownLite");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/AiToolbar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AiToolbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ApiClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$RazorpayCheckout$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/RazorpayCheckout.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MarkdownLite$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/MarkdownLite.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function AiToolbar({ user, paymentConfig, onSuggestions, onNotice }) {
    _s();
    const [summary, setSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null); // 'suggest' | 'summarize' | 'pay'
    const handleSuggest = async ()=>{
        setBusy('suggest');
        try {
            const { suggestions } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["suggestReplies"]();
            onSuggestions(suggestions);
        } catch (error) {
            onNotice({
                type: 'error',
                text: error.message
            });
        } finally{
            setBusy(null);
        }
    };
    const handleSummarize = async ()=>{
        setBusy('summarize');
        try {
            const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["summarizeConversation"]();
            setSummary(result.summary);
            onNotice(null);
        } catch (error) {
            if (error.status === 403) {
                onNotice({
                    type: 'warn',
                    text: 'Summaries are a premium feature. Unlock to continue.'
                });
            } else {
                onNotice({
                    type: 'error',
                    text: error.message
                });
            }
        } finally{
            setBusy(null);
        }
    };
    const handleUpgrade = async ()=>{
        if (!paymentConfig?.enabled) {
            onNotice({
                type: 'warn',
                text: 'Payments are not configured on this server.'
            });
            return;
        }
        setBusy('pay');
        try {
            const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$RazorpayCheckout$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["start"](user, (text)=>onNotice({
                    type: 'warn',
                    text
                }));
            if (result.status === 'dismissed') {
                onNotice({
                    type: 'warn',
                    text: 'Checkout closed before payment completed.'
                });
            } else {
                // The socket push drives the actual unlock; this is just feedback.
                onNotice({
                    type: 'success',
                    text: 'Payment verified — premium unlocked!'
                });
            }
        } catch (error) {
            onNotice({
                type: 'error',
                text: error.message
            });
        } finally{
            setBusy(null);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            summary ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "summary-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        children: "AI Summary"
                    }, void 0, false, {
                        fileName: "[project]/components/AiToolbar.jsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MarkdownLite$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        text: summary
                    }, void 0, false, {
                        fileName: "[project]/components/AiToolbar.jsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/AiToolbar.jsx",
                lineNumber: 70,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ai-bar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "pill-button",
                        onClick: handleSuggest,
                        disabled: busy !== null,
                        children: [
                            busy === 'suggest' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "spinner"
                            }, void 0, false, {
                                fileName: "[project]/components/AiToolbar.jsx",
                                lineNumber: 83,
                                columnNumber: 33
                            }, this) : '✨',
                            " Suggest reply"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/AiToolbar.jsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    user.isPremium ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "pill-button premium",
                        onClick: handleSummarize,
                        disabled: busy !== null,
                        children: [
                            busy === 'summarize' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "spinner"
                            }, void 0, false, {
                                fileName: "[project]/components/AiToolbar.jsx",
                                lineNumber: 93,
                                columnNumber: 37
                            }, this) : '📄',
                            " Summarise chat"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/AiToolbar.jsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "pill-button premium",
                        onClick: handleUpgrade,
                        disabled: busy !== null,
                        children: [
                            busy === 'pay' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "spinner"
                            }, void 0, false, {
                                fileName: "[project]/components/AiToolbar.jsx",
                                lineNumber: 102,
                                columnNumber: 31
                            }, this) : '🔓',
                            " Unlock summaries",
                            paymentConfig?.displayAmount ? ` · ${paymentConfig.displayAmount}` : ''
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/AiToolbar.jsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this),
                    summary ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "ghost-button",
                        onClick: ()=>setSummary(null),
                        children: "Hide summary"
                    }, void 0, false, {
                        fileName: "[project]/components/AiToolbar.jsx",
                        lineNumber: 108,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/components/AiToolbar.jsx",
                lineNumber: 76,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(AiToolbar, "cad6rWGBizJ98L1bUv6d3nwaF/k=");
_c = AiToolbar;
var _c;
__turbopack_context__.k.register(_c, "AiToolbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSession$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/useSession.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useChatRoom$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/useChatRoom.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ApiClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LoginScreen$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LoginScreen.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ChatHeader$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ChatHeader.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MessageList$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/MessageList.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MessageComposer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/MessageComposer.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AiToolbar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/AiToolbar.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
function Page() {
    _s();
    const { status, user, token, error, signIn, devSignIn, signOut, mergeUser } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSession$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])();
    const [notice, setNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [suggestions, setSuggestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [paymentConfig, setPaymentConfig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const handlePremiumUnlocked = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Page.useCallback[handlePremiumUnlocked]": (payload)=>{
            mergeUser(payload.user);
            setNotice({
                type: 'success',
                text: '⭐ Premium unlocked — AI summaries are now available!'
            });
        }
    }["Page.useCallback[handlePremiumUnlocked]"], [
        mergeUser
    ]);
    const handleAuthError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Page.useCallback[handleAuthError]": (message)=>{
            setNotice({
                type: 'error',
                text: message
            });
            signOut();
        }
    }["Page.useCallback[handleAuthError]"], [
        signOut
    ]);
    const { messages, presence, typingUsers, connection, sendMessage, setTyping, isConnected } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useChatRoom$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        token,
        onPremiumUnlocked: handlePremiumUnlocked,
        onAuthError: handleAuthError
    });
    // Price and key id for the checkout widget; safe to fetch unauthenticated.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Page.useEffect": ()=>{
            if (status !== 'authenticated') return;
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ApiClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchPaymentConfig"]().then(setPaymentConfig).catch({
                "Page.useEffect": ()=>setPaymentConfig({
                        enabled: false
                    })
            }["Page.useEffect"]);
        }
    }["Page.useEffect"], [
        status
    ]);
    if (status === 'loading') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "centered",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "spinner lg"
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 55,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 54,
            columnNumber: 7
        }, this);
    }
    if (status === 'anonymous') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LoginScreen$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            onCredential: signIn,
            onDevSignIn: devSignIn,
            error: error
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 61,
            columnNumber: 12
        }, this);
    }
    const typingLabel = typingUsers.length === 0 ? '' : typingUsers.length === 1 ? `${typingUsers[0].name} is typing…` : `${typingUsers.length} people are typing…`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "shell",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ChatHeader$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                user: user,
                presence: presence,
                connection: connection,
                onSignOut: signOut
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            connection.status !== 'connected' && connection.status !== 'connecting' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notice warn",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `status-dot ${connection.status}`
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 82,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: connection.detail || 'Reconnecting to the chat server… (a sleeping Render instance can take ~30s to wake)'
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.js",
                lineNumber: 81,
                columnNumber: 9
            }, this) : null,
            notice ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `notice ${notice.type}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: notice.text
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 92,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setNotice(null),
                        "aria-label": "Dismiss",
                        children: "×"
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 93,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.js",
                lineNumber: 91,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MessageList$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                messages: messages,
                currentUserId: user.id
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "typing-line",
                children: typingLabel
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AiToolbar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                user: user,
                paymentConfig: paymentConfig,
                onSuggestions: setSuggestions,
                onNotice: setNotice
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MessageComposer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                onSend: sendMessage,
                onTyping: setTyping,
                disabled: !isConnected,
                suggestions: suggestions,
                onUseSuggestion: ()=>setSuggestions([])
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 110,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.js",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_s(Page, "cT9+dQnsZUk1SrDvT9BCv1VBQYM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSession$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useChatRoom$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Page;
var _c;
__turbopack_context__.k.register(_c, "Page");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_08cumba._.js.map