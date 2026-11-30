"use client";
import { Link } from "@/components/link";
import { Clock, List, Lock } from "lucide-react";
import hero from "@/assets/hero-bench.png.json";
import { CtaLink, Logo, LogoMark, Screen } from "@/components/miroir/ui";



function Accueil() {
  return (
    <Screen>
      <div className="flex h-10 items-center justify-between">
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <Logo />
        </div>
        <Link to="/recevoir" className="px-1 py-2.5 text-sm font-medium text-primary hover:text-primary-hover">
          Se connecter
        </Link>
      </div>
      <div className="mt-4 flex h-[300px] items-end justify-center overflow-hidden rounded-[58%_42%_55%_45%/48%_55%_45%_52%]">
        <img
          src={hero.url}
          alt="Une personne assise sur un banc, pensive"
          width={320}
          height={320}
          fetchPriority="high"
          className="-mb-[18px] size-80 object-cover mix-blend-multiply"
        />
      </div>
      <h1 className="mt-7 text-[30px] leading-[1.2] font-semibold tracking-[-0.025em]">
        Un espace pour te <span className="text-primary">comprendre</span>, pas pour te juger.
      </h1>
      <p className="mt-3.5 text-base leading-normal text-muted-foreground">
        Sept questions, trois minutes, et une lecture honnête de ce que tu traverses en ce moment.
      </p>
      <div className="mt-5 flex items-center gap-3.5 text-[13px] font-medium">
        <span className="flex items-center gap-1.5"><Clock className="size-4" strokeWidth={1.75} />3 min</span>
        <span className="h-3.5 w-px bg-input" />
        <span className="flex items-center gap-1.5"><List className="size-4" strokeWidth={1.75} />7 questions</span>
        <span className="h-3.5 w-px bg-input" />
        <span className="flex items-center gap-1.5"><Lock className="size-4" strokeWidth={1.75} />Anonyme</span>
      </div>
      <div className="min-h-6 flex-1" />
      <CtaLink to="/comment-ca-marche">Commencer</CtaLink>
      <p className="mt-3.5 text-center text-xs text-subtle">Aucun compte requis pour commencer</p>
    </Screen>
  );
}

export default Accueil;
