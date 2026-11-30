import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Comment ça marche — Miroir", "Trois temps, aucune mauvaise réponse.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
