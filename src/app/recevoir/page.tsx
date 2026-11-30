"use client";
import { Link } from "@/components/link";
import { Check } from "lucide-react";
import { useState } from "react";
import { CtaLink, DisabledCta, RoundBack, Screen } from "@/components/miroir/ui";



function Recevoir() {
  const [email, setEmail] = useState("awa.diop@exemple.com");
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <Screen blobs="none">
      <div className="flex h-11 items-center justify-between">
        <RoundBack to="/analyse" />
        <span className="text-[13px] font-medium text-muted-foreground">3/3</span>
      </div>
      <div className="relative mt-[18px] flex h-[138px] flex-col justify-between overflow-hidden rounded-3xl bg-primary px-[22px] py-5 text-primary-foreground">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-primary-foreground/70">Ta restitution du moment</span>
          <span className="flex h-[26px] items-center gap-1.5 rounded-full bg-primary-foreground/10 px-2.5 text-xs font-semibold">
            <Check className="size-3.5" strokeWidth={2} />
            Prête
          </span>
        </div>
        <div aria-hidden className="text-[30px] leading-[1.2] font-semibold tracking-[-0.025em] blur-[9px] select-none">
          Tes réponses, tes tendances
        </div>
        <div aria-hidden className="flex gap-1.5">
          <div className="h-1.5 w-[70px] rounded-md bg-primary-foreground/55" />
          <div className="h-1.5 w-[110px] rounded-md bg-primary-foreground/30" />
          <div className="h-1.5 w-[50px] rounded-md bg-primary-foreground/20" />
        </div>
      </div>
      <h1 className="mt-[26px] text-2xl leading-[1.25] font-semibold tracking-[-0.025em]">
        Ta restitution <span className="text-primary">t'attend</span>.
      </h1>
      <p className="mt-2.5 text-sm leading-normal text-muted-foreground">
        Reçois-la par e-mail pour la garder et suivre ton évolution d'un test à l'autre.
      </p>
      <label htmlFor="email" className="mt-[22px] text-[13px] font-semibold">Adresse e-mail</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        placeholder="prenom@exemple.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mt-2 h-14 rounded-2xl border-[1.5px] border-input bg-card px-[18px] text-base text-foreground outline-hidden focus:border-select"
      />
      {valid ? (
        <CtaLink to="/resultats" arrow={false} className="mt-3">Recevoir ma restitution</CtaLink>
      ) : (
        <DisabledCta className="mt-3">Recevoir ma restitution</DisabledCta>
      )}
      <div className="my-[18px] flex items-center gap-3 text-xs text-subtle">
        <div className="h-px flex-1 bg-border" />ou<div className="h-px flex-1 bg-border" />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {["Avec Apple", "Avec Google"].map((l) => (
          <Link key={l} to="/resultats" className="flex h-[52px] items-center justify-center rounded-full border-[1.5px] border-border text-sm font-medium text-primary hover:bg-option">
            {l}
          </Link>
        ))}
      </div>
      <div className="min-h-6 flex-1" />
      <Link to="/resultats" className="self-center p-2.5 text-sm font-medium text-muted-foreground underline underline-offset-[3px]">
        Voir sans créer de compte
      </Link>
    </Screen>
  );
}

export default Recevoir;
