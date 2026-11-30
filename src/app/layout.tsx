import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { meta } from "@/lib/meta";
import "./globals.css";

export const metadata: Metadata = meta(
  "Miroir — Un espace pour te comprendre",
  "Sept questions, trois minutes, et une lecture honnête de ce que tu traverses en ce moment.",
);

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,wght@1,400&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
