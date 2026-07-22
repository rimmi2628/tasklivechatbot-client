'use client';

import { useEffect, useRef, useState } from 'react';
import * as googleSignIn from '@/lib/GoogleSignIn.js';


const DEV_LOGIN_ENABLED = process.env.NEXT_PUBLIC_ENABLE_DEV_LOGIN === 'true';

export default function LoginScreen({ onCredential, onDevSignIn, error }) {
  const buttonSlot = useRef(null);
  const [setupError, setSetupError] = useState(null);
  const [devName, setDevName] = useState('');

  useEffect(() => {
    let cancelled = false;

    const setup = async () => {
      try {
        await googleSignIn.initialise((credential) => {
          if (!cancelled) onCredential(credential);
        });
        if (!cancelled) googleSignIn.renderButton(buttonSlot.current);
      } catch (caught) {
        // With dev login available this is expected, not an error worth showing.
        if (!cancelled && !DEV_LOGIN_ENABLED) setSetupError(caught.message);
      }
    };

    setup();
    return () => {
      cancelled = true;
    };
  }, [onCredential]);

  const message = setupError || error;

  return (
    <main className="centered">
      <div className="login-card">
        <h1>AI Live Chat</h1>
        <p>Real-time chat with Gemini-powered replies and summaries.</p>

        <ul className="feature-list">
          <li>
            <span>💬</span>
            <span>Live room over WebSockets — messages arrive instantly</span>
          </li>
          <li>
            <span>✨</span>
            <span>Gemini suggests replies from the actual conversation</span>
          </li>
          <li>
            <span>⭐</span>
            <span>Unlock AI summaries with a one-time premium upgrade</span>
          </li>
        </ul>

        {message ? (
          <div className="notice error inline">
            <span>{message}</span>
          </div>
        ) : null}

        <div className="google-button-slot" ref={buttonSlot} />

        {DEV_LOGIN_ENABLED ? (
          <form
            className="dev-login"
            onSubmit={(event) => {
              event.preventDefault();
              onDevSignIn(devName.trim() || 'Dev User');
            }}
          >
            <span className="dev-login-label">Local development sign-in</span>
            <div className="dev-login-row">
              <input
                value={devName}
                onChange={(event) => setDevName(event.target.value)}
                placeholder="Your name"
                maxLength={40}
              />
              <button type="submit" className="ghost-button">
                Continue
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </main>
  );
}
