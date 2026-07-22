'use client';

import { useCallback, useEffect, useState } from 'react';
import useSession from '@/lib/useSession.js';
import useChatRoom from '@/lib/useChatRoom.js';
import * as apiClient from '@/lib/ApiClient.js';
import LoginScreen from '@/components/LoginScreen.jsx';
import ChatHeader from '@/components/ChatHeader.jsx';
import MessageList from '@/components/MessageList.jsx';
import MessageComposer from '@/components/MessageComposer.jsx';
import AiToolbar from '@/components/AiToolbar.jsx';

export default function Page() {
  const { status, user, token, error, signIn, devSignIn, signOut, mergeUser } = useSession();
  const [notice, setNotice] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [paymentConfig, setPaymentConfig] = useState(null);

  
  const handlePremiumUnlocked = useCallback(
    (payload) => {
      mergeUser(payload.user);
      setNotice({ type: 'success', text: '⭐ Premium unlocked — AI summaries are now available!' });
    },
    [mergeUser]
  );

  const handleAuthError = useCallback(
    (message) => {
      setNotice({ type: 'error', text: message });
      signOut();
    },
    [signOut]
  );

  const { messages, presence, typingUsers, connection, sendMessage, setTyping, isConnected } =
    useChatRoom({
      token,
      onPremiumUnlocked: handlePremiumUnlocked,
      onAuthError: handleAuthError,
    });

  // Price and key id for the checkout widget; safe to fetch unauthenticated.
  useEffect(() => {
    if (status !== 'authenticated') return;
    apiClient
      .fetchPaymentConfig()
      .then(setPaymentConfig)
      .catch(() => setPaymentConfig({ enabled: false }));
  }, [status]);

  if (status === 'loading') {
    return (
      <main className="centered">
        <span className="spinner lg" />
      </main>
    );
  }

  if (status === 'anonymous') {
    return <LoginScreen onCredential={signIn} onDevSignIn={devSignIn} error={error} />;
  }

  const typingLabel =
    typingUsers.length === 0
      ? ''
      : typingUsers.length === 1
        ? `${typingUsers[0].name} is typing…`
        : `${typingUsers.length} people are typing…`;

  return (
    <main className="shell">
      <ChatHeader
        user={user}
        presence={presence}
        connection={connection}
        onSignOut={signOut}
      />

      {connection.status !== 'connected' && connection.status !== 'connecting' ? (
        <div className="notice warn">
          <span className={`status-dot ${connection.status}`} />
          <span>
            {connection.detail ||
              'Reconnecting to the chat server… (a sleeping Render instance can take ~30s to wake)'}
          </span>
        </div>
      ) : null}

      {notice ? (
        <div className={`notice ${notice.type}`}>
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss">
            ×
          </button>
        </div>
      ) : null}

      <MessageList messages={messages} currentUserId={user.id} />

      <div className="typing-line">{typingLabel}</div>

      <AiToolbar
        user={user}
        paymentConfig={paymentConfig}
        onSuggestions={setSuggestions}
        onNotice={setNotice}
      />

      <MessageComposer
        onSend={sendMessage}
        onTyping={setTyping}
        disabled={!isConnected}
        suggestions={suggestions}
        onUseSuggestion={() => setSuggestions([])}
      />
    </main>
  );
}
