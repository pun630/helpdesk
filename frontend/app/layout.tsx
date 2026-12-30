import type { Metadata } from "next";
import { AmbientBackground } from "../components/AmbientBackground";
import "./globals.css";
import localFont from "next/font/local";

const inter = localFont({ src: "../public/fonts/inter-latin.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const notoSansThai = localFont({ src: "../public/fonts/noto-sans-thai.woff2", weight: "100 900", variable: "--font-noto-thai", display: "swap" });

export const metadata: Metadata = {
  title: "Helpdesk · IT support",
  description: "Send an IT support request and follow every update.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSansThai.variable}`}>
      <body>
        <AmbientBackground />
        {children}
      </body>
    </html>
  );
}
