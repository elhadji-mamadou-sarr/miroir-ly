"use client";
import { Link } from "@/components/link";
import { ChevronLeft, Info, Mars, Venus } from "lucide-react";
import { setAnswer, useAnswers } from "@/lib/answers-store";
import { TOTAL_QUESTIONS } from "@/lib/questionnaire";
import { cn } from "@/lib/utils";
import { CtaLink, DisabledCta, Logo, Screen } from "@/components/miroir/ui";



const genders = [
  { id: "f", label: "Femme", Icon: Venus },
  { id: "h", label: "Homme", Icon: Mars },
];
const ages = ["Moins de 18 ans", "18 – 24 ans", "25 – 34 ans", "35 – 44 ans", "45 – 59 ans", "60 ans et plus"];
const on = "border-2 border-select bg-select-bg";
const off = "border-2 border-option-border bg-card hover:border-ring-soft";

function Profil() {
  const { gender, age } = useAnswers();
  const setGender = (v: string) => setAnswer("gender", v);
  const setAge = (v: string) => setAnswer("age", v);
  return (
    <Screen>
      <div className="flex h-11 items-center justify-between">
        <Link to="/comment-ca-marche" aria-label="Retour" className="flex size-11 items-center justify-center rounded-full text-primary">
          <ChevronLeft className="size-[22px]" strokeWidth={1.75} />
        </Link>
        <Logo />
        <span className="w-11 text-right text-[13px] whitespace-nowrap font-medium text-muted-foreground">1–2/{TOTAL_QUESTIONS}</span>
      </div>
      <div className="mt-3.5 h-1.5 overflow-hidden rounded-md bg-tint">
        <div className="animate-grow h-full rounded-md bg-primary" style={{ width: `${(2 / TOTAL_QUESTIONS) * 100}%` }} />
      </div>
      <p className="mt-[30px] text-[13px] font-medium text-muted-foreground">Questions 1 et 2</p>
      <h1 className="mt-2 text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">Tu t'identifies comme</h1>
      <div role="radiogroup" aria-label="Genre" className="mt-4 grid grid-cols-2 gap-3.5">
        {genders.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={gender === id}
            onClick={() => setGender(id)}
            className={cn("flex h-[140px] flex-col items-center justify-center gap-2.5 rounded-3xl text-base font-medium transition-colors", gender === id ? on : off)}
          >
            <Icon className="size-[30px] text-primary" strokeWidth={1.75} />
            <span>{label}</span>
            <span className={cn("size-[22px] rounded-full bg-card", gender === id ? "border-[6px] border-select" : "border-2 border-avg")} />
          </button>
        ))}
      </div>
      <h2 className="mt-[30px] text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">Ton intervalle d'âge</h2>
      <div role="radiogroup" aria-label="Âge" className="mt-4 grid grid-cols-2 gap-2.5">
        {ages.map((a) => (
          <button
            key={a}
            type="button"
            role="radio"
            aria-checked={age === a}
            onClick={() => setAge(a)}
            className={cn("h-[50px] rounded-full text-[15px] font-medium transition-colors", age === a ? on : off)}
          >
            {a}
          </button>
        ))}
      </div>
      <div className="mt-[22px] flex items-start gap-3 rounded-3xl bg-tint/75 px-[18px] py-4">
        <Info className="size-[22px] shrink-0 text-select" strokeWidth={1.75} />
        <p className="text-sm leading-normal text-ink-2 italic">
          Ce questionnaire ne remplace pas l'avis d'un professionnel de santé mentale.
        </p>
      </div>
      <div className="min-h-6 flex-1" />
      {gender && age ? (
        <CtaLink to="/theme" arrow={false}>Continuer</CtaLink>
      ) : (
        <DisabledCta>Continuer</DisabledCta>
      )}
    </Screen>
  );
}

export default Profil;
