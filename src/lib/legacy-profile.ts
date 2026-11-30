/** Ancien calcul du profil (archétypes) — conservé pour la page Résultats d’origine, à la demande. */

export const TOTAL_QUESTIONS = 7;

export type DimKey = "res" | "emp" | "log" | "expr";
type Delta = Partial<Record<DimKey, number>>;

export type ChoiceId = "q3" | "q4" | "q5" | "q6";

export interface ChoiceDef {
  id: ChoiceId;
  number: number;
  prompt: string;
  options: { key: string; label: string; delta: Delta }[];
}

export const GENDERS = [
  { id: "f", label: "Femme" },
  { id: "h", label: "Homme" },
] as const;

export const AGES = [
  "Moins de 18 ans",
  "18 – 24 ans",
  "25 – 34 ans",
  "35 – 44 ans",
  "45 – 59 ans",
  "60 ans et plus",
] as const;

export const CHOICES: Record<ChoiceId, ChoiceDef> = {
  q3: {
    id: "q3",
    number: 3,
    prompt: "Un imprévu chamboule ta journée. Quelle est ta première réaction ?",
    options: [
      { key: "A", label: "Je m'adapte vite et je cherche une solution.", delta: { res: 25, log: 10 } },
      { key: "B", label: "Je stresse sur le moment, puis je m'organise.", delta: { res: 10, expr: 5 } },
      { key: "C", label: "Je me sens dépassé·e et j'ai du mal à repartir.", delta: { res: -15, expr: 10 } },
      { key: "D", label: "Je repousse le problème le plus longtemps possible.", delta: { res: -20, log: -5 } },
    ],
  },
  q4: {
    id: "q4",
    number: 4,
    prompt: "Quand ta semaine devient lourde, vers qui te tournes-tu en premier ?",
    options: [
      { key: "A", label: "Vers un proche : en parler me soulage.", delta: { emp: 15, expr: 25 } },
      { key: "B", label: "Je garde ça pour moi et je gère seul·e.", delta: { expr: -20, res: 5 } },
      { key: "C", label: "Je m'occupe l'esprit pour ne pas y penser.", delta: { expr: -10, log: 5 } },
      { key: "D", label: "Ça dépend de qui est disponible à ce moment-là.", delta: { emp: 10 } },
    ],
  },
  q5: {
    id: "q5",
    number: 5,
    prompt: "Quand tu sens la pression monter, que fait ton corps en premier ?",
    options: [
      { key: "A", label: "Je respire un bon coup et ça redescend.", delta: { res: 15 } },
      { key: "B", label: "Mes épaules se crispent, je le remarque après coup.", delta: { log: 10, expr: -10 } },
      { key: "C", label: "Mon cœur s'accélère et j'ai du mal à me poser.", delta: { res: -10, expr: 10 } },
      { key: "D", label: "Je ne sens rien de particulier, tout se passe dans ma tête.", delta: { log: 20, expr: -15 } },
    ],
  },
  q6: {
    id: "q6",
    number: 6,
    prompt: "Après une journée difficile, qu'est-ce qui t'aide le plus à recharger ?",
    options: [
      { key: "A", label: "Bouger : marcher, faire du sport, sortir.", delta: { res: 15 } },
      { key: "B", label: "Un moment calme, seul·e, sans écran.", delta: { log: 10, emp: -5 } },
      { key: "C", label: "Retrouver quelqu'un et changer d'air.", delta: { emp: 20, expr: 10 } },
      { key: "D", label: "Rien ne m'aide vraiment, j'enchaîne.", delta: { res: -20 } },
    ],
  },
};

export const SCALE_PROMPT = "« Ces derniers jours, j'ai eu du mal à décrocher de mes pensées le soir. »";
export const SCALE_LABELS = ["Pas du tout", "Plutôt pas", "Ça dépend", "Plutôt oui", "Tout à fait"] as const;

export const THEMES = [
  { id: "stress", label: "Stress & résilience", meta: "7 questions · 3 min" },
  { id: "rel", label: "Relations & lien aux autres", meta: "7 questions · 3 min" },
  { id: "conf", label: "Confiance en soi", meta: "7 questions · 3 min" },
  { id: "energie", label: "Énergie & sommeil", meta: "7 questions · 3 min" },
  { id: "travail", label: "Travail & sens", meta: "7 questions · 3 min" },
  { id: "bilan", label: "Bilan complet", meta: "7 questions · 3 min" },
] as const;

export interface Answers {
  gender: string | null;
  age: string | null;
  theme: string;
  q3: string | null;
  q4: string | null;
  q5: string | null;
  q6: string | null;
  /** 1–5, null when skipped */
  scale: number | null;
}

