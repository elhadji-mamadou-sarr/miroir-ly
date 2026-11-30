import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Ton profil — Miroir", "Quelques repères pour adapter ta lecture.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
