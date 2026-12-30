"use client";

import { AuthBox } from "../components/AuthBox";
import { Brand } from "../components/Icons";
import { Workspace } from "../components/Workspace";
import { useAuth } from "../lib/useAuth";
import { isDemoMode } from "../lib/api";
import { useEffect, useState } from "react";

export default function Home() {
  const { ready, session, authError, retryAuth, signIn, signUp, signOut } = useAuth();
  const [theme,setTheme]=useState<"day"|"night">("day");
  const [language,setLanguage]=useState<"en"|"th">("en");
  const [motionPaused,setMotionPaused]=useState(false);
  useEffect(()=>{
    setTheme(localStorage.getItem("helpdesk-theme")==="night"?"night":"day");
    setLanguage(localStorage.getItem("helpdesk-language")==="th"?"th":"en");
    setMotionPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  },[]);
  function toggleTheme(){setTheme(v=>{const n=v==="day"?"night":"day";localStorage.setItem("helpdesk-theme",n);return n})}
  function toggleLanguage(){setLanguage(v=>{const n=v==="en"?"th":"en";localStorage.setItem("helpdesk-language",n);return n})}
  function toggleMotion(){setMotionPaused(v=>!v)}

  if (session) {
    return <Workspace key={session.token} session={session} signOut={signOut} theme={theme} language={language} toggleTheme={toggleTheme} toggleLanguage={toggleLanguage} motionPaused={motionPaused} toggleMotion={toggleMotion} />;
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

  return <AuthBox authError={authError} retryAuth={retryAuth} signIn={signIn} signUp={signUp} theme={theme} language={language} toggleTheme={toggleTheme} toggleLanguage={toggleLanguage} motionPaused={motionPaused} toggleMotion={toggleMotion} demoMode={isDemoMode} />;
}
