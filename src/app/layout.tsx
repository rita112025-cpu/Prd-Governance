import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Compass — PRD 治理工作台",
  description: "讓需求、決策與驗收證據保持可追溯。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
