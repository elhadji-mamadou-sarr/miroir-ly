"use client";
import { Link } from "@/components/link";
import { ChevronRight, LockKeyhole, MessageCircle } from "lucide-react";
import { useAnswers } from "@/lib/answers-store";
import { computeInsights, countAnswered, RESULT_LEVELS, TOTAL_QUESTIONS } from "@/lib/questionnaire";
import { BottomNav } from "@/components/miroir/ui";



function Evolution() {
  const answers = useAnswers();
  const insights = computeInsights(answers);
  const answered = countAnswered(answers);

  return (
    <div className="min-h-screen bg-page-alt">
      <div className="mx-auto flex min-h-screen w-full max-w-[390px] flex-col bg-page-alt pb-0 text-foreground">
        <div className="flex h-[72px] items-center px-5">
          <span className="text-2xl font-semibold tracking-[-0.025em] text-primary">Miroir</span>
        </div>
        <h1 className="mx-5 mt-3 text-[30px] leading-[1.2] font-semibold tracking-[-0.025em]">
          Tes <span className="text-primary">réponses</span>
        </h1>
        <p className="mx-5 mt-2 text-sm leading-[1.55] text-muted-foreground">
          Aucun historique ni ancien profil n’est inventé. Seules les réponses de cet onglet sont disponibles.
        </p>

        <section className="mx-4 mt-6 rounded-3xl bg-card p-5 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-primary">Questionnaire actuel</h2>
              <p className="mt-1 text-sm text-muted-foreground">{answered}/{TOTAL_QUESTIONS} questions renseignées</p>
            </div>
            <Link to="/resultats" aria-label="Voir ma restitution" className="flex size-11 items-center justify-center rounded-full bg-tint text-primary">
              <ChevronRight className="size-5" strokeWidth={1.75} />
            </Link>
          </div>
          {insights.length > 0 ? (
            <div className="mt-5 flex flex-col gap-3 border-t border-track pt-4">
              {insights.map((insight) => (
                <div key={insight.key} className="rounded-2xl bg-page-alt p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold">{insight.title}</h3>
                    <span className="text-xs font-medium text-primary">{RESULT_LEVELS[insight.level].label}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-[1.45] text-ink-soft">« {insight.answer} »</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl bg-page-alt p-4 text-center">
              <p className="text-sm leading-[1.5] text-muted-foreground">Tu n’as pas encore de restitution à afficher.</p>
              <Link to="/profil" className="mt-3 inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">
                Commencer le questionnaire
              </Link>
            </div>
          )}
        </section>

        <section className="mx-4 mt-4 flex gap-3.5 rounded-[22px] bg-card p-[18px]">
          <LockKeyhole className="size-[22px] shrink-0 text-primary" strokeWidth={1.75} />
          <div>
            <h2 className="text-base font-semibold">Confidentialité</h2>
            <p className="mt-1.5 text-sm leading-[1.5] text-ink-soft">
              Tes réponses restent dans le stockage de session de ce navigateur et disparaissent à la fermeture de l’onglet. Aucune comparaison avec d’autres personnes n’est effectuée.
            </p>
          </div>
        </section>

        <Link to="/suivi" className="mx-4 mt-4 flex items-center gap-3.5 rounded-[22px] bg-card p-[18px] text-primary">
          <MessageCircle className="size-[22px] shrink-0" strokeWidth={1.75} />
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold">Mon suivi</span>
            <span className="mt-1 block text-sm leading-[1.4] text-muted-foreground">Renouvelle chaque tendance sans tout recommencer.</span>
          </span>
          <ChevronRight className="size-5 shrink-0" strokeWidth={1.75} />
        </Link>

        <Link to="/pistes" className="mx-4 mt-4 flex items-center gap-3.5 rounded-[22px] bg-card p-[18px] text-primary">
          <MessageCircle className="size-[22px] shrink-0" strokeWidth={1.75} />
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold">Mon parcours santé</span>
            <span className="mt-1 block text-sm leading-[1.4] text-muted-foreground">Des conseils concrets tirés de tes tendances.</span>
          </span>
          <ChevronRight className="size-5 shrink-0" strokeWidth={1.75} />
        </Link>

        <div className="min-h-8 flex-1" />
        <BottomNav current="profil" />
      </div>
    </div>
  );
}

export default Evolution;
