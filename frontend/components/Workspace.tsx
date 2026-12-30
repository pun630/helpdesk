"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { statusLabels, statuses, ticketReference, type Ticket, type TicketStatus } from "../lib/tickets";
import type { Session } from "../lib/useAuth";
import { Brand, Icon } from "./Icons";
import { RiversideBackdrop } from "./RiversideBackdrop";
import { RiversideControls } from "./RiversideControls";
import { isDemoMode } from "../lib/api";
import { resetDemoData } from "../lib/demo";
import { riversideIcon, riversideAvatar } from "./riverside-art.js";
import { NewRequest, PriorityLabel, RequestDetails, StatusBadge } from "./TicketDialogs";

const quickViews = [
  { value: "all", label: "All requests", icon: "inbox" },
  { value: "active", label: "Active", icon: "clock" },
  { value: "completed", label: "Completed", icon: "check" },
] as const;
const statusThai: Record<TicketStatus, string> = { new: "ใหม่", open: "รับเรื่องแล้ว", in_progress: "กำลังดำเนินการ", resolved: "แก้ไขแล้ว", closed: "ปิดงาน" };

type Filter = (typeof quickViews)[number]["value"] | TicketStatus | "unassigned";
type LoadState = { status: "loading" | "ready" } | { status: "error"; message: string };
type ActiveDialog = { kind: "create" } | { kind: "details"; id: number; submitted?: boolean };

function isCompleted(ticket: Ticket) {
  return ticket.status === "resolved" || ticket.status === "closed";
}

function matchesFilter(ticket: Ticket, filter: Filter) {
  if (filter === "all") return true;
  if (filter === "active") return !isCompleted(ticket);
  if (filter === "completed") return isCompleted(ticket);
  if (filter === "unassigned") return ticket.assigned_to === null && !isCompleted(ticket);
  return ticket.status === filter;
}

