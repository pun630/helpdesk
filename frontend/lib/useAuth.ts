"use client";
import { useCallback, useEffect, useState } from "react";
import { ApiError, api, tokenStorageKey } from "./api";
export type User = { id: number; username: string; email: string; is_staff: boolean };
export type Session = { token: string; user: User };
export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const restoreSession = useCallback(async () => {
    setReady(false);
    setAuthError(null);
    const token = localStorage.getItem(tokenStorageKey);
    if (!token) {
      setSession(null);
      setReady(true);
      return;
    }

    try {
      const user = await api<User>("/auth/me/", {}, token);
      setSession({ token, user });
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        localStorage.removeItem(tokenStorageKey);
        setSession(null);
      } else {
        setAuthError(error instanceof Error ? error.message : "Can’t restore your session. Please try again.");
      }
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => { void restoreSession(); }, [restoreSession]);

  async function signIn(email: string, password: string) { const r = await api<{ token: string }>("/auth/login/", { method: "POST", body: JSON.stringify({ username: email, password }) }); localStorage.setItem(tokenStorageKey, r.token); const user = await api<User>("/auth/me/", {}, r.token); setSession({ token: r.token, user }); }
  async function signUp(email: string, password: string) { await api("/auth/register/", { method: "POST", body: JSON.stringify({ username: email, email, password }) }); await signIn(email, password); }
  function signOut() { localStorage.removeItem(tokenStorageKey); setSession(null); }
  return { session, ready, authError, retryAuth: restoreSession, signIn, signUp, signOut };
}
