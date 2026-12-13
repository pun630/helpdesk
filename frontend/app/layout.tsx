import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "HelpDesk | Support operations", description: "A full-stack IT support ticket workflow demo" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
