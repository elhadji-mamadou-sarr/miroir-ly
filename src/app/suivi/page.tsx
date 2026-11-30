"use client";
import { Link } from "@/components/link";
import { ArrowDown, ArrowRight, ArrowUp, ChevronDown, HeartPulse } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAnswers } from "@/lib/answers-store";
import { setFollowUp, useFollowUps } from "@/lib/suivi-store";
import { countAnswered, RESULT_LEVELS, type ResultLevel } from "@/lib/questionnaire";
import { DEMO_ANSWERS, FOLLOWUPS, LEVEL_ORDER, MOCK_HISTORY, renewedTrends } from "@/lib/suivi";
import { BottomNav, RoundBack } from "@/components/miroir/ui";



const LEVEL_STYLE = { exploration: "bg-warn-bg text-warn", nuance: "bg-slate-bg text-slate", appui: "bg-tint text-primary" } as const;
const BAR = { exploration: "bg-warn", nuance: "bg-slate", appui: "bg-primary" } as const;
const height = (l: ResultLevel) => `${(LEVEL_ORDER.indexOf(l) + 1) * 33}%`;

function Suivi() {
  const answers = useAnswers();
  const followUps = useFollowUps();
  const demo = countAnswered(answers) === 0;
  const trends = renewedTrends(demo ? DEMO_ANSWERS : answers, followUps);
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-page-alt">
      <div className="mx-auto flex min-h-screen w-full max-w-[390px] flex-col bg-page-alt">
        <div className="px-6 pt-5">
          <div className="flex h-11 items-center justify-between">
            <RoundBack to="/evolution" />
            <span className="w-11" />
          </div>
          <h1 className="mt-5 text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">Mon <span className="text-primary">suivi</span></h1>
          <p className="mt-2 text-sm leading-normal text-muted-foreground">
            Renouvelle une tendance avec deux questions complémentaires, sans refaire tout le questionnaire.
          </p>
          {demo && (
            <p className="mt-3 rounded-2xl bg-warn-bg p-3 text-xs leading-normal text-warn">
              Données d'exemple : réponses et historique fictifs pour illustrer le suivi.
            </p>
          )}
        </div>

        <ul className="mt-5 flex flex-col gap-3 px-4">
          {trends.map((t) => {
            const history = [...MOCK_HISTORY[t.key], { week: "Auj.", level: t.level }];
            const diff = LEVEL_ORDER.indexOf(t.level) - LEVEL_ORDER.indexOf(t.baseLevel);
            const Trend = diff > 0 ? ArrowUp : diff < 0 ? ArrowDown : ArrowRight;
            const isOpen = open === t.key;
            return (
              <li key={t.key} className="rounded-[22px] bg-card p-[18px] shadow-card">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                  <h2 className="min-w-0 truncate text-base font-semibold">{t.title}</h2>
                  <span className={cn("flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold", LEVEL_STYLE[t.level])}>
                    <Trend className="size-3" strokeWidth={2.5} />
                    {RESULT_LEVELS[t.level].label}
                  </span>
                </div>
                <div className="mt-4 flex h-16 items-end gap-2" aria-label="Historique sur 5 semaines">
                  {history.map((h, i) => (
                    <div key={h.week} className="flex flex-1 flex-col items-center gap-1">
                      <div className="flex h-12 w-full items-end">
                        <div className={cn("w-full rounded-md transition-[height] duration-500", BAR[h.level], i < history.length - 1 && "opacity-40")} style={{ height: height(h.level) }} />
                      </div>
                      <span className="text-[10px] text-subtle">{h.week}</span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : t.key)}
                  className="mt-3 flex w-full items-center justify-between rounded-2xl bg-option px-4 py-3 text-sm font-medium text-primary"
                >
                  {t.answeredFollowUps ? `Renouvelée · ${t.answeredFollowUps}/2 réponses` : "Renouveler cette tendance"}
                  <ChevronDown className={cn("size-4 transition-transform", isOpen && "rotate-180")} />
                </button>
                {isOpen && (
                  <div className="mt-3 flex flex-col gap-4 animate-in fade-in slide-in-from-top-1">
                    {FOLLOWUPS[t.key].map((q) => (
                      <fieldset key={q.id}>
                        <legend className="text-sm font-medium leading-normal">{q.prompt}</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {q.options.map((o, idx) => {
                            const on = followUps[q.id] === idx;
                            return (
                              <button
                                key={o.label}
                                type="button"
                                aria-pressed={on}
                                onClick={() => setFollowUp(q.id, idx)}
                                className={cn("rounded-full border-[1.5px] px-3.5 py-2 text-xs font-medium transition-colors", on ? "border-select bg-tint text-primary" : "border-option-border bg-card hover:bg-option")}
                              >
                                {o.label}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <Link to="/pistes" className="mx-4 mt-4 flex h-[58px] items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-select transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary-hover">
          <HeartPulse className="size-4" strokeWidth={2} />
          Voir mon parcours santé
        </Link>
        <div className="min-h-8 flex-1" />
        <BottomNav current="profil" />
      </div>
    </div>
  );
}

export default Suivi;
