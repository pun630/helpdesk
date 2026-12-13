"use client";

import { AuthBox } from "../components/AuthBox";
import { Brand } from "../components/Icons";
import { Workspace } from "../components/Workspace";
import { useAuth } from "../lib/useAuth";

export default function Home() {
  const { ready, session, authError, retryAuth, signIn, signUp, signOut } = useAuth();

  if (session) {
    return <Workspace key={session.token} session={session} signOut={signOut} />;
  }

  if (!ready) {
    return (
      <main className="session-loading" aria-busy="true">
        <div className="session-loading-content">
          <Brand />
          <span className="session-loading-indicator" aria-hidden="true" />
          <p role="status">Restoring your workspace…</p>
        </div>
      </main>
    );
  }

  return <AuthBox authError={authError} retryAuth={retryAuth} signIn={signIn} signUp={signUp} />;
}
