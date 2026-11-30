"use client";
import { Link } from "@/components/link";
import { Check, HeartPulse, LifeBuoy, RefreshCw } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAnswers } from "@/lib/answers-store";
import { useFollowUps } from "@/lib/suivi-store";
import { countAnswered, RESULT_LEVELS } from "@/lib/questionnaire";
import { DEMO_ANSWERS, renewedTrends } from "@/lib/suivi";
import { buildParcours } from "@/lib/parcours";
import { RoundBack, Screen } from "@/components/miroir/ui";



const LEVEL_STYLE = { exploration: "bg-warn-bg text-warn", nuance: "bg-slate-bg text-slate", appui: "bg-tint text-primary" } as const;

function Parcours() {
  const answers = useAnswers();
  const followUps = useFollowUps();
  const demo = countAnswered(answers) === 0;
  const steps = buildParcours(renewedTrends(demo ? DEMO_ANSWERS : answers, followUps));
  const [done, setDone] = useState<Record<string, boolean>>({});
  const total = steps.reduce((n, s) => n + s.conseils.length, 0);
  const doneCount = Object.values(done).filter(Boolean).length;

  return (
    <Screen blobs="left">
      <div className="flex h-11 items-center justify-between">
        <RoundBack to="/resultats" />
        <span className="flex h-8 items-center gap-1.5 rounded-full border border-ring-soft bg-card/60 px-3.5 text-xs font-medium text-primary">
          <HeartPulse className="size-3.5" strokeWidth={1.75} />
          Parcours santé
        </span>
        <span className="w-11" />
      </div>
      <h1 className="mt-7 text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">
        Ton <span className="text-primary">parcours</span> de la semaine
      </h1>
      <p className="mt-2.5 text-sm leading-normal text-muted-foreground">
        Chaque étape part d'une de tes tendances. On commence par ce qui mérite le plus d'attention.
      </p>
      {demo && (
        <p className="mt-3 rounded-2xl bg-warn-bg p-3 text-xs leading-normal text-warn">
          Exemple de parcours avec des réponses fictives. Fais le questionnaire pour obtenir le tien.
        </p>
      )}

      <div className="mt-5">
        <div className="flex justify-between text-xs font-medium text-muted-foreground">
          <span>Progression</span>
          <span>{doneCount}/{total} conseils</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-option">
          <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${total ? (doneCount / total) * 100 : 0}%` }} />
        </div>
      </div>

      <ol className="mt-6 flex flex-col gap-4">
        {steps.map(({ trend, conseils }, i) => (
          <li key={trend.key} className="animate-in fade-in slide-in-from-bottom-2 rounded-[22px] bg-card p-[18px] shadow-card" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
              <h2 className="min-w-0 truncate text-base font-semibold">Étape {i + 1} · {trend.title}</h2>
              <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold", LEVEL_STYLE[trend.level])}>
                {RESULT_LEVELS[trend.level].label}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{trend.answer}</p>
            <ul className="mt-3 flex flex-col gap-2">
              {conseils.map((c) => {
                const id = `${trend.key}:${c.title}`;
                const on = !!done[id];
                return (
                  <li key={id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setDone({ ...done, [id]: !on })}
                      className={cn("flex w-full items-start gap-3 rounded-2xl p-3 text-left transition-colors", on ? "bg-tint" : "bg-option hover:bg-tint")}
                    >
                      <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2", on ? "border-primary bg-primary text-primary-foreground" : "border-dot-border")}>
                        {on && <Check className="size-3" strokeWidth={3} />}
                      </span>
                      <span className="min-w-0">
                        <span className={cn("block text-sm font-semibold", on && "line-through opacity-70")}>{c.title}</span>
                        <span className="mt-0.5 block text-xs leading-normal text-muted-foreground">{c.detail}</span>
                        <span className="mt-1 block text-[11px] font-medium text-primary">{c.duration}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>

      <Link to="/suivi" className="mt-6 flex h-[58px] items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-select transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary-hover">
        <RefreshCw className="size-4" strokeWidth={2} />
        Mettre à jour mes tendances
      </Link>

      <p className="mt-5 flex gap-2 rounded-2xl bg-option p-3.5 text-xs leading-normal text-muted-foreground">
        <LifeBuoy className="size-4 shrink-0 text-primary" strokeWidth={1.75} />
        <span>
          Ces conseils ne remplacent pas un professionnel de santé. En cas de détresse, appelle le <strong>3114</strong> (24h/24) ou le <strong>112</strong> en urgence.
        </span>
      </p>
    </Screen>
  );
}

export default Parcours;
