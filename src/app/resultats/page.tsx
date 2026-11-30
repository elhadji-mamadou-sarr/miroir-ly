"use client";
import { Link } from "@/components/link";
import { Bell, Brain, Check, Heart, LifeBuoy, MessageCircle, Share2, ShieldCheck, Sparkles, ThumbsUp, TriangleAlert, User } from "lucide-react";
import { useState } from "react";
import { resetAnswers, useAnswers } from "@/lib/answers-store";
import { archetypeFor, computeScores, countAnswered, DIMS, strengthsAndWatch, TOTAL_QUESTIONS } from "@/lib/legacy-profile";
import art from "@/assets/resultat.png.json";
import { cn } from "@/lib/utils";
import { BottomNav } from "@/components/miroir/ui";



const STYLE = {
  res: { Icon: ShieldCheck, text: "text-primary", bg: "bg-primary", tile: "bg-tint" },
  emp: { Icon: Heart, text: "text-slate", bg: "bg-slate", tile: "bg-slate-bg" },
  log: { Icon: Brain, text: "text-warn", bg: "bg-warn", tile: "bg-warn-bg" },
  expr: { Icon: MessageCircle, text: "text-select", bg: "bg-select", tile: "bg-tint" },
} as const;
const NOTES = {
  res: ["Les imprévus te bousculent, c'est humain.", "Tu rebondis bien après un imprévu."],
  emp: ["Tu te recentres sur toi quand ça tangue.", "Tu perçois vite ce que ressentent les autres."],
  log: ["Tu fais souvent confiance à ton ressenti.", "Tu structures tes décisions, parfois au prix de l’intuition."],
  expr: ["Tu ressens beaucoup, mais tu le montres peu.", "Tu sais dire ce que tu vis."],
} as const;
const actions = [
  { title: "Vider ta tête 5 min avant de dormir", meta: "Écriture libre · le soir" },
  { title: "Confier un imprévu à quelqu’un", meta: "Délégation · une fois" },
  { title: "Nommer une émotion par jour", meta: "Conscience de soi · 1 min" },
];

