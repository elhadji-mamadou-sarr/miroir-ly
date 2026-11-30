"use client";
import { ChoiceQuestion } from "@/components/miroir/ChoiceQuestion";
import { CHOICES, TOTAL_QUESTIONS } from "@/lib/questionnaire";

const def = CHOICES.q6;



export default function Page() {
  return (
    <ChoiceQuestion def={def} prev="/question-3" next="/echelle" title={<>Après une journée difficile, qu'est-ce qui t'aide le plus à <span className="text-primary">recharger</span>&nbsp;?</>} />
  );
}
