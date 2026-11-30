"use client";
import { ChoiceQuestion } from "@/components/miroir/ChoiceQuestion";
import { CHOICES, TOTAL_QUESTIONS } from "@/lib/questionnaire";

const def = CHOICES.q3;



export default function Page() {
  return (
    <ChoiceQuestion def={def} prev="/theme" next="/question-2" title={<>Un imprévu chamboule ta journée. Quelle est ta <span className="text-primary">première</span> réaction&nbsp;?</>} />
  );
}
