export const statuses = ["new", "open", "in_progress", "resolved", "closed"] as const;
export const priorities = ["low", "normal", "high", "urgent"] as const;
export const categories = ["Access & accounts", "Hardware", "Software", "Network", "Other"];

export type TicketStatus = (typeof statuses)[number];
export type TicketPriority = (typeof priorities)[number];

export const statusLabels: Record<TicketStatus, string> = {
  new: "New",
  open: "Open",
  in_progress: "In progress",
  resolved: "Resolved",
  closed: "Closed",
};

export const priorityLabels: Record<TicketPriority, string> = {
  low: "Low",
  normal: "Normal",
  high: "High",
  urgent: "Urgent",
};

export type TicketComment = {
  id: number;
  author_name: string;
  is_staff: boolean;
  message: string;
  created_at: string;
};

export type Ticket = {
  id: number;
  title: string;
  description: string;
  owner_name: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  assigned_to: number | null;
  assigned_name: string | null;
  updated_at: string;
  comments: TicketComment[];
};

export function ticketReference(id: number) {
  return "HD-" + String(id).padStart(4, "0");
}
