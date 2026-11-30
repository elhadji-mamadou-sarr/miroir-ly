"use client";
import { Link } from "@/components/link";

export type AppPath = string;
import { ArrowRight, ChevronLeft, Compass, LineChart, User } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useAnswers } from "@/lib/answers-store";
import { THEMES } from "@/lib/questionnaire";

const BLOB_A =
  "M43.5,-56.8C55.2,-45.4,62.6,-30.2,66.3,-13.6C70,3,70,20.9,62.1,34.6C54.2,48.3,38.4,57.8,21.4,63.3C4.4,68.8,-13.8,70.3,-30.3,64.4C-46.8,58.5,-61.6,45.2,-68.6,28.6C-75.6,12,-74.8,-7.9,-67.1,-24.2C-59.4,-40.5,-44.8,-53.2,-29.3,-63.4C-13.8,-73.6,2.6,-81.3,17.4,-77.9C32.2,-74.5,31.8,-68.2,43.5,-56.8Z";
const BLOB_B =
  "M39.9,-51.2C50.6,-40.6,57,-26.4,61.3,-10.6C65.6,5.2,67.8,22.6,60.4,34.7C53,46.8,36,53.6,19.1,59.3C2.2,65,-14.6,69.6,-30.4,65.2C-46.2,60.8,-61,47.4,-67.3,31C-73.6,14.6,-71.4,-4.8,-64.1,-21.1C-56.8,-37.4,-44.4,-50.6,-30.6,-60.4C-16.8,-70.2,-1.6,-76.6,11.9,-73.7C25.4,-70.8,29.2,-61.8,39.9,-51.2Z";

/** Mobile-first app frame: full height, max 390px wide, centered on larger screens. */
export function Screen({
  children,
  blobs = "right",
  className,
}: {
  children: ReactNode;
  blobs?: "right" | "left" | "none";
  className?: string;
}) {
  return (
    <div className="min-h-screen bg-page-alt">
      <div
        className={cn(
          "relative isolate mx-auto flex min-h-screen w-full max-w-[390px] flex-col overflow-hidden bg-background px-6 pt-5 pb-7 text-foreground",
          className,
        )}
      >
        {blobs !== "none" && (
          <>
            <svg
              aria-hidden
              width={blobs === "right" ? 380 : 360}
              height={blobs === "right" ? 320 : 300}
              viewBox="-80 -80 160 160"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -z-10 fill-blob-1"
              style={
                blobs === "right"
                  ? { top: -140, right: -160, transform: "rotate(-8deg)" }
                  : { top: -150, left: -170, transform: "rotate(10deg)" }
              }
            >
              <path d={BLOB_A} />
            </svg>
            <svg
              aria-hidden
              width={430}
              height={350}
              viewBox="-80 -80 160 160"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -z-10 fill-blob-2"
              style={
                blobs === "right"
                  ? { bottom: -180, left: -200, transform: "rotate(12deg)" }
                  : { bottom: -190, right: -180, transform: "rotate(-14deg)" }
              }
            >
              <path d={BLOB_B} />
            </svg>
          </>
        )}
        <div className="animate-rise flex flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("text-2xl font-semibold tracking-[-0.025em] text-primary", className)}>
      Miroir
    </span>
  );
}

export function LogoMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden className="text-primary">
      <circle cx="13" cy="13" r="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M13 1a12 12 0 0 1 0 24z" fill="currentColor" />
    </svg>
  );
}

export function RoundBack({ to, label = "Retour" }: { to: AppPath; label?: string }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-option"
    >
      <ChevronLeft className="size-[18px]" strokeWidth={1.75} />
    </Link>
  );
}

const ctaBase =
  "flex h-14 items-center rounded-full bg-primary text-base font-semibold text-primary-foreground transition-[transform,background-color] duration-150 hover:bg-primary-hover active:scale-[.98]";

export function CtaLink({
  to,
  children,
  arrow = true,
  className,
}: {
  to: AppPath;
  children: ReactNode;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        ctaBase,
        "group shadow-select hover:-translate-y-0.5",
        arrow ? "justify-between gap-2.5 pr-2 pl-6" : "justify-center tracking-[0.01em]",
        className,
      )}
    >
      {children}
      {arrow && (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-200 group-hover:translate-x-1">
          <ArrowRight className="size-[18px]" strokeWidth={1.75} />
        </span>
      )}
    </Link>
  );
}

export function DisabledCta({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      disabled
      className={cn(
        "h-14 rounded-full bg-border text-base font-semibold text-muted-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function BottomNav({ current }: { current: "explore" | "analyses" | "profil" }) {
  const items = [
    { id: "explore", label: "Explorer", to: "/theme", Icon: Compass },
    { id: "analyses", label: "Analyses", to: "/resultats", Icon: LineChart },
    { id: "profil", label: "Profil", to: "/evolution", Icon: User },
  ] as const;
  return (
    <nav
      aria-label="Navigation principale"
      className="grid h-20 grid-cols-3 items-center border-t border-border bg-card"
    >
      {items.map(({ id, label, to, Icon }) => {
        const on = id === current;
        return (
          <Link
            key={id}
            to={to}
            aria-current={on ? "page" : undefined}
            className={cn(
              "flex flex-col items-center gap-1 p-2 text-[11.5px] tracking-[0.04em] uppercase",
              on ? "font-semibold text-primary" : "font-medium text-subtle",
            )}
          >
            {on ? (
              <span className="flex h-8 w-[60px] items-center justify-center rounded-full bg-tint">
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
            ) : (
              <Icon className="size-5" strokeWidth={1.75} />
            )}
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function QuestionHeader({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100);
  const { theme } = useAnswers();
  const themeLabel = THEMES.find((t) => t.id === theme)?.label ?? THEMES[0].label;
  return (
    <>
      <div className="flex h-11 items-center justify-between">
        <RoundBack to="/theme" label="Quitter le questionnaire" />
        <span className="flex h-8 items-center gap-1.5 rounded-full border border-ring-soft bg-card/60 px-3.5 text-xs font-medium text-primary">
          {themeLabel}
        </span>
        <span className="w-11 text-right text-[13px] font-medium text-muted-foreground">
          {step}/{total}
        </span>
      </div>
      <div className="mt-4 h-1 overflow-hidden rounded bg-border">
        <div className="animate-grow h-full rounded bg-primary transition-[width] duration-700" style={{ width: `${pct}%` }} />
      </div>
    </>
  );
}

export function head(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
