import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Analyse en cours — Miroir", "Analyse des schémas en cours. Prends un instant pour respirer.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
