"use client";
import { Link } from "@/components/link";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { setAnswer, useAnswers } from "@/lib/answers-store";
import { TOTAL_QUESTIONS, type ChoiceDef } from "@/lib/questionnaire";
import { cn } from "@/lib/utils";
import { CtaLink, DisabledCta, QuestionHeader, Screen, type AppPath } from "./ui";

export function ChoiceQuestion({
  def,
  title,
  prev,
  next,
}: {
  def: ChoiceDef;
  title: ReactNode;
  prev: AppPath;
  next: AppPath;
}) {
  const answers = useAnswers();
  const picked = answers[def.id];
  const setPicked = (k: string) => setAnswer(def.id, k);
  const number = def.number;
  const options = def.options;
  return (
    <Screen blobs="none">
      <QuestionHeader step={number} total={TOTAL_QUESTIONS} />
      <p className="mt-8 text-[13px] font-medium text-muted-foreground">Question {number}</p>
      <h1 className="mt-2 text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">{title}</h1>
      <div role="radiogroup" aria-label="Réponses" className="mt-6 flex flex-col gap-2.5">
        {options.map((o, i) => {
          const on = picked === o.key;
          return (
            <button
              key={o.key}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setPicked(o.key)}
              style={{ animationDelay: `${150 + i * 70}ms` }}
              className={cn(
                "animate-rise flex min-h-[68px] items-center gap-3.5 rounded-[20px] p-4 text-left transition-[background-color,color,box-shadow,transform] duration-200 hover:translate-x-1 active:scale-[.98]",
                on
                  ? "bg-primary text-primary-foreground shadow-select"
                  : "bg-option text-foreground hover:bg-tint",
              )}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full bg-card text-[13px] font-semibold transition-transform duration-300",
                  on && "animate-pop scale-110",
                  on ? "text-primary" : "text-foreground",
                )}
              >
                {o.key}
              </span>
              <span className="text-[15px] leading-[1.4] font-medium">{o.label}</span>
            </button>
          );
        })}
      </div>
      <div className="flex-1" />
      <div className="mt-6 flex items-center gap-3">
        <Link
          to={prev}
          className="flex h-14 items-center gap-2 rounded-full border border-border px-5 text-[15px] font-medium text-primary"
        >
          <ChevronLeft className="size-[18px]" strokeWidth={1.75} />
          Précédent
        </Link>
        {picked ? (
          <CtaLink to={next} className="flex-1">
            Suivant
          </CtaLink>
        ) : (
          <DisabledCta className="flex-1">Suivant</DisabledCta>
        )}
      </div>
      <p className="mt-3 text-center text-xs text-subtle">Progression enregistrée automatiquement</p>
    </Screen>
  );
}
