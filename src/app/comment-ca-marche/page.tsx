"use client";
import { Link } from "@/components/link";
import { Info, Network, Sparkles, Zap } from "lucide-react";
import intro from "@/assets/intro.png.json";
import { CtaLink, RoundBack, Screen } from "@/components/miroir/ui";



const steps = [
  { Icon: Zap, title: "Réponds à l'instinct", text: "Ta première réaction est souvent la plus juste." },
  { Icon: Network, title: "On relie tes réponses", text: "Le moteur repère tes schémas, pas des cases isolées." },
  { Icon: Sparkles, title: "Tu repars avec des pistes", text: "Un profil, tes forces, et trois actions concrètes." },
];

function Intro() {
  return (
    <Screen blobs="left">
      <div className="flex h-11 items-center justify-between">
        <RoundBack to="/" />
        <Link to="/profil" className="px-1 py-2.5 text-sm font-medium text-muted-foreground">
          Passer
        </Link>
      </div>
      <div className="mt-3.5 flex h-[248px] items-center justify-center overflow-hidden rounded-[46%_54%_42%_58%/55%_45%_55%_45%]">
        <img src={intro.url} alt="" width={230} height={230} className="mt-[30px] size-[230px] object-cover mix-blend-multiply" />
      </div>
      <h1 className="mt-6 text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">
        Trois temps, <span className="text-primary">aucune</span> mauvaise réponse.
      </h1>
      <ol className="mt-5 flex flex-col">
        {steps.map(({ Icon, title, text }, i) => (
          <li key={title} className={`flex items-center gap-4 border-t border-border py-3 ${i === 2 ? "border-b" : ""}`}>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ring-soft bg-card text-primary">
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <div>
              <div className="text-[15px] font-semibold">{title}</div>
              <div className="mt-[3px] text-sm leading-[1.45] text-muted-foreground">{text}</div>
            </div>
          </li>
        ))}
      </ol>
      <div className="min-h-6 flex-1" />
      <div className="mb-4 flex items-start gap-2.5 text-xs leading-[1.45] text-muted-foreground">
        <Info className="mt-px size-4 shrink-0 text-primary" strokeWidth={1.75} />
        <span>Miroir n'est pas un outil de diagnostic et ne remplace pas l'avis d'un professionnel de santé mentale.</span>
      </div>
      <CtaLink to="/profil">C'est parti</CtaLink>
    </Screen>
  );
}

export default Intro;
