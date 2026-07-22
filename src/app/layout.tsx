import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoLunch — Corporate Bulk Ordering Platform",
  description:
    "Enterprise-grade lunch ordering and consolidated delivery for modern workplaces.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950">{children}</body>
    </html>
  );
}
