/** Parcours santé : chaque tendance (niveau renouvelé) alimente des conseils concrets — pur, client-safe. */
import type { InsightKey, ResultLevel } from "./questionnaire";
import type { TrendState } from "./suivi";

export interface Conseil { title: string; detail: string; duration: string }

const ADVICE: Record<InsightKey, Record<ResultLevel, Conseil[]>> = {
  adaptation: {
    exploration: [
      { title: "La règle des 3 respirations", detail: "Avant de répondre à un imprévu, inspire et expire lentement trois fois.", duration: "1 min" },
      { title: "Découper le problème", detail: "Note la toute première petite action possible, et seulement celle-là.", duration: "3 min" },
    ],
    nuance: [{ title: "Plan B du matin", detail: "Chaque matin, repère la tâche qui pourrait sauter si la journée déraille.", duration: "2 min" }],
    appui: [{ title: "Garder ton cap", detail: "Note un imprévu bien géré cette semaine pour te rappeler ce qui a marché.", duration: "2 min" }],
  },
  soutien: {
    exploration: [
      { title: "Un message, une personne", detail: "Envoie un message simple à quelqu'un de confiance, sans devoir tout expliquer.", duration: "2 min" },
      { title: "Ta liste de soutien", detail: "Écris trois noms ou lieux vers lesquels tu peux te tourner, y compris un professionnel.", duration: "5 min" },
    ],
    nuance: [{ title: "Un rendez-vous fixe", detail: "Planifie un appel ou un café régulier avec un proche.", duration: "1 fois / semaine" }],
    appui: [{ title: "Rendre la pareille", detail: "Prends des nouvelles d'un proche : le lien se nourrit dans les deux sens.", duration: "5 min" }],
  },
  corps: {
    exploration: [
      { title: "Scan corporel express", detail: "Trois fois par jour, passe en revue mâchoire, épaules et ventre, et relâche.", duration: "1 min" },
      { title: "Bouger 10 minutes", detail: "Une courte marche après le déjeuner aide à faire redescendre la tension.", duration: "10 min" },
    ],
    nuance: [{ title: "Alarme étirement", detail: "Programme un rappel l'après-midi pour t'étirer les épaules et le dos.", duration: "2 min" }],
    appui: [{ title: "Ancrer ta respiration", detail: "Continue la respiration lente aux moments clés : réunion, trajet, coucher.", duration: "1 min" }],
  },
  recuperation: {
    exploration: [
      { title: "Un créneau protégé", detail: "Bloque 20 minutes sans écran ni obligation dans ta journée.", duration: "20 min" },
      { title: "Heure de coucher régulière", detail: "Vise la même heure de coucher cinq soirs sur sept.", duration: "Chaque soir" },
    ],
    nuance: [{ title: "Varier les recharges", detail: "Alterne une activité calme et une activité qui te met en mouvement.", duration: "30 min" }],
    appui: [{ title: "Protéger ton rituel", detail: "Garde ton moment ressource même les semaines chargées.", duration: "Chaque semaine" }],
  },
  pensees: {
    exploration: [
      { title: "Vider ta tête", detail: "Avant de dormir, écris en vrac tout ce qui tourne, puis ferme le carnet.", duration: "5 min" },
      { title: "Couvre-feu écrans", detail: "Pose le téléphone 30 minutes avant de te coucher.", duration: "30 min" },
    ],
    nuance: [{ title: "La liste de demain", detail: "Note les trois priorités du lendemain pour libérer ton esprit.", duration: "3 min" }],
    appui: [{ title: "Garder la transition", detail: "Conserve ton rituel du soir qui t'aide à décrocher.", duration: "Chaque soir" }],
  },
};

export interface ParcoursStep { trend: TrendState; conseils: Conseil[] }

/** Les points à explorer passent en premier, puis les tendances nuancées, puis les appuis. */
export function buildParcours(trends: TrendState[]): ParcoursStep[] {
  const priority: Record<ResultLevel, number> = { exploration: 0, nuance: 1, appui: 2 };
  return trends
    .map((trend, index) => ({ trend, index }))
    .sort((x, y) => priority[x.trend.level] - priority[y.trend.level] || x.index - y.index)
    .map(({ trend }) => ({ trend, conseils: ADVICE[trend.key][trend.level] }));
}
