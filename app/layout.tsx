import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CLI Portfolio by Puspak",
  description: "An interactive CLI-themed portfolio. Type commands to explore my work, skills, and background — just like a real terminal.",
  keywords: ["portfolio", "developer", "CLI", "terminal", "fullstack", "puspak", "puspak29"],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "CLI Portfolio by Puspak",
    description: "Interactive terminal-based portfolio experience",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
