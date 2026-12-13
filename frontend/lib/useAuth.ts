"use client";
import { useEffect, useState } from "react";
import { api } from "./api";
export type User = { id: number; username: string; email: string; is_staff: boolean };
export type Session = { token: string; user: User };
export function useAuth() {
  const [session, setSession] = useState<Session | null>(null); const [ready, setReady] = useState(false);
  useEffect(() => { const token = localStorage.getItem("helpdesk-token"); if (!token) { setReady(true); return; } api<User>("/auth/me/", {}, token).then(user => setSession({ token, user })).catch(() => localStorage.removeItem("helpdesk-token")).finally(() => setReady(true)); }, []);
  async function signIn(email: string, password: string) { const r = await api<{ token: string }>("/auth/login/", { method: "POST", body: JSON.stringify({ username: email, password }) }); localStorage.setItem("helpdesk-token", r.token); const user = await api<User>("/auth/me/", {}, r.token); setSession({ token: r.token, user }); }
  async function signUp(email: string, password: string) { await api("/auth/register/", { method: "POST", body: JSON.stringify({ username: email, email, password }) }); await signIn(email, password); }
  function signOut() { localStorage.removeItem("helpdesk-token"); setSession(null); }
  return { session, ready, signIn, signUp, signOut };
}