function Resultats() {
  const [done, setDone] = useState<boolean[]>([true, false, false]);
  const count = done.filter(Boolean).length;
  const answers = useAnswers();
  const scores = computeScores(answers);
  const arch = archetypeFor(scores);
  const { strengths, watch } = strengthsAndWatch(scores);
  const answered = countAnswered(answers);
  const ageLabel = answers.age ?? "18 – 24 ans";
  const dims = DIMS.map((d) => ({
    ...d,
    ...STYLE[d.key],
    score: scores[d.key],
    note: NOTES[d.key][scores[d.key] >= 50 ? 1 : 0],
  }));
  return (
    <div className="min-h-screen bg-page-alt">
      <div className="relative isolate mx-auto flex min-h-screen w-full max-w-[390px] flex-col overflow-hidden bg-page-alt text-foreground">
        <svg aria-hidden width="390" height="430" viewBox="0 0 390 430" preserveAspectRatio="none" className="absolute top-0 left-0 -z-10 w-full fill-primary">
          <path d="M0 0H390V318C352 300 318 352 262 344C196 335 170 280 104 300C58 314 30 352 0 340Z" />
        </svg>
        <div className="flex h-[72px] items-center justify-between px-[18px] text-primary-foreground">
          <div className="flex items-center gap-3">
            <Link to="/evolution" aria-label="Mon profil" className="flex size-11 items-center justify-center rounded-full bg-primary-foreground/15">
              <User className="size-5" strokeWidth={1.75} />
            </Link>
            <span className="text-2xl font-semibold tracking-[-0.025em]">Miroir</span>
          </div>
          <button type="button" aria-label="Partager" className="flex size-11 items-center justify-center rounded-full">
            <Share2 className="size-5" strokeWidth={1.75} />
          </button>
        </div>
        <div className="relative z-[2] flex h-[250px] items-center justify-center">
          <div className="absolute h-60 w-[290px] rounded-[58%_42%_55%_45%/48%_55%_45%_52%] bg-hero-blob" />
          <img src={art.url} alt="Une personne marche sereinement près d'un banc" width={270} height={270} fetchPriority="high" className="relative size-[270px] object-cover mix-blend-multiply" />
        </div>
        <div className="flex flex-col gap-3.5 px-4 pb-6">
          {answered === 0 && (
            <Link to="/profil" className="relative z-[3] -mt-2 mb-12 rounded-2xl bg-card p-4 text-center text-sm font-medium text-primary shadow-card">
              Tu n'as pas encore répondu : ces résultats sont neutres. Commencer le questionnaire →
            </Link>
          )}
          <section className="relative z-[1] -mt-[54px] rounded-[30px] bg-card px-[22px] pt-[66px] pb-[26px] text-center shadow-card">
            <h1 className="text-[40px] leading-[1.05] font-semibold tracking-[-0.025em] text-ink-2">
              {arch.name.startsWith("L'") ? (<><span className="text-primary">L'</span>{arch.name.slice(2)}</>) : arch.name}
            </h1>
            <p className="mt-3 font-serif text-[21px] leading-[1.3] text-ink-soft italic">
              « {arch.quote} »
            </p>
            <div className="mt-3.5 text-xs font-semibold tracking-[0.14em] text-subtle">ARCHÉTYPE DE RÉFLEXION · {answered}/{TOTAL_QUESTIONS} RÉPONSES</div>
          </section>
          <section className="rounded-3xl bg-card p-[22px]">
            <h2 className="text-xl font-semibold tracking-[-0.025em] text-primary">En une phrase</h2>
            <p className="mt-2.5 text-base leading-[1.6] text-ink-soft">
              {arch.summary}
            </p>
          </section>
          {dims.map((d) => (
            <section key={d.name} className="animate-rise rounded-[28px] bg-card px-[22px] pt-5 pb-[22px]">
              <div className="flex items-start justify-between">
                <span className={cn("text-5xl leading-none font-semibold tracking-[-0.035em]", d.text)}>
                  {d.score}<span className="text-2xl tracking-normal">%</span>
                </span>
                <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-full", d.tile, d.text)}>
                  <d.Icon className="size-[22px]" strokeWidth={1.75} />
                </span>
              </div>
              <div className="mt-[18px] text-base font-semibold tracking-[-0.01em]">{d.name}</div>
              <div className="relative mt-2.5 h-2 rounded-lg bg-track">
                <div className={cn("animate-grow h-full rounded-lg transition-[width] duration-700", d.bg)} style={{ width: `${d.score}%` }} />
                <div title="Moyenne de ta tranche d'âge" className="absolute -top-1 h-4 w-0.5 rounded-sm bg-avg" style={{ left: `${d.avg}%` }} />
              </div>
              <p className="mt-3 text-sm leading-[1.43] text-muted-foreground">
                {d.note} <span className="text-subtle">· Moy. {ageLabel} : {d.avg}%</span>
              </p>
            </section>
          ))}
          <ListCard title="Points forts" Icon={ThumbsUp} tone="text-primary" tile="bg-tint" items={strengths} />
          <ListCard title="Zones de vigilance" Icon={TriangleAlert} tone="text-warn" tile="bg-warn-bg" items={watch} />
          <section className="rounded-[28px] bg-card p-[22px]">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-primary">Cette semaine</h2>
              <span className="flex h-7 items-center rounded-full bg-tint px-2.5 text-[13px] font-semibold text-primary">{count}/3</span>
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground">Trois pistes simples, choisies pour ton profil.</p>
            <div className="mt-3.5 flex flex-col gap-2.5">
              {actions.map((a, i) => {
                const on = !!done[i];
                return (
                  <button
                    key={a.title}
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => setDone(done.map((x, j) => (j === i ? !x : x)))}
                    className={cn("flex items-center gap-3.5 rounded-[18px] border-2 p-3.5 text-left transition-colors", on ? "border-select bg-select-bg" : "border-border bg-card")}
                  >
                    <span className={cn("flex size-[26px] shrink-0 items-center justify-center rounded-lg", on ? "bg-primary text-primary-foreground" : "border-2 border-dot-border bg-card")}>
                      {on && <Check className="size-4" strokeWidth={2.5} />}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className={cn("text-[15px] font-semibold", on && "text-muted-foreground line-through")}>{a.title}</span>
                      <span className="text-[13px] text-muted-foreground">{a.meta}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
          <section className="flex flex-col items-center rounded-[30px] bg-card-band px-6 pt-[26px] pb-[30px] text-center">
            <span className="flex size-[54px] items-center justify-center rounded-[18px] bg-tile text-primary">
              <Sparkles className="size-6" strokeWidth={1.75} />
            </span>
            <div className="mt-4 text-[13px] font-semibold tracking-[0.14em] text-slate">CONSEIL FINAL</div>
            <p className="mt-3 font-serif text-[26px] leading-[1.3] text-ink-2 italic">
              « Prends le temps de laisser tes pensées se déposer, comme du sable au fond d'une eau <span className="text-primary">claire</span>. »
            </p>
          </section>
          <section className="flex gap-3.5 rounded-[22px] bg-card p-[18px]">
            <LifeBuoy className="size-[22px] shrink-0 text-primary" strokeWidth={1.75} />
            <div>
              <p className="text-sm leading-normal text-ink-soft">
                Ce miroir n'est pas un diagnostic. Si tu traverses une période difficile, en parler à quelqu'un peut vraiment aider.
              </p>
              <a href="#" className="mt-2 inline-block text-sm font-semibold text-primary underline underline-offset-[3px]">Trouver du soutien</a>
            </div>
          </section>
          <div className="flex flex-col gap-3 pt-1.5">
            <button type="button" className="flex h-[58px] items-center justify-center gap-3 rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-select transition-colors hover:bg-primary-hover">
              <Share2 className="size-5" strokeWidth={1.75} />
              Partager
            </button>
            <Link to="/pistes" className="flex h-[58px] items-center justify-center gap-3 rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-select transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary-hover">
              <Sparkles className="size-5" strokeWidth={1.75} />
              Mon parcours santé
            </Link>
            <Link to="/profil" onClick={() => resetAnswers()} className="flex h-[58px] items-center justify-center rounded-full border-2 border-option-border bg-card text-base font-semibold text-ink-2">
              Recommencer
            </Link>
            <Link to="/evolution" className="flex items-center gap-2 self-center p-2.5 text-sm font-medium text-primary">
              <Bell className="size-4" strokeWidth={1.75} />
              Me le rappeler dans 30 jours
            </Link>
          </div>
        </div>
        <div className="flex-1" />
        <BottomNav current="analyses" />
      </div>
    </div>
  );
}

function ListCard({ title, Icon, tone, tile, items }: { title: string; Icon: typeof ThumbsUp; tone: string; tile: string; items: string[] }) {
  return (
    <section className="rounded-[28px] bg-card px-6 py-[22px]">
      <h2 className={cn("flex items-center gap-3 text-2xl font-semibold tracking-[-0.025em]", tone)}>
        <span className={cn("flex size-10 items-center justify-center rounded-full", tile)}>
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
        {title}
      </h2>
      <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 text-base leading-[1.45] text-ink-soft">
        {items.map((i) => (
          <li key={i} className="pl-1">{i}</li>
        ))}
      </ul>
    </section>
  );
}

export default Resultats;
