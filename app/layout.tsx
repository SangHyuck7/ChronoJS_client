import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/header";

export const metadata: Metadata = {
  title: "ChronoJS",
  description:
    "Explore the history of JavaScript through an interactive timeline and hands-on code examples.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
