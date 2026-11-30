"use client";
import { BriefcaseBusiness, Compass, Moon, ShieldCheck, Users, Zap } from "lucide-react";
import { setAnswer, useAnswers } from "@/lib/answers-store";
import { THEMES } from "@/lib/questionnaire";
import { cn } from "@/lib/utils";
import { CtaLink, RoundBack, Screen } from "@/components/miroir/ui";



const ICONS = [Zap, Users, ShieldCheck, Moon, BriefcaseBusiness, Compass];
const themes = THEMES.map((t, i) => ({ ...t, Icon: ICONS[i] ?? Compass }));

function Theme() {
  const picked = useAnswers().theme;
  const setPicked = (id: string) => setAnswer("theme", id);
  return (
    <Screen blobs="none">
      <div className="flex h-11 items-center gap-4">
        <RoundBack to="/profil" />
        <div className="h-1 flex-1 overflow-hidden rounded bg-border">
          <div className="animate-grow h-full rounded bg-primary" style={{ width: `${(2 / 7) * 100}%` }} />
        </div>
        <span className="text-[13px] font-medium text-muted-foreground">Thème</span>
      </div>
      <h1 className="mt-[26px] text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">
        Qu'est-ce qui t'occupe l'esprit <span className="text-primary">en ce moment</span> ?
      </h1>
      <p className="mt-2.5 text-sm leading-normal text-muted-foreground">
        Choisis un thème. Tu pourras explorer les autres plus tard.
      </p>
      <div role="radiogroup" aria-label="Thèmes" className="mt-5 flex flex-col gap-2">
        {themes.map(({ id, label, meta, Icon }, i) => {
          const on = picked === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setPicked(id)}
              style={{ animationDelay: `${120 + i * 60}ms` }}
              className={cn(
                "animate-rise flex h-[68px] items-center gap-3.5 rounded-[20px] pr-4 pl-3 text-left transition-[background-color,color,box-shadow,transform] duration-200 hover:translate-x-1 active:scale-[.98]",
                on ? "bg-primary text-primary-foreground shadow-select" : "bg-option text-foreground hover:bg-tint",
              )}
            >
              <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", on ? "bg-primary-foreground/15 text-primary-foreground" : "bg-card text-primary")}>
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-semibold">{label}</span>
                <span className={cn("text-xs", on ? "text-primary-foreground/70" : "text-muted-foreground")}>{meta}</span>
              </span>
              <span className={cn("size-5 shrink-0 rounded-full", on ? "border-[6px] border-primary-foreground bg-primary" : "border-[1.5px] border-dot-border bg-card")} />
            </button>
          );
        })}
      </div>
      <div className="min-h-6 flex-1" />
      <CtaLink to="/question">Commencer le questionnaire</CtaLink>
    </Screen>
  );
}

export default Theme;