export const EMPTY_ANSWERS: Answers = {
  gender: null,
  age: null,
  theme: "stress",
  q3: null,
  q4: null,
  q5: null,
  q6: null,
  scale: null,
};

export const DIMS: { key: DimKey; name: string; avg: number }[] = [
  { key: "res", name: "Résilience", avg: 61 },
  { key: "emp", name: "Empathie", avg: 68 },
  { key: "log", name: "Logique", avg: 59 },
  { key: "expr", name: "Expression émotionnelle", avg: 55 },
];

const clamp = (n: number) => Math.max(5, Math.min(98, Math.round(n)));

export function countAnswered(a: Answers): number {
  return [a.gender, a.age, a.q3, a.q4, a.q5, a.q6, a.scale].filter((v) => v !== null).length;
}

/** Each dimension starts at 50; each answered question shifts it. */
export function computeScores(a: Answers): Record<DimKey, number> {
  const s: Record<DimKey, number> = { res: 50, emp: 50, log: 50, expr: 50 };
  for (const id of ["q3", "q4", "q5", "q6"] as const) {
    const opt = CHOICES[id].options.find((o) => o.key === a[id]);
    if (!opt) continue;
    for (const [k, v] of Object.entries(opt.delta) as [DimKey, number][]) s[k] += v;
  }
  if (a.scale !== null) {
    s.res += (3 - a.scale) * 8;
    s.log += (a.scale - 3) * 5;
  }
  return { res: clamp(s.res), emp: clamp(s.emp), log: clamp(s.log), expr: clamp(s.expr) };
}

const ARCHETYPES: Record<DimKey, { name: string; quote: string; summary: string }> = {
  res: {
    name: "Le Roc",
    quote: "Celui qui plie sans rompre avance toujours.",
    summary: "Tu encaisses les imprévus avec une belle stabilité et tu retrouves vite ton équilibre. Pense à t'accorder aussi le droit de ralentir.",
  },
  emp: {
    name: "Le Gardien",
    quote: "Celui qui veille sur les autres apprend à se voir.",
    summary: "Tu es attentif·ve aux autres et le lien te ressource. Veille à garder une place pour tes propres besoins.",
  },
  log: {
    name: "L'Observateur",
    quote: "Celui qui regarde à l'intérieur s'éveille.",
    summary: "Tu prends du recul et tu traites beaucoup par la tête. C'est une force, qui gagne à laisser aussi parler le corps et les émotions.",
  },
  expr: {
    name: "Le Messager",
    quote: "Celui qui met des mots sur ce qu'il vit s'allège.",
    summary: "Tu ressens intensément et tu sais le partager. Apprendre à poser ces émotions t'aidera à traverser les périodes chargées.",
  },
};

export function archetypeFor(scores: Record<DimKey, number>) {
  const top = (Object.keys(scores) as DimKey[]).reduce((a, b) => (scores[b] > scores[a] ? b : a));
  return { key: top, ...ARCHETYPES[top] };
}

const STRENGTHS: Record<DimKey, string> = {
  res: "Tu rebondis bien après un imprévu",
  emp: "Tu perçois finement ce que vivent les autres",
  log: "Tu analyses les situations avec recul",
  expr: "Tu sais mettre des mots sur ce que tu ressens",
};
const WATCH: Record<DimKey, string> = {
  res: "Les imprévus peuvent te déstabiliser durablement",
  emp: "Tu peux te couper des autres quand ça va moins bien",
  log: "Tu peux réagir à chaud avant de prendre du recul",
  expr: "Tu gardes beaucoup pour toi",
};

export function strengthsAndWatch(scores: Record<DimKey, number>) {
  const sorted = (Object.keys(scores) as DimKey[]).sort((a, b) => scores[b] - scores[a]);
  return {
    strengths: sorted.slice(0, 2).map((k) => STRENGTHS[k]),
    watch: sorted.slice(-2).reverse().map((k) => WATCH[k]),
  };
}

/** Human-readable recap sent to the reflection assistant. */
export function answersSummary(a: Answers): { question: string; answer: string }[] {
  const out: { question: string; answer: string }[] = [];
  const g = GENDERS.find((x) => x.id === a.gender);
  if (g) out.push({ question: "Tu t'identifies comme", answer: g.label });
  if (a.age) out.push({ question: "Ton intervalle d'âge", answer: a.age });
  for (const id of ["q3", "q4", "q5", "q6"] as const) {
    const opt = CHOICES[id].options.find((o) => o.key === a[id]);
    if (opt) out.push({ question: CHOICES[id].prompt, answer: opt.label });
  }
  if (a.scale !== null) out.push({ question: SCALE_PROMPT, answer: SCALE_LABELS[a.scale - 1] ?? "" });
  return out;
}
