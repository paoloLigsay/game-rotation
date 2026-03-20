import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Game Rotation",
  description: "Pickleball court rotation manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-dvh flex flex-col overflow-hidden">
        {children}
        <footer className="shrink-0 py-2 text-center text-xs text-muted">
          Created by Paolo Ligsay
        </footer>
      </body>
    </html>
  );
}
