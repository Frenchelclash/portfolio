import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/content";
import SmoothScroll from "@/components/SmoothScroll";
import CaseTooltip from "@/components/CaseTooltip";

export const metadata: Metadata = {
  title: `${site.name}, ${site.role}`,
  description:
    `${site.name} — ${site.role}. Портфолио и интерактивные веб-проекты.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="min-h-full">
        <SmoothScroll />
        <CaseTooltip />
        {children}
      </body>
    </html>
  );
}
