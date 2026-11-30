"use client";
import { Link } from "@/components/link";
import { ChevronLeft } from "lucide-react";
import { setAnswer, useAnswers } from "@/lib/answers-store";
import { SCALE_LABELS, TOTAL_QUESTIONS } from "@/lib/questionnaire";
import { cn } from "@/lib/utils";
import { CtaLink, QuestionHeader, Screen } from "@/components/miroir/ui";



const labels = SCALE_LABELS;
const sizes = [52, 48, 44, 48, 52];

function Echelle() {
  const v = useAnswers().scale;
  const setV = (n: number | null) => setAnswer("scale", n);
  return (
    <Screen blobs="none">
      <QuestionHeader step={TOTAL_QUESTIONS} total={TOTAL_QUESTIONS} />
      <p className="mt-8 text-[13px] font-medium text-muted-foreground">Question {TOTAL_QUESTIONS} · Dernière question · À quel point es-tu d'accord ?</p>
      <h1 className="mt-2.5 text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">
        « Ces derniers jours, j'ai eu du mal à <span className="text-primary">décrocher</span> de mes pensées le soir. »
      </h1>
      <div className="mt-12 rounded-3xl bg-page-alt px-[18px] pt-7 pb-[22px]">
        <div role="radiogroup" aria-label="Niveau d'accord" className="flex items-center justify-between">
          {labels.map((l, i) => {
            const on = v === i + 1;
            return (
              <button
                key={l}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={l}
                onClick={() => setV(i + 1)}
                style={{ width: sizes[i], height: sizes[i] }}
                className={cn(
                  "flex items-center justify-center rounded-full border-[1.5px] text-[15px] font-semibold transition-all duration-200 hover:scale-110 active:scale-95",
                  on && "animate-pop shadow-select",
                  on ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card text-foreground hover:border-primary",
                )}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <div className="mt-3.5 flex justify-between text-xs text-muted-foreground">
          <span>Pas du tout</span>
          <span>Tout à fait</span>
        </div>
        <div className="mt-[22px] h-px bg-border" />
        <p className="mt-4 text-center text-xl leading-[1.4] font-semibold tracking-[-0.025em]">
          {v ? labels[v - 1] : "Touche un point"}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setV(null)}
        className="mx-auto mt-4 p-3 text-sm font-medium text-muted-foreground underline underline-offset-[3px]"
      >
        Je préfère ne pas répondre
      </button>
      <div className="min-h-6 flex-1" />
      <div className="flex items-center gap-3">
        <Link to="/question-4" className="flex h-14 items-center gap-2 rounded-full border border-border px-5 text-[15px] font-medium text-primary">
          <ChevronLeft className="size-[18px]" strokeWidth={1.75} />
          Précédent
        </Link>
        <CtaLink to="/analyse" className="flex-1">Voir mon analyse</CtaLink>
      </div>
    </Screen>
  );
}

export default Echelle;
