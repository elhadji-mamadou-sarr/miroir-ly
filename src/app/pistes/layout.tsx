import type { Metadata } from "next";
import { meta } from "@/lib/meta";

export const metadata: Metadata = meta("Mon parcours santé — Miroir", "Des conseils concrets construits à partir de tes tendances.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
