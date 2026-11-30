"use client";
import { Link } from "@/components/link";
import { Settings } from "lucide-react";
import { useEffect, useState } from "react";
import art from "@/assets/analyse.png.json";
import avatar from "@/assets/avatar.png.json";
import { BottomNav, Logo } from "@/components/miroir/ui";



function Analyse() {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (t >= 10) return;
    const id = setTimeout(() => setT(t + 1), 700);
    return () => clearTimeout(id);
  }, [t]);
  const pct = Math.min(100, Math.round(8 + (t / 10) * 92));
  return (
    <div className="min-h-screen bg-page-alt">
      <div
        className="mx-auto flex min-h-screen w-full max-w-[390px] flex-col text-foreground"
        style={{
          background:
            "radial-gradient(ellipse 215px 250px at 50% 56%, color-mix(in oklab, var(--select) 62%, transparent) 0%, color-mix(in oklab, var(--select) 30%, transparent) 45%, transparent 100%), var(--page-alt)",
        }}
      >
        <div className="flex h-[58px] shrink-0 items-center justify-between border-b border-input bg-background px-[18px]">
          <Link to="/evolution" aria-label="Mon profil" className="block size-9 overflow-hidden rounded-full">
            <img src={avatar.url} alt="" width={36} height={36} className="size-9 object-cover" />
          </Link>
          <Logo />
          <button type="button" aria-label="Réglages" className="-mr-2 flex size-11 items-center justify-center text-primary">
            <Settings className="size-[22px]" strokeWidth={1.75} />
          </button>
        </div>
        <div className="flex flex-1 flex-col items-center px-7">
          <img
            src={art.url}
            alt="Une personne assise en tailleur trie des formes, les yeux fermés"
            width={256}
            height={242}
            fetchPriority="high"
            className="mask-fade animate-float mt-[104px] h-[242px] w-64 object-contain"
          />
          <h1 className="mt-[58px] text-center text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">
            Analyse des schémas en cours…
          </h1>
          <p className="mt-3.5 text-center text-base tracking-[0.02em] text-ink-2">Prenez un instant pour respirer.</p>
          <div
            role="progressbar"
            aria-label="Progression de l'analyse"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            className="mt-[50px] h-1.5 w-[280px] overflow-hidden rounded-md bg-border/90"
          >
            <div className="h-full rounded-md bg-primary transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
          </div>
          <div aria-hidden className="mt-[66px] flex gap-2.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="animate-dot size-[7px] rounded-full bg-select/60" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
          {t >= 10 && (
            <Link to="/recevoir" className="mt-3.5 px-3 py-2 text-sm font-semibold text-primary underline underline-offset-[3px]">
              Voir ma restitution
            </Link>
          )}
        </div>
        <BottomNav current="analyses" />
      </div>
    </div>
  );
}

export default Analyse;
