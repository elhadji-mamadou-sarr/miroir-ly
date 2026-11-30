import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Recevoir ma restitution — Miroir", "Reçois ta restitution par e-mail pour suivre ton évolution.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