export function Workspace({ session, signOut, theme, language, toggleTheme, toggleLanguage, motionPaused, toggleMotion }: { session: Session; signOut: () => void; theme: "day"|"night"; language:"en"|"th"; toggleTheme:()=>void; toggleLanguage:()=>void; motionPaused:boolean; toggleMotion:()=>void }) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [load, setLoad] = useState<LoadState>({ status: "loading" });
  const [revision, setRevision] = useState(0);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [activeDialog, setActiveDialog] = useState<ActiveDialog | null>(null);

  const { user, token } = session;
  const isStaff = user.is_staff;
  const th=language==="th";
  const copy=(en:string,thai:string)=>th?thai:en;
  const shortDate = new Intl.DateTimeFormat(th ? "th-TH" : "en", { dateStyle: "medium" });
  useEffect(()=>{document.documentElement.lang=language;document.documentElement.dataset.theme=theme;},[language,theme]);
  const query = search.trim().toLowerCase();
  const hasFilters = filter !== "all" || query.length > 0;
  const completed = tickets.filter(isCompleted).length;
  const totals = { all: tickets.length, active: tickets.length - completed, completed };

  const visible = tickets.filter((ticket) => {
    if (!matchesFilter(ticket, filter)) return false;
    if (!query) return true;
    const terms = [ticket.title, ticket.description, ticketReference(ticket.id), ticket.owner_name, ticket.category];
    return terms.some((term) => term.toLowerCase().includes(query));
  });
  const totalLabel = th ? `${tickets.length} รายการ` : `${tickets.length} ${tickets.length === 1 ? "request" : "requests"}`;
  const countLabel = visible.length === tickets.length ? totalLabel : th ? `${visible.length} จาก ${totalLabel}` : `${visible.length} of ${totalLabel}`;
  const current = activeDialog?.kind === "details"
    ? tickets.find((ticket) => ticket.id === activeDialog.id)
    : undefined;

  useEffect(() => {
    const controller = new AbortController();

    api<Ticket[]>("/tickets/", { signal: controller.signal }, token)
      .then((items) => {
        if (controller.signal.aborted) return;
        setTickets(items);
        setLoad({ status: "ready" });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoad({
          status: "error",
          message: error instanceof Error ? error.message : "Please try again.",
        });
      });

    return () => controller.abort();
  }, [token, revision]);

  function refresh() {
    setLoad({ status: "loading" });
    setRevision((current) => current + 1);
  }

  function clearFilters() {
    setFilter("all");
    setSearch("");
  }

  function replaceTicket(ticket: Ticket) {
    setTickets((items) => [ticket, ...items.filter((item) => item.id !== ticket.id)]
      .sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at)));
  }

  function submitted(ticket: Ticket) {
    replaceTicket(ticket);
    clearFilters();
    setActiveDialog({ kind: "details", id: ticket.id, submitted: true });
    if (load.status === "error") refresh();
  }

  return (
    <>
      <a className="skip-link" href="#requests">{copy("Skip to requests", "ข้ามไปยังรายการคำขอ")}</a>
      <header className="workspace-header river-header">
        <RiversideBackdrop theme={theme} paused={motionPaused}/>
        <div className="header-inner">
          <Brand />
          <div className="account">
            <RiversideControls language={language} theme={theme} paused={motionPaused} toggleLanguage={toggleLanguage} toggleTheme={toggleTheme} toggleMotion={toggleMotion} />
            <span className="avatar account-avatar" aria-hidden="true" dangerouslySetInnerHTML={{ __html: riversideAvatar(user.username) }} />
            <div className="account-info"><strong title={user.username}>{user.username}</strong><small>{isStaff?copy("Support staff","เจ้าหน้าที่"):copy("Requester","ผู้แจ้ง")}</small></div>
            <button type="button" className="icon-button sign-out" onClick={signOut} aria-label={copy("Sign out","ออกจากระบบ")} title={copy("Sign out","ออกจากระบบ")}><Icon name="signOut" size={19} /></button>
          </div>
        </div>
      </header>

      {isDemoMode && (
        <aside className="demo-banner">
          <span>{copy("Portfolio demo · changes stay in this browser", "เดโมผลงาน · การเปลี่ยนแปลงเก็บในเบราว์เซอร์นี้")}</span>
          <button type="button" className="demo-reset" onClick={() => { resetDemoData(); refresh(); }}>
            {copy("Reset demo data", "รีเซ็ตข้อมูลเดโม")}
          </button>
        </aside>
      )}

      <section className="river-heading">          <div className="workspace-heading">
            <div>
              <h1 id="workspace-title">{isStaff ? copy("Ticket queue","คิวงานไอที") : copy("My requests","คำขอของฉัน")}</h1>
              <p>{isStaff ? copy("Review and respond to requests from your team.","ตรวจสอบและตอบกลับคำขอจากทีม") : copy("Follow updates from IT support.","ติดตามคำขอและการตอบกลับจากทีมไอที")}</p>
            </div>
            <button
              type="button"
              className="button button-primary new-request-button"
              aria-haspopup="dialog"
              onClick={() => setActiveDialog({ kind: "create" })}
            >
              <Icon name="plus" size={19} />
              {copy("New request","แจ้งปัญหา")}
            </button>
          </div>
      </section>

      <main className="workspace">
        <section className="workspace-overview">
          <div className="quick-views" role="group" aria-label={copy("Request overview", "ภาพรวมคำขอ")}>
            {quickViews.map((view) => (
              <button
                key={view.value}
                type="button"
                className="quick-view"
                aria-pressed={filter === view.value}
                aria-controls="requests"
                disabled={load.status !== "ready"}
                onClick={() => setFilter(view.value)}
              >
                <span className="quick-view-stat">
                  <span className="quick-view-label">{copy(view.label, view.value==="all"?"ทั้งหมด":view.value==="active"?"กำลังดำเนินการ":"เสร็จแล้ว")}</span>
                  <strong className="quick-view-number">{load.status === "ready" ? totals[view.value] : "—"}</strong>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="request-board" id="requests" aria-label="Support requests" tabIndex={-1}>
          <div className="board-toolbar">
            <label className="search-field">
              <Icon name="search" size={19} />
              <span className="sr-only">{copy("Search requests", "ค้นหาคำขอ")}</span>
              <input
                type="search"
                placeholder={copy("Search requests","ค้นหาคำขอ")}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label className="status-filter">
              <span className="sr-only">{copy("Filter requests", "กรองคำขอ")}</span>
              <select value={filter} onChange={(event) => setFilter(event.target.value as Filter)}>
                <option value="all">{copy("All statuses","ทุกสถานะ")}</option>
                <option value="active">{copy("Active","กำลังดำเนินการ")}</option>
                <option value="completed">{copy("Completed","เสร็จแล้ว")}</option>
                <optgroup label={copy("Individual statuses","สถานะแต่ละรายการ")}>
                  {statuses.map((status) => <option key={status} value={status}>{th ? statusThai[status] : statusLabels[status]}</option>)}
                </optgroup>
                {isStaff && <option value="unassigned">{copy("Unassigned","ยังไม่มีผู้รับ")}</option>}
              </select>
              <Icon name="chevron" size={16} />
            </label>
          </div>

          {load.status === "loading" && (
            <div className="board-state" role="status">
              <span className="loading-ring" aria-hidden="true" />
              <p>{copy("Loading requests…", "กำลังโหลดคำขอ…")}</p>
            </div>
          )}
          {load.status === "error" && (
            <div className="board-state">
              <span className="empty-mark"><Icon name="alert" size={25} /></span>
              <h2>{copy("Couldn’t load requests","โหลดรายการไม่สำเร็จ")}</h2>
              <p role="alert">{load.message}</p>
              <button className="button button-outline" type="button" onClick={refresh}>{copy("Try again","ลองอีกครั้ง")}</button>
            </div>
          )}
          {load.status === "ready" && visible.length === 0 && (
            <div className="board-state">
              <span className="empty-mark"><Icon name={hasFilters ? "search" : "inbox"} size={26} /></span>
              <h2>{hasFilters ? copy("No matching requests","ไม่พบรายการ") : copy("No requests yet","ยังไม่มีคำขอ")}</h2>
              <p>
                {hasFilters ? copy("Try a different search or status.","ลองเปลี่ยนคำค้นหาหรือตัวกรอง") : isStaff
                  ? copy("New requests from your team will appear here.","คำขอใหม่จะแสดงที่นี่")
                  : copy("Tell IT what happened and which device or app is affected.","แจ้งปัญหาและอุปกรณ์หรือแอปที่เกี่ยวข้อง")}
              </p>
              {hasFilters && (
                <button type="button" className="button button-outline" onClick={clearFilters}>{copy("Clear filters","ล้างตัวกรอง")}</button>
              )}
              {!hasFilters && !isStaff && (
                <button
                  type="button"
                  className="button button-outline"
                  aria-haspopup="dialog"
                  onClick={() => setActiveDialog({ kind: "create" })}
                >
                  {copy("Send a request", "ส่งคำขอ")}
                </button>
              )}
            </div>
          )}
          {load.status === "ready" && visible.length > 0 && (
            <table className="request-table" aria-label={isStaff ? copy("Ticket queue","คิวงานไอที") : copy("My requests","คำขอของฉัน")}>
              <thead>
                <tr>
                  <th scope="col">{copy("Request","เรื่องที่แจ้ง")}</th>
                  <th scope="col" className="column-status">{copy("Status","สถานะ")}</th>
                  <th scope="col" className="column-category">{copy("Category","ประเภท")}</th>
                  <th scope="col" className="column-priority">{copy("Priority","ความสำคัญ")}</th>
                  <th scope="col" className="column-date">{copy("Updated","อัปเดต")}</th>
                  <th className="column-arrow" aria-hidden="true" />
                </tr>
              </thead>
              <tbody>
                {visible.map((ticket) => (
                  <tr key={ticket.id}>
                    <td className="column-request">
                      <button
                        type="button"
                        className="request-link"
                        aria-haspopup="dialog"
                        onClick={() => setActiveDialog({ kind: "details", id: ticket.id })}
                      >
                        <span className="ticket-pixel" dangerouslySetInnerHTML={{__html:riversideIcon(ticket.category)}} />
                        <span className="ticket-copy"><strong>{ticket.title}</strong>
                        <span className="row-meta">
                          <span className="ticket-reference">{ticketReference(ticket.id)}</span>
                          {isStaff && <span className="ticket-owner">{ticket.owner_name}</span>}
                        </span></span>
                      </button>
                    </td>
                    <td className="column-status"><StatusBadge status={ticket.status} language={language} /></td>
                    <td className="column-category">{language === "th" ? ({"Access & accounts":"บัญชีและสิทธิ์เข้าใช้",Hardware:"ฮาร์ดแวร์",Software:"ซอฟต์แวร์",Network:"เครือข่าย",Other:"อื่น ๆ"}[ticket.category] ?? ticket.category) : ticket.category}</td>
                    <td className="column-priority"><PriorityLabel priority={ticket.priority} language={language} /></td>
                    <td className="column-date">
                      <time dateTime={ticket.updated_at}>{shortDate.format(new Date(ticket.updated_at))}</time>
                    </td>
                    <td className="column-arrow" aria-hidden="true"><Icon name="chevron" size={16} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className={load.status === "ready" && visible.length ? "board-count" : "sr-only"} role="status">
            {load.status === "ready" ? countLabel : ""}
          </p>
        </section>
      </main>

      {activeDialog?.kind === "create" && (
        <NewRequest token={token} language={language} onSubmit={submitted} onClose={() => setActiveDialog(null)} />
      )}
      {activeDialog?.kind === "details" && current && (
        <RequestDetails
          key={current.id}
          ticket={current}
          session={session}
          language={language}
          submitted={activeDialog.submitted}
          onChange={replaceTicket}
          onClose={() => setActiveDialog(null)}
        />
      )}
    </>
  );
}
