'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import * as chatSocket from './ChatSocketClient.js';

const TYPING_TIMEOUT_MS = 3000;

export default function useChatRoom({ token, onPremiumUnlocked, onAuthError }) {
  const [messages, setMessages] = useState([]);
  const [presence, setPresence] = useState({ count: 0, users: [] });
  const [typingUsers, setTypingUsers] = useState([]);
  const [connection, setConnection] = useState({ status: 'disconnected', detail: null });

  // Callbacks live in refs so changing them does not tear down the socket.
  const premiumHandler = useRef(onPremiumUnlocked);
  const authErrorHandler = useRef(onAuthError);
  premiumHandler.current = onPremiumUnlocked;
  authErrorHandler.current = onAuthError;

  const typingTimers = useRef(new Map());

  useEffect(() => {
    if (!token) {
      chatSocket.disconnect();
      setMessages([]);
      setPresence({ count: 0, users: [] });
      return undefined;
    }

    const unsubscribers = [
      chatSocket.on('status', setConnection),

      chatSocket.on('chat:history', (payload) => {
        setMessages(payload.messages || []);
      }),

      chatSocket.on('chat:message', (message) => {
        setMessages((current) =>
          // Reconnects can replay a message we already hold.
          current.some((existing) => existing.id === message.id) ? current : [...current, message]
        );
      }),

      chatSocket.on('presence:update', (payload) => {
        setPresence({ count: payload.count || 0, users: payload.users || [] });
      }),

      chatSocket.on('presence:user-updated', ({ user: updated }) => {
        setPresence((current) => ({
          ...current,
          users: current.users.map((member) => (member.id === updated.id ? updated : member)),
        }));
      }),

      chatSocket.on('chat:typing', ({ userId, name, isTyping }) => {
        setTypingUsers((current) => {
          const others = current.filter((entry) => entry.userId !== userId);
          return isTyping ? [...others, { userId, name }] : others;
        });

        // Clear stale indicators if the "stopped typing" event never arrives.
        const timers = typingTimers.current;
        clearTimeout(timers.get(userId));
        if (isTyping) {
          timers.set(
            userId,
            setTimeout(() => {
              setTypingUsers((current) => current.filter((entry) => entry.userId !== userId));
              timers.delete(userId);
            }, TYPING_TIMEOUT_MS)
          );
        }
      }),

      chatSocket.on('payment:premium-unlocked', (payload) => {
        premiumHandler.current?.(payload);
      }),

      chatSocket.on('auth-error', (message) => {
        authErrorHandler.current?.(message);
      }),
    ];

    chatSocket.connect(token);

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe());
      typingTimers.current.forEach((timer) => clearTimeout(timer));
      typingTimers.current.clear();
      chatSocket.disconnect();
    };
  }, [token]);

  const sendMessage = useCallback(async (text) => chatSocket.sendMessage(text), []);
  const setTyping = useCallback((isTyping) => chatSocket.setTyping(isTyping), []);

  return {
    messages,
    presence,
    typingUsers,
    connection,
    sendMessage,
    setTyping,
    isConnected: connection.status === 'connected',
  };
}
