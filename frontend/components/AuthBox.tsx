"use client";

import { useState, type FormEvent } from "react";
import { Brand, Icon } from "./Icons";

type AuthBoxProps = {
  authError: string | null;
  retryAuth: () => Promise<void>;
  signIn: (username: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
};

export function AuthBox({ authError, retryAuth, signIn, signUp }: AuthBoxProps) {
  const [registering, setRegistering] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!username.trim()) {
      setError(registering ? "Enter your email address." : "Enter your email or username.");
      return;
    }
    setError("");
    setBusy(true);

    try {
      const submitCredentials = registering ? signUp : signIn;
      await submitCredentials(username.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function switchMode() {
    setRegistering(!registering);
    setPassword("");
    setShowPassword(false);
    setError("");
  }

  async function retrySession() {
    setRetrying(true);
    try {
      await retryAuth();
    } finally {
      setRetrying(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-frame">
        <main className="auth-main">
          <div className="auth-content">
            <Brand />
            {authError ? (
              <div className="auth-heading">
                <h1>Can’t reconnect</h1>
                <p>Your saved sign-in is still here. Check your connection and try again.</p>
                <p className="form-error" role="alert">{authError}</p>
                <button type="button" className="button button-primary auth-submit" onClick={retrySession} disabled={retrying}>
                  {retrying ? "Reconnecting…" : "Try again"}
                </button>
              </div>
            ) : (
              <>
                <div className="auth-heading">
                  <h1>{registering ? "Create an account" : "Sign in"}</h1>
                  <p>{registering ? "Send IT requests and follow their progress." : "View your requests and replies from IT support."}</p>
                </div>

                <form className="auth-form" onSubmit={submit}>
                  <label className="field">
                    <span>{registering ? "Email address" : "Email or staff username"}</span>
                    <input
                      name="username"
                      type={registering ? "email" : "text"}
                      autoComplete={registering ? "email" : "username"}
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder={registering ? "you@example.com" : undefined}
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                      disabled={busy}
                      required
                    />
                  </label>

                  <div className="field">
                    <label htmlFor="account-password">Password</label>
                    <div className="password-field">
                      <input
                        id="account-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete={registering ? "new-password" : "current-password"}
                        minLength={registering ? 8 : undefined}
                        aria-describedby={registering ? "password-hint" : undefined}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        disabled={busy}
                        required
                      />
                      <button
                        type="button"
                        className="icon-button password-toggle"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={busy}
                      >
                        <Icon name={showPassword ? "eyeOff" : "eye"} size={18} />
                      </button>
                    </div>
                    {registering && <p className="field-hint" id="password-hint">Use at least 8 characters.</p>}
                  </div>

                  {error && <p className="form-error" role="alert">{error}</p>}
                  <button type="submit" className="button button-primary auth-submit" disabled={busy}>
                    {busy ? "Please wait…" : registering ? "Create account" : "Sign in"}
                  </button>
                </form>

                <div className="auth-mode">
                  <span>{registering ? "Already have an account?" : "New to Helpdesk?"}</span>
                  <button type="button" className="text-button" onClick={switchMode} disabled={busy}>
                    {registering ? "Sign in" : "Create an account"}
                  </button>
                </div>
              </>
            )}
          </div>
        </main>
        <div className="auth-visual" aria-hidden="true" />
      </div>
    </div>
  );
}
