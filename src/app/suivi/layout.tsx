import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Mon suivi — Miroir", "Renouvelle chaque tendance avec quelques questions complémentaires.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
