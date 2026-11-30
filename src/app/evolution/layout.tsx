import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Mes réponses — Miroir", "Retrouve les réponses enregistrées dans cet onglet, sans historique ni score fictif.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
