"use client";
import { ChoiceQuestion } from "@/components/miroir/ChoiceQuestion";
import { CHOICES, TOTAL_QUESTIONS } from "@/lib/questionnaire";

const def = CHOICES.q5;



export default function Page() {
  return (
    <ChoiceQuestion def={def} prev="/question-2" next="/question-4" title={<>Quand tu sens la pression monter, que fait ton <span className="text-primary">corps</span> en premier&nbsp;?</>} />
  );
}
