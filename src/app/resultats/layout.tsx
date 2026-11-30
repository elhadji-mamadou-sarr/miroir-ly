import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Ta restitution — Miroir", "L'Observateur : celui qui regarde à l'intérieur s'éveille.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
