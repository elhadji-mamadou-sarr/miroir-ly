"use client";
import { ChoiceQuestion } from "@/components/miroir/ChoiceQuestion";
import { CHOICES, TOTAL_QUESTIONS } from "@/lib/questionnaire";

const def = CHOICES.q4;



export default function Page() {
  return (
    <ChoiceQuestion def={def} prev="/question" next="/question-3" title={<>Quand ta semaine devient lourde, vers qui te tournes-tu <span className="text-primary">en premier</span>&nbsp;?</>} />
  );
}
