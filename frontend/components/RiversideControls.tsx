"use client";

import { Icon, type IconName } from "./Icons";

type Props = {
  language: "en" | "th";
  theme: "day" | "night";
  paused: boolean;
  toggleLanguage: () => void;
  toggleTheme: () => void;
  toggleMotion: () => void;
};

export function RiversideControls({ language, theme, paused, toggleLanguage, toggleTheme, toggleMotion }: Props) {
  const th = language === "th";
  return (
    <div className="river-controls">
      <button type="button" className="river-language" onClick={toggleLanguage} aria-label={th ? "เปลี่ยนภาษา" : "Change language"}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.2"/><path d="M2.8 10h14.4M10 2.8c2 2 2.9 4.4 2.9 7.2s-.9 5.2-2.9 7.2c-2-2-2.9-4.4-2.9-7.2S8 4.8 10 2.8Z"/></svg>
        {th ? "EN" : "TH"}
      </button>
      <button type="button" className="river-switch" data-theme={theme} onClick={toggleTheme} role="switch" aria-checked={theme === "night"} aria-label={th ? "สลับโหมดกลางคืน" : "Toggle night mode"}>
        <svg viewBox="0 0 56 28" aria-hidden="true" shapeRendering="crispEdges">
          <g className="switch-shine"><path fill="#a4d7f7" d="M0 0h56v28H0z"/><path fill="#fffbe9" d="M30 18h3v-2h3v-3h3v-2h5v2h2v3h3v2h3v2H30zM34 6h2V4h5v2h2v1h-9z"/><path fill="#709bdd" d="M20 28v-4h7v-2h5v-1h10v2h11v5z"/></g>
          <g className="switch-night"><path fill="#233765" d="M0 0h56v28H0z"/><path fill="#ffd690" d="M13 8h1V5h1v3h2v1h-2v2h-1V9h-2V8h1M25 12h2v2h-2zM9 16h1v1H9zM21 5h1v1h-1z"/><path fill="#8596d9" d="M0 28v-9h8v1h4v2h8v-3h8v-2h6v11z"/></g>
          <g className="switch-orb"><path fill="currentColor" d="M10 4h8v2h3v3h2v10h-2v3h-3v2h-8v-2H7v-3H5V9h2V6h3z"/><path fill="#ffe180" d="M10 5h8v2h2v2h2v10h-2v2h-2v2h-8v-2H8v-2H6V9h2V7h2z"/><path fill="#fff5ca" d="M10 7h4v1h-3v2H9v3H8V9h2z"/><path className="switch-shade" fill="#233765" d="M14 4h6v2h2v3h2v7h-5v-1h-3v-2h-2v-3h-1V6z"/></g>
        </svg>
      </button>
      <button type="button" className="river-pause" onClick={toggleMotion} aria-pressed={paused} aria-label={paused ? (th ? "เล่นภาพเคลื่อนไหว" : "Resume animation") : (th ? "หยุดภาพเคลื่อนไหว" : "Pause animation")} title={paused ? (th ? "เล่นภาพเคลื่อนไหว" : "Resume animation") : (th ? "หยุดภาพเคลื่อนไหว" : "Pause animation")}>
        <Icon name={(paused ? "play" : "pause") as IconName} size={16} />
      </button>
    </div>
  );
}
