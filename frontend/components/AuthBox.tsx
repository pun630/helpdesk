"use client";

import { useState, type FormEvent, useEffect } from "react";
import { RiversideBackdrop } from "./RiversideBackdrop";
import { RiversideControls } from "./RiversideControls";
import { Brand, Icon } from "./Icons";

type AuthBoxProps = {
  authError: string | null;
  retryAuth: () => Promise<void>;
  signIn: (username: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  theme: "day"|"night";
  language:"en"|"th";
  toggleTheme:()=>void;
  toggleLanguage:()=>void;
  motionPaused: boolean;
  toggleMotion:()=>void;
  demoMode?: boolean;
};

export function AuthBox({ authError, retryAuth, signIn, signUp, theme, language, toggleTheme, toggleLanguage, motionPaused, toggleMotion, demoMode = false }: AuthBoxProps) {
  const th=language==="th";
  const copy=(en:string,thai:string)=>th?thai:en;
  useEffect(()=>{document.documentElement.lang=language;document.documentElement.dataset.theme=theme},[language,theme]);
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
      setError(registering ? copy("Enter your email address.", "กรอกอีเมล") : copy("Enter your email or username.", "กรอกอีเมลหรือชื่อผู้ใช้"));
      return;
    }
    setError("");
    setBusy(true);

    try {
      const submitCredentials = registering ? signUp : signIn;
      await submitCredentials(username.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : copy("Something went wrong. Please try again.", "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง"));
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

  async function enterDemo(role: "requester" | "staff") {
    setError("");
    setBusy(true);
    try {
      await signIn(role === "staff" ? "demo-staff" : "demo-requester", "");
    } catch (err) {
      setError(err instanceof Error ? err.message : copy("Couldn’t open the demo.", "เปิดเดโมไม่สำเร็จ"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-frame riverside-auth">
        <RiversideBackdrop theme={theme} room paused={motionPaused} />
        <div className="auth-controls"><RiversideControls language={language} theme={theme} paused={motionPaused} toggleLanguage={toggleLanguage} toggleTheme={toggleTheme} toggleMotion={toggleMotion} /></div>
        <main className="auth-main">
          <div className="auth-content">
            <Brand />
            {authError ? (
              <div className="auth-heading">
                <h1>{copy("Can’t reconnect", "เชื่อมต่อไม่ได้")}</h1>
                <p>{copy("Your saved sign-in is still here. Check your connection and try again.", "ข้อมูลเข้าสู่ระบบยังอยู่ ลองตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง")}</p>
                <p className="form-error" role="alert">{authError}</p>
                <button type="button" className="button button-primary auth-submit" onClick={retrySession} disabled={retrying}>
                  {retrying ? copy("Reconnecting…", "กำลังเชื่อมต่อ…") : copy("Try again", "ลองอีกครั้ง")}
                </button>
              </div>
            ) : demoMode ? (
              <div className="auth-heading demo-entry">
                <span className="demo-kicker">{copy("PORTFOLIO PREVIEW", "ตัวอย่างผลงาน")}</span>
                <h1>{copy("Explore Riverside Helpdesk", "ลองใช้ Helpdesk Riverside")}</h1>
                <p>{copy("Choose a role to explore the working request flow. Demo changes stay in this browser.", "เลือกบทบาทเพื่อทดลองการแจ้งและจัดการเคส ข้อมูลเดโมเก็บไว้ในเบราว์เซอร์นี้")}</p>
                <div className="demo-entry-actions">
                  <button type="button" className="button button-primary auth-submit" onClick={() => void enterDemo("requester")} disabled={busy}>
                    {busy ? copy("Opening…", "กำลังเปิด…") : copy("Try as requester", "ลองเป็นผู้แจ้ง")}
                  </button>
                  <button type="button" className="button button-outline auth-submit" onClick={() => void enterDemo("staff")} disabled={busy}>
                    {copy("Try as IT staff", "ลองเป็นเจ้าหน้าที่")}
                  </button>
                </div>
                {error && <p className="form-error" role="alert">{error}</p>}
              </div>
            ) : (
              <>
                <div className="auth-heading">
                  <h1>{registering ? copy("Create an account","สร้างบัญชี") : copy("Sign in","เข้าสู่ระบบ")}</h1>
                  <p>{registering ? copy("Send IT requests and follow their progress.","แจ้งปัญหาและติดตามความคืบหน้า") : copy("View your requests and replies from IT support.","ติดตามคำขอและการตอบกลับจากทีมไอที")}</p>
                </div>

                <form className="auth-form" onSubmit={submit}>
                  <label className="field">
                    <span>{registering ? copy("Email address","อีเมล") : copy("Email or staff username","อีเมลหรือชื่อผู้ใช้")}</span>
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
                    <label htmlFor="account-password">{copy("Password","รหัสผ่าน")}</label>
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
                        aria-label={showPassword ? copy("Hide password", "ซ่อนรหัสผ่าน") : copy("Show password", "แสดงรหัสผ่าน")}
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={busy}
                      >
                        <Icon name={showPassword ? "eyeOff" : "eye"} size={18} />
                      </button>
                    </div>
                    {registering && <p className="field-hint" id="password-hint">{copy("Use at least 8 characters.", "ใช้รหัสผ่านอย่างน้อย 8 ตัวอักษร")}</p>}
                  </div>

                  {error && <p className="form-error" role="alert">{error}</p>}
                  <button type="submit" className="button button-primary auth-submit" disabled={busy}>
                    {busy ? copy("Please wait…", "กรุณารอสักครู่…") : registering ? copy("Create account", "สร้างบัญชี") : copy("Sign in", "เข้าสู่ระบบ")}
                  </button>
                </form>

                <div className="auth-mode">
                  <span>{registering ? copy("Already have an account?","มีบัญชีอยู่แล้วใช่ไหม") : copy("New to Helpdesk?","ยังไม่มีบัญชีใช่ไหม")}</span>
                  <button type="button" className="text-button" onClick={switchMode} disabled={busy}>
                    {registering ? copy("Sign in", "เข้าสู่ระบบ") : copy("Create an account", "สร้างบัญชี")}
                  </button>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
