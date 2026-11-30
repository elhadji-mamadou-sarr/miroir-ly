import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Dernière question — Miroir", "À quel point es-tu d'accord ?");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
