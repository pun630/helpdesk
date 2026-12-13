"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { api } from "../lib/api";
import {
  categories,
  priorities,
  priorityLabels,
  statuses,
  statusLabels,
  ticketReference,
  type Ticket,
  type TicketComment,
  type TicketPriority,
  type TicketStatus,
} from "../lib/tickets";
import type { Session, User } from "../lib/useAuth";
import { Icon } from "./Icons";

function Drawer({ children, busy, onClose }: { children: ReactNode; busy: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const drawer = ref.current;
    if (!drawer) return;
    const previousFocus = document.activeElement;
    drawer.showModal();
    drawer.querySelector<HTMLElement>("[data-initial-focus]")?.focus();
    return () => {
      drawer.close();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      className="drawer"
      ref={ref}
      aria-labelledby="drawer-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
    >
      {children}
    </dialog>
  );
}

function CloseButton({ disabled, onClose }: { disabled: boolean; onClose: () => void }) {
  return (
    <button type="button" className="icon-button close-drawer" aria-label="Close" disabled={disabled} onClick={onClose}>
      <Icon name="close" size={21} />
    </button>
  );
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span className={"status-badge status-" + status}>
      <span className="indicator-dot" aria-hidden="true" />
      {statusLabels[status]}
    </span>
  );
}

export function PriorityLabel({ priority }: { priority: TicketPriority }) {
  return <span className={priority === "urgent" ? "priority-urgent" : undefined}>{priorityLabels[priority]}</span>;
}

type NewRequestProps = { token: string; onSubmit: (ticket: Ticket) => void; onClose: () => void };

export function NewRequest({ token, onSubmit, onClose }: NewRequestProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [priority, setPriority] = useState<TicketPriority>("normal");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !description.trim() || busy) return;
    setBusy(true);
    setError("");

    try {
      const ticket = await api<Ticket>("/tickets/", {
        method: "POST",
        body: JSON.stringify({ title: title.trim(), description: description.trim(), category, priority }),
      }, token);
      onSubmit(ticket);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn’t submit the request. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Drawer busy={busy} onClose={onClose}>
      <header className="drawer-header">
        <h2 id="drawer-title">New request</h2>
        <CloseButton disabled={busy} onClose={onClose} />
      </header>
      <form className="drawer-form" onSubmit={submit}>
        <div className="drawer-body create-body">
          <label className="field">
            <span>Subject</span>
            <input
              data-initial-focus
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="I can’t connect to the office VPN"
              maxLength={160}
              required
              disabled={busy}
            />
          </label>
          <label className="field">
            <span>Description</span>
            <textarea
              placeholder="Describe what happened and include any error message."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={5}
              required
              disabled={busy}
            />
          </label>
          <div className="field-grid">
            <label className="field">
              <span>Category</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)} disabled={busy}>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Priority</span>
              <select value={priority} onChange={(event) => setPriority(event.target.value as TicketPriority)} disabled={busy}>
                {priorities.map((item) => <option key={item} value={item}>{priorityLabels[item]}</option>)}
              </select>
            </label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
        </div>
        <footer className="drawer-footer drawer-actions">
          <button type="button" className="button button-outline" onClick={onClose} disabled={busy}>Cancel</button>
          <button type="submit" className="button button-primary" disabled={busy || !title.trim() || !description.trim()}>
            {busy ? "Submitting…" : "Submit request"}
          </button>
        </footer>
      </form>
    </Drawer>
  );
}

type TicketChanges = Partial<Pick<Ticket, "status" | "priority" | "assigned_to">>;
type RequestDetailsProps = {
  ticket: Ticket;
  session: Session;
  submitted?: boolean;
  onChange: (ticket: Ticket) => void;
  onClose: () => void;
};

const dateAndTime = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" });

