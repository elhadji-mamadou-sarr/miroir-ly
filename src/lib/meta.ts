import type { Metadata } from "next";

export function meta(title: string, description: string): Metadata {
  return {
    title,
    description,
    icons: { icon: "/logo.png", apple: "/logo.png" },
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}
