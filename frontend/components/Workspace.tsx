"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { statusLabels, statuses, ticketReference, type Ticket, type TicketStatus } from "../lib/tickets";
import type { Session } from "../lib/useAuth";
import { Brand, Icon } from "./Icons";
import { NewRequest, PriorityLabel, RequestDetails, StatusBadge } from "./TicketDialogs";

const quickViews = [
  { value: "all", label: "All requests", icon: "inbox" },
  { value: "active", label: "Active", icon: "clock" },
  { value: "completed", label: "Completed", icon: "check" },
] as const;

type Filter = (typeof quickViews)[number]["value"] | TicketStatus | "unassigned";
type LoadState = { status: "loading" | "ready" } | { status: "error"; message: string };
type ActiveDialog = { kind: "create" } | { kind: "details"; id: number; submitted?: boolean };

const shortDate = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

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

export function Workspace({ session, signOut }: { session: Session; signOut: () => void }) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [load, setLoad] = useState<LoadState>({ status: "loading" });
  const [revision, setRevision] = useState(0);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [activeDialog, setActiveDialog] = useState<ActiveDialog | null>(null);

  const { user, token } = session;
  const isStaff = user.is_staff;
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
  const totalLabel = `${tickets.length} ${tickets.length === 1 ? "request" : "requests"}`;
  const countLabel = visible.length === tickets.length ? totalLabel : `${visible.length} of ${totalLabel}`;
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
      <a className="skip-link" href="#requests">Skip to requests</a>
      <header className="workspace-header">
        <div className="header-inner">
          <Brand />
          <div className="account">
            <span className="avatar account-avatar" aria-hidden="true">{user.username.slice(0, 1).toUpperCase()}</span>
            <div className="account-info">
              <strong title={user.username}>{user.username}</strong>
              {isStaff && <small>Support staff</small>}
            </div>
            <button type="button" className="icon-button sign-out" onClick={signOut} aria-label="Sign out" title="Sign out">
              <Icon name="signOut" size={19} />
            </button>
          </div>
        </div>
      </header>

      <main className="workspace">
        <section className="workspace-overview" aria-labelledby="workspace-title">
          <div className="workspace-heading">
            <div>
              <h1 id="workspace-title">{isStaff ? "Ticket queue" : "My requests"}</h1>
              <p>{isStaff ? "Review and respond to requests from your team." : "Follow updates from IT support."}</p>
            </div>
            <button
              type="button"
              className="button button-primary new-request-button"
              aria-haspopup="dialog"
              onClick={() => setActiveDialog({ kind: "create" })}
            >
              <Icon name="plus" size={19} />
              New request
            </button>
          </div>
          <div className="quick-views" role="group" aria-label="Request overview">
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
                <span className="quick-view-icon"><Icon name={view.icon} size={21} /></span>
                <span className="quick-view-stat">
                  <span className="quick-view-label">{view.label}</span>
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
              <span className="sr-only">Search requests</span>
              <input
                type="search"
                placeholder="Search requests…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label className="status-filter">
              <span className="sr-only">Filter requests</span>
              <select value={filter} onChange={(event) => setFilter(event.target.value as Filter)}>
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <optgroup label="Individual statuses">
                  {statuses.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}
                </optgroup>
                {isStaff && <option value="unassigned">Unassigned</option>}
              </select>
              <Icon name="chevron" size={16} />
            </label>
          </div>

          {load.status === "loading" && (
            <div className="board-state" role="status">
              <span className="loading-ring" aria-hidden="true" />
              <p>Loading requests…</p>
            </div>
          )}
          {load.status === "error" && (
            <div className="board-state">
              <span className="empty-mark"><Icon name="alert" size={25} /></span>
              <h2>Couldn’t load requests</h2>
              <p role="alert">{load.message}</p>
              <button className="button button-outline" type="button" onClick={refresh}>Try again</button>
            </div>
          )}
          {load.status === "ready" && visible.length === 0 && (
            <div className="board-state">
              <span className="empty-mark"><Icon name={hasFilters ? "search" : "inbox"} size={26} /></span>
              <h2>{hasFilters ? "No matching requests" : "No requests yet"}</h2>
              <p>
                {hasFilters ? "Try a different search or status." : isStaff
                  ? "New requests from your team will appear here."
                  : "Tell IT what happened and which device or app is affected."}
              </p>
              {hasFilters && (
                <button type="button" className="button button-outline" onClick={clearFilters}>Clear filters</button>
              )}
              {!hasFilters && !isStaff && (
                <button
                  type="button"
                  className="button button-outline"
                  aria-haspopup="dialog"
                  onClick={() => setActiveDialog({ kind: "create" })}
                >
                  Send a request
                </button>
              )}
            </div>
          )}
          {load.status === "ready" && visible.length > 0 && (
            <table className="request-table" aria-label={isStaff ? "Ticket queue" : "My requests"}>
              <thead>
                <tr>
                  <th scope="col">Request</th>
                  <th scope="col" className="column-status">Status</th>
                  <th scope="col" className="column-category">Category</th>
                  <th scope="col" className="column-priority">Priority</th>
                  <th scope="col" className="column-date">Updated</th>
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
                        <strong>{ticket.title}</strong>
                        <span className="row-meta">
                          <span className="ticket-reference">{ticketReference(ticket.id)}</span>
                          {isStaff && <span className="ticket-owner">{ticket.owner_name}</span>}
                        </span>
                      </button>
                    </td>
                    <td className="column-status"><StatusBadge status={ticket.status} /></td>
                    <td className="column-category">{ticket.category}</td>
                    <td className="column-priority"><PriorityLabel priority={ticket.priority} /></td>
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
        <NewRequest token={token} onSubmit={submitted} onClose={() => setActiveDialog(null)} />
      )}
      {activeDialog?.kind === "details" && current && (
        <RequestDetails
          key={current.id}
          ticket={current}
          session={session}
          submitted={activeDialog.submitted}
          onChange={replaceTicket}
          onClose={() => setActiveDialog(null)}
        />
      )}
    </>
  );
}
