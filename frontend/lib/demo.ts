import type { Ticket, TicketComment, TicketPriority, TicketStatus } from "./tickets";
import type { User } from "./useAuth";

const DATA_KEY = "helpdesk-demo-data-v1";
const requester: User = { id: 1, username: "Mali S.", email: "mali@example.test", is_staff: false };
const staffUser: User = { id: 2, username: "Narin IT", email: "narin@example.test", is_staff: true };
const otherUser: User = { id: 3, username: "Krit P.", email: "krit@example.test", is_staff: false };

type DemoData = { tickets: Ticket[] };

function dateHoursAgo(hours: number) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

function seedData(): DemoData {
  return {
    tickets: [
      {
        id: 104,
        title: "ขอสิทธิ์เข้าใช้ Figma สำหรับงานออกแบบ",
        description: "ต้องใช้ไฟล์ทีม Riverside เพื่อส่งงานรอบตรวจวันพรุ่งนี้ค่ะ",
        owner_name: requester.username,
        category: "Access & accounts",
        priority: "high",
        status: "new",
        assigned_to: null,
        assigned_name: null,
        updated_at: dateHoursAgo(1),
        comments: [{ id: 401, author_name: requester.username, is_staff: false, message: "แนบชื่อ workspace ไว้ในคำขอแล้วค่ะ", created_at: dateHoursAgo(1) }],
      },
      {
        id: 103,
        title: "ตั้งค่าเครื่องพิมพ์สำหรับทีมบัญชี",
        description: "พิมพ์เอกสารจากเครื่องใหม่ไม่ได้ แต่เครื่องอื่นในทีมใช้งานได้ปกติ",
        owner_name: requester.username,
        category: "Hardware",
        priority: "normal",
        status: "in_progress",
        assigned_to: staffUser.id,
        assigned_name: staffUser.username,
        updated_at: dateHoursAgo(8),
        comments: [{ id: 402, author_name: staffUser.username, is_staff: true, message: "กำลังตรวจไดรเวอร์และคิวพิมพ์ให้นะครับ", created_at: dateHoursAgo(8) }],
      },
      {
        id: 102,
        title: "Meeting room display loses connection",
        description: "The screen in River Room 2 disconnects from the laptop after a few minutes.",
        owner_name: otherUser.username,
        category: "Hardware",
        priority: "normal",
        status: "open",
        assigned_to: staffUser.id,
        assigned_name: staffUser.username,
        updated_at: dateHoursAgo(27),
        comments: [{ id: 403, author_name: otherUser.username, is_staff: false, message: "It happens with both HDMI ports.", created_at: dateHoursAgo(27) }],
      },
      {
        id: 101,
        title: "VPN เข้าเครือข่ายบริษัทไม่ได้",
        description: "หลังเปลี่ยนรหัสผ่าน ระบบ VPN แจ้งว่า authentication ไม่สำเร็จ",
        owner_name: otherUser.username,
        category: "Network",
        priority: "urgent",
        status: "resolved",
        assigned_to: staffUser.id,
        assigned_name: staffUser.username,
        updated_at: dateHoursAgo(49),
        comments: [
          { id: 404, author_name: staffUser.username, is_staff: true, message: "ซิงก์รหัสผ่านใหม่แล้ว ลองเชื่อมต่ออีกครั้งได้เลยครับ", created_at: dateHoursAgo(49) },
          { id: 405, author_name: otherUser.username, is_staff: false, message: "เข้าได้แล้ว ขอบคุณครับ", created_at: dateHoursAgo(48) },
        ],
      },
    ],
  };
}

function readData(): DemoData {
  if (typeof window === "undefined") throw new Error("The browser demo is only available in a browser.");
  const saved = localStorage.getItem(DATA_KEY);
  if (!saved) {
    const initial = seedData();
    localStorage.setItem(DATA_KEY, JSON.stringify(initial));
    return initial;
  }
  try {
    return JSON.parse(saved) as DemoData;
  } catch {
    const initial = seedData();
    localStorage.setItem(DATA_KEY, JSON.stringify(initial));
    return initial;
  }
}

function writeData(data: DemoData) {
  localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

function currentUser(token?: string): User {
  if (token === "demo-requester-token") return requester;
  if (token === "demo-staff-token") return staffUser;
  throw new Error("Choose a demo role to continue.");
}

function bodyAsRecord(body: BodyInit | null | undefined): Record<string, unknown> {
  if (typeof body !== "string") return {};
  try {
    return JSON.parse(body) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function resetDemoData() {
  if (typeof window !== "undefined") localStorage.removeItem(DATA_KEY);
}

export async function demoApi<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const body = bodyAsRecord(options.body);

  if (path === "/auth/login/" && method === "POST") {
    const username = String(body.username || "").toLowerCase();
    const chosen = username.includes("staff") ? staffUser : requester;
    return { token: chosen.is_staff ? "demo-staff-token" : "demo-requester-token" } as T;
  }

  if (path === "/auth/me/") return clone(currentUser(token)) as T;
  if (path === "/auth/staff/") return [staffUser] as T;

  const user = currentUser(token);
  const data = readData();
  const ticketMatch = path.match(/^\/tickets\/(\d+)\/?$/);
  const commentsMatch = path.match(/^\/tickets\/(\d+)\/comments\/?$/);

  if (path === "/tickets/" && method === "GET") {
    const tickets = user.is_staff ? data.tickets : data.tickets.filter((ticket) => ticket.owner_name === user.username);
    return clone(tickets) as T;
  }

  if (path === "/tickets/" && method === "POST") {
    const ticket: Ticket = {
      id: Math.max(0, ...data.tickets.map((item) => item.id)) + 1,
      title: String(body.title || ""),
      description: String(body.description || ""),
      owner_name: user.username,
      category: String(body.category || "Other"),
      priority: (body.priority as TicketPriority) || "normal",
      status: "new",
      assigned_to: null,
      assigned_name: null,
      updated_at: new Date().toISOString(),
      comments: [],
    };
    data.tickets.unshift(ticket);
    writeData(data);
    return clone(ticket) as T;
  }

  if (ticketMatch) {
    const ticket = data.tickets.find((item) => item.id === Number(ticketMatch[1]));
    if (!ticket || (!user.is_staff && ticket.owner_name !== user.username)) throw new Error("Request not found.");
    if (method === "PATCH" && user.is_staff) {
      if (body.status) ticket.status = body.status as TicketStatus;
      if (body.priority) ticket.priority = body.priority as TicketPriority;
      if (body.assigned_to !== undefined) {
        ticket.assigned_to = body.assigned_to === null ? null : Number(body.assigned_to);
        ticket.assigned_name = ticket.assigned_to === staffUser.id ? staffUser.username : null;
      }
      ticket.updated_at = new Date().toISOString();
      writeData(data);
    }
    return clone(ticket) as T;
  }

  if (commentsMatch && method === "POST") {
    const ticket = data.tickets.find((item) => item.id === Number(commentsMatch[1]));
    if (!ticket || (!user.is_staff && ticket.owner_name !== user.username)) throw new Error("Request not found.");
    const comment: TicketComment = {
      id: Math.max(0, ...data.tickets.flatMap((item) => item.comments.map((entry) => entry.id))) + 1,
      author_name: user.username,
      is_staff: user.is_staff,
      message: String(body.message || ""),
      created_at: new Date().toISOString(),
    };
    ticket.comments.push(comment);
    ticket.updated_at = comment.created_at;
    writeData(data);
    return clone(comment) as T;
  }

  throw new Error(`Demo route is not implemented: ${method} ${path}`);
}
