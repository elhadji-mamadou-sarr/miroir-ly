/** Suivi des tendances : questions complémentaires, renouvellement et historique de démonstration — pur, client-safe. */
import { computeInsights, type Answers, type InsightKey, type ResultInsight, type ResultLevel } from "./questionnaire";

export const LEVEL_ORDER: ResultLevel[] = ["exploration", "nuance", "appui"];

export interface FollowUpQuestion {
  id: string;
  prompt: string;
  options: { label: string; shift: -1 | 0 | 1 }[];
}

export const FOLLOWUPS: Record<InsightKey, FollowUpQuestion[]> = {
  adaptation: [
    { id: "adaptation-1", prompt: "Cette semaine, face à un changement de plan, tu as pu prendre un temps avant d'agir ?", options: [{ label: "Oui, plusieurs fois", shift: 1 }, { label: "Parfois", shift: 0 }, { label: "Pas vraiment", shift: -1 }] },
    { id: "adaptation-2", prompt: "Après un imprévu, combien de temps te faut-il pour te sentir de nouveau stable ?", options: [{ label: "Quelques minutes", shift: 1 }, { label: "Quelques heures", shift: 0 }, { label: "Plus d'une journée", shift: -1 }] },
  ],
  soutien: [
    { id: "soutien-1", prompt: "As-tu partagé quelque chose de ta semaine avec une personne de confiance ?", options: [{ label: "Oui", shift: 1 }, { label: "Un peu", shift: 0 }, { label: "Non", shift: -1 }] },
    { id: "soutien-2", prompt: "Saurais-tu à qui t'adresser si une journée devenait vraiment lourde ?", options: [{ label: "Oui, clairement", shift: 1 }, { label: "Je crois", shift: 0 }, { label: "Je ne sais pas", shift: -1 }] },
  ],
  corps: [
    { id: "corps-1", prompt: "As-tu remarqué une tension dans ton corps au moment où elle apparaissait ?", options: [{ label: "Oui, sur le moment", shift: 1 }, { label: "Après coup", shift: 0 }, { label: "Je ne l'ai pas remarquée", shift: -1 }] },
    { id: "corps-2", prompt: "Combien de fois as-tu pris une pause pour respirer ou t'étirer cette semaine ?", options: [{ label: "Presque chaque jour", shift: 1 }, { label: "Une ou deux fois", shift: 0 }, { label: "Jamais", shift: -1 }] },
  ],
  recuperation: [
    { id: "recuperation-1", prompt: "As-tu eu au moins un moment vraiment pour toi ces derniers jours ?", options: [{ label: "Oui, plusieurs", shift: 1 }, { label: "Un seul", shift: 0 }, { label: "Aucun", shift: -1 }] },
    { id: "recuperation-2", prompt: "Au réveil, comment te sens-tu le plus souvent ?", options: [{ label: "Reposé·e", shift: 1 }, { label: "Ça dépend", shift: 0 }, { label: "Fatigué·e", shift: -1 }] },
  ],
  pensees: [
    { id: "pensees-1", prompt: "Le soir, as-tu réussi à mettre tes pensées de côté avant de dormir ?", options: [{ label: "Le plus souvent", shift: 1 }, { label: "Une soirée sur deux", shift: 0 }, { label: "Rarement", shift: -1 }] },
    { id: "pensees-2", prompt: "As-tu essayé de noter ce qui te trottait dans la tête ?", options: [{ label: "Oui, ça m'a aidé·e", shift: 1 }, { label: "Oui, sans effet", shift: 0 }, { label: "Non", shift: -1 }] },
  ],
};

/** Réponses complémentaires : id de question → index de l'option choisie. */
export type FollowUps = Record<string, number>;

/**
 * Une tendance se renouvelle sans refaire le questionnaire : on part du niveau
 * initial et la somme des réponses complémentaires le déplace d'un cran au plus.
 */
export function renewLevel(base: ResultLevel, shifts: number[]): ResultLevel {
  const sum = shifts.reduce((a, b) => a + b, 0);
  const step = sum > 0 ? 1 : sum < 0 ? -1 : 0;
  const i = Math.max(0, Math.min(LEVEL_ORDER.length - 1, LEVEL_ORDER.indexOf(base) + step));
  return LEVEL_ORDER[i]!;
}

export interface TrendState extends ResultInsight {
  baseLevel: ResultLevel;
  answeredFollowUps: number;
}

export function renewedTrends(a: Answers, f: FollowUps): TrendState[] {
  return computeInsights(a).map((insight) => {
    const shifts = FOLLOWUPS[insight.key].flatMap((q) => {
      const idx = f[q.id];
      const opt = idx === undefined ? undefined : q.options[idx];
      return opt ? [opt.shift] : [];
    });
    return { ...insight, baseLevel: insight.level, level: renewLevel(insight.level, shifts), answeredFollowUps: shifts.length };
  });
}

/** Réponses d'exemple affichées quand l'onglet n'a pas encore de questionnaire rempli. */
export const DEMO_ANSWERS: Answers = { gender: null, age: null, theme: "stress", q3: "B", q4: "B", q5: "B", q6: "C", scale: 4 };

/** Historique fictif de démonstration (4 dernières semaines) — aucune donnée réelle. */
export const MOCK_HISTORY: Record<InsightKey, { week: string; level: ResultLevel }[]> = {
  adaptation: [{ week: "S-4", level: "exploration" }, { week: "S-3", level: "nuance" }, { week: "S-2", level: "nuance" }, { week: "S-1", level: "appui" }],
  soutien: [{ week: "S-4", level: "exploration" }, { week: "S-3", level: "exploration" }, { week: "S-2", level: "nuance" }, { week: "S-1", level: "nuance" }],
  corps: [{ week: "S-4", level: "nuance" }, { week: "S-3", level: "exploration" }, { week: "S-2", level: "nuance" }, { week: "S-1", level: "nuance" }],
  recuperation: [{ week: "S-4", level: "exploration" }, { week: "S-3", level: "nuance" }, { week: "S-2", level: "exploration" }, { week: "S-1", level: "nuance" }],
  pensees: [{ week: "S-4", level: "exploration" }, { week: "S-3", level: "exploration" }, { week: "S-2", level: "nuance" }, { week: "S-1", level: "nuance" }],
};
