'use client';

import { useCallback, useEffect, useState } from 'react';
import * as apiClient from './ApiClient.js';
import * as sessionStore from './SessionStore.js';
import * as googleSignIn from './GoogleSignIn.js';


export default function useSession() {
  const [status, setStatus] = useState('loading');
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [error, setError] = useState(null);

  // Restore a previous session once, on mount.
  useEffect(() => {
    let cancelled = false;

    const restore = async () => {
      const storedToken = sessionStore.read();
      if (!storedToken) {
        setStatus('anonymous');
        return;
      }

      try {
        const { user: restored } = await apiClient.fetchCurrentUser();
        if (cancelled) return;
        setUser(restored);
        setToken(storedToken);
        setStatus('authenticated');
      } catch (caught) {
        if (cancelled) return;
        // 401 means the token expired or the server restarted and lost the
        // in-memory user. Either way, a fresh sign-in is required.
        if (caught.status === 401) {
          sessionStore.clear();
        } else {
          setError(caught.message);
        }
        setStatus('anonymous');
      }
    };

    restore();
    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback(async (credential) => {
    setError(null);
    try {
      const { token: issued, user: signedIn } = await apiClient.loginWithGoogle(credential);
      sessionStore.save(issued);
      setToken(issued);
      setUser(signedIn);
      setStatus('authenticated');
    } catch (caught) {
      setError(caught.message);
      setStatus('anonymous');
    }
  }, []);

  /** Local development only - bypasses Google so the chat can be exercised. */
  const devSignIn = useCallback(async (name) => {
    setError(null);
    try {
      const { token: issued, user: signedIn } = await apiClient.devLogin(name);
      sessionStore.save(issued);
      setToken(issued);
      setUser(signedIn);
      setStatus('authenticated');
    } catch (caught) {
      setError(caught.message);
    }
  }, []);

  const signOut = useCallback(() => {
    googleSignIn.disableAutoSelect();
    sessionStore.clear();
    setToken(null);
    setUser(null);
    setError(null);
    setStatus('anonymous');
  }, []);

  /** Merges server-pushed profile changes, e.g. the premium unlock. */
  const mergeUser = useCallback((patch) => {
    setUser((current) => (current ? { ...current, ...patch } : current));
  }, []);

  return { status, user, token, error, signIn, devSignIn, signOut, mergeUser, setError };
}