export function RequestDetails({ ticket, session, submitted, onChange, onClose }: RequestDetailsProps) {
  const [reply, setReply] = useState("");
  const [pending, setPending] = useState<"update" | "reply" | null>(null);
  const [updateError, setUpdateError] = useState("");
  const [replyError, setReplyError] = useState("");
  const [lastReply, setLastReply] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [staff, setStaff] = useState<User[] | "error" | null>(null);
  const replyRef = useRef<HTMLLIElement>(null);
  const { token, user } = session;
  const busy = pending !== null;
  const staffOptions = Array.isArray(staff) ? staff : [];
  const currentAssignee = ticket.assigned_to !== null && !staffOptions.some((person) => person.id === ticket.assigned_to);
  const path = "/tickets/" + ticket.id + "/";

  useEffect(() => {
    if (!user.is_staff) return;
    const controller = new AbortController();

    api<User[]>("/auth/staff/", { signal: controller.signal }, token)
      .then((people) => {
        if (!controller.signal.aborted) setStaff(people);
      })
      .catch(() => {
        if (!controller.signal.aborted) setStaff("error");
      });

    return () => controller.abort();
  }, [token, user.is_staff]);

  useEffect(() => {
    if (lastReply !== null) replyRef.current?.scrollIntoView({ block: "nearest" });
  }, [lastReply]);

  async function update(changes: TicketChanges) {
    if (busy) return;
    setPending("update");
    setSaved(false);
    setUpdateError("");
    try {
      const updated = await api<Ticket>(path, { method: "PATCH", body: JSON.stringify(changes) }, token);
      onChange(updated);
      setSaved(true);
    } catch (err) {
      setUpdateError(err instanceof Error ? err.message : "Couldn’t save the changes. Try again.");
    } finally {
      setPending(null);
    }
  }

  async function sendReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reply.trim() || busy) return;
    setPending("reply");
    setReplyError("");
    try {
      const comment = await api<TicketComment>(path + "comments/", {
        method: "POST",
        body: JSON.stringify({ message: reply.trim() }),
      }, token);
      onChange({ ...ticket, comments: [...ticket.comments, comment] });
      setReply("");
      setLastReply(comment.id);
    } catch (err) {
      setReplyError(err instanceof Error ? err.message : "Couldn’t send the reply. Try again.");
    } finally {
      setPending(null);
    }
  }

  return (
    <Drawer busy={busy} onClose={onClose}>
      <header className="drawer-header">
        <div className="drawer-ticket-label">
          <span className="ticket-reference">{ticketReference(ticket.id)}</span>
          <StatusBadge status={ticket.status} />
        </div>
        <CloseButton disabled={busy} onClose={onClose} />
      </header>
      <div className="drawer-body details-body">
        {submitted && (
          <p className="form-success" role="status"><Icon name="check" size={17} />Request submitted.</p>
        )}
        <h2 id="drawer-title">{ticket.title}</h2>
        <dl className="request-meta">
          <div><dt>Category</dt><dd>{ticket.category}</dd></div>
          <div><dt>Priority</dt><dd><PriorityLabel priority={ticket.priority} /></dd></div>
          <div><dt>Updated</dt><dd><time dateTime={ticket.updated_at}>{dateAndTime.format(new Date(ticket.updated_at))}</time></dd></div>
          {user.is_staff && <div><dt>Requested by</dt><dd>{ticket.owner_name}</dd></div>}
          {!user.is_staff && ticket.assigned_name && (
            <div><dt>Assigned to</dt><dd>{ticket.assigned_name}</dd></div>
          )}
        </dl>
        <div className="request-description">{ticket.description}</div>

        {user.is_staff && (
          <fieldset className="staff-controls">
            <legend>Manage request</legend>
            <div className="field-grid">
              <label className="field">
                <span>Status</span>
                <select
                  value={ticket.status}
                  disabled={busy}
                  onChange={(event) => void update({ status: event.target.value as TicketStatus })}
                >
                  {statuses.map((item) => <option key={item} value={item}>{statusLabels[item]}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Priority</span>
                <select
                  value={ticket.priority}
                  disabled={busy}
                  onChange={(event) => void update({ priority: event.target.value as TicketPriority })}
                >
                  {priorities.map((item) => <option key={item} value={item}>{priorityLabels[item]}</option>)}
                </select>
              </label>
              <label className="field assignee-field">
                <span>Assigned to</span>
                <select
                  value={ticket.assigned_to ?? ""}
                  disabled={busy || !Array.isArray(staff)}
                  onChange={(event) => void update({ assigned_to: event.target.value ? Number(event.target.value) : null })}
                >
                  <option value="">Unassigned</option>
                  {currentAssignee && <option value={ticket.assigned_to ?? ""}>{ticket.assigned_name || "Current assignee"}</option>}
                  {staffOptions.map((person) => <option key={person.id} value={person.id}>{person.username}</option>)}
                </select>
              </label>
            </div>
            {staff === "error" && <p className="field-hint">Couldn’t load the staff list. Reopen the request to try again.</p>}
            {updateError && <p className="form-error" role="alert">{updateError}</p>}
            <div className="save-feedback" role="status">
              {pending === "update" ? "Saving…" : saved ? "Changes saved." : ""}
            </div>
          </fieldset>
        )}

        <section className="conversation" aria-labelledby="conversation-title">
          <h3 id="conversation-title">Conversation</h3>
          {ticket.comments.length === 0 ? (
            <p className="muted-text">No replies yet.</p>
          ) : (
            <ol className="comment-list">
              {ticket.comments.map((comment) => (
                <li className="comment" key={comment.id} ref={comment.id === lastReply ? replyRef : undefined}>
                  <span className={"avatar" + (comment.is_staff ? " staff-avatar" : "")} aria-hidden="true">
                    {comment.author_name.slice(0, 1).toUpperCase()}
                  </span>
                  <div className="comment-content">
                    <div className="comment-byline">
                      <strong>{comment.author_name}</strong>
                      {comment.is_staff && <span className="staff-label">IT support</span>}
                    </div>
                    <time dateTime={comment.created_at}>{dateAndTime.format(new Date(comment.created_at))}</time>
                    <p>{comment.message}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>

      <form className="drawer-footer reply-form" onSubmit={sendReply}>
        <label className="field">
          <span className="sr-only">Reply</span>
          <textarea
            placeholder="Write a reply…"
            value={reply}
            onChange={(event) => setReply(event.target.value)}
            rows={2}
            maxLength={2000}
            disabled={busy}
            required
          />
        </label>
        {replyError && <p className="form-error" role="alert">{replyError}</p>}
        <div className="drawer-actions">
          <button type="submit" className="button button-primary" disabled={busy || !reply.trim()}>
            <Icon name="send" size={16} />
            {pending === "reply" ? "Sending…" : "Send reply"}
          </button>
        </div>
      </form>
    </Drawer>
  );
}
