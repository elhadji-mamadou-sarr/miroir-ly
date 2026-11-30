import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Choix du thème — Miroir", "Qu'est-ce qui t'occupe l'esprit en ce moment ?");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
