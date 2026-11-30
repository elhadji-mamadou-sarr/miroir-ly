import type { Metadata } from "next";
import { meta } from "@/lib/meta";
import { CHOICES, TOTAL_QUESTIONS } from "@/lib/questionnaire";
const def = CHOICES.q3;

export const metadata: Metadata = meta(`Question ${def.number}/${TOTAL_QUESTIONS} — Miroir`, def.prompt);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
