import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MakerMetrics - Indie Hacker Analytics",
  description: "Unified business and development analytics for indie hackers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}