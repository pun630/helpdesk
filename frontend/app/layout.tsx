import type { Metadata } from "next";
import { AmbientBackground } from "../components/AmbientBackground";
import "./globals.css";

export const metadata: Metadata = {
  title: "Helpdesk · IT support",
  description: "Send an IT support request and follow every update.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AmbientBackground />
        {children}
      </body>
    </html>
  );
}
