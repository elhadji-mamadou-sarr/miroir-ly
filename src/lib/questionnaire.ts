/** Questionnaire content and transparent, answer-based reflections — pure, client-safe. */

export const TOTAL_QUESTIONS = 7;

export type ChoiceId = "q3" | "q4" | "q5" | "q6";
export type ResultLevel = "appui" | "nuance" | "exploration";
export type InsightKey = "adaptation" | "soutien" | "corps" | "recuperation" | "pensees";

export interface AnswerInterpretation {
  level: ResultLevel;
  text: string;
  resource?: string;
  watchout?: string;
  action: string;
  actionMeta: string;
}

export interface ChoiceDef {
  id: ChoiceId;
  number: number;
  prompt: string;
  options: ({ key: string; label: string } & AnswerInterpretation)[];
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

/**
 * Chaque réponse possède sa propre restitution. Il n'y a ni point caché,
 * ni moyenne de population, ni transfert d'une réponse vers un autre thème.
 */
export const CHOICES: Record<ChoiceId, ChoiceDef> = {
  q3: {
    id: "q3",
    number: 3,
    prompt: "Un imprévu chamboule ta journée. Quelle est ta première réaction ?",
    options: [
      {
        key: "A",
        label: "Je m'adapte vite et je cherche une solution.",
        level: "appui",
        text: "Face à l’imprévu, tu indiques passer rapidement à la recherche d’une solution.",
        resource: "Tu arrives à mobiliser ton sens pratique quand un imprévu survient",
        action: "Prendre un instant avant de passer à l’action",
        actionMeta: "Face à un imprévu · 1 min",
      },
      {
        key: "B",
        label: "Je stresse sur le moment, puis je m'organise.",
        level: "nuance",
        text: "Le stress est présent au départ, puis tu indiques retrouver assez de recul pour t’organiser.",
        resource: "Tu arrives à t’organiser même après un premier moment de stress",
        watchout: "Le premier choc d’un imprévu peut mobiliser beaucoup d’énergie",
        action: "Nommer la première petite étape possible",
        actionMeta: "Organisation · 2 min",
      },
      {
        key: "C",
        label: "Je me sens dépassé·e et j'ai du mal à repartir.",
        level: "exploration",
        text: "Tu indiques qu’un imprévu peut te donner le sentiment d’être dépassé·e et compliquer la reprise.",
        watchout: "Les imprévus peuvent te donner le sentiment d’être dépassé·e",
        action: "Réduire le prochain imprévu à une toute petite étape",
        actionMeta: "Reprise en douceur · 5 min",
      },
      {
        key: "D",
        label: "Je repousse le problème le plus longtemps possible.",
        level: "exploration",
        text: "Tu indiques avoir tendance à repousser le problème lorsqu’un imprévu survient.",
        watchout: "Repousser un problème peut laisser l’imprévu occuper tes pensées plus longtemps",
        action: "Choisir un moment précis pour revenir au problème",
        actionMeta: "Planification · 2 min",
      },
    ],
  },
  q4: {
    id: "q4",
    number: 4,
    prompt: "Quand ta semaine devient lourde, vers qui te tournes-tu en premier ?",
    options: [
      {
        key: "A",
        label: "Vers un proche : en parler me soulage.",
        level: "appui",
        text: "Quand la semaine devient lourde, tu identifies la parole avec un proche comme un soutien.",
        resource: "Tu peux t’appuyer sur un proche et mettre des mots sur ce qui pèse",
        action: "Préciser à un proche l’écoute dont tu as besoin",
        actionMeta: "Lien et soutien · 5 min",
      },
      {
        key: "B",
        label: "Je garde ça pour moi et je gère seul·e.",
        level: "nuance",
        text: "Tu indiques privilégier tes propres ressources et garder pour toi ce qui alourdit ta semaine.",
        resource: "Tu sais t’appuyer sur tes propres ressources dans les périodes chargées",
        watchout: "Gérer seul·e peut parfois t’empêcher de recevoir du soutien",
        action: "Identifier une personne à qui confier une petite chose",
        actionMeta: "Soutien · une fois cette semaine",
      },
      {
        key: "C",
        label: "Je m'occupe l'esprit pour ne pas y penser.",
        level: "nuance",
        text: "Tu utilises la distraction pour prendre de la distance avec ce qui alourdit ta semaine.",
        resource: "Tu sais créer des pauses mentales quand la semaine devient lourde",
        watchout: "La distraction peut éloigner temporairement le problème sans t’aider à le traverser",
        action: "Après une pause, noter ce qui demande encore ton attention",
        actionMeta: "Retour au concret · 3 min",
      },
      {
        key: "D",
        label: "Ça dépend de qui est disponible à ce moment-là.",
        level: "nuance",
        text: "Ton recours au soutien dépend surtout des personnes disponibles au moment où la semaine devient lourde.",
        resource: "Tu adaptes ta recherche de soutien aux disponibilités de ton entourage",
        watchout: "Le soutien peut devenir moins accessible si tu dépends d’une seule disponibilité",
        action: "Repérer deux personnes ressources différentes",
        actionMeta: "Réseau de soutien · 3 min",
      },
    ],
  },
  q5: {
    id: "q5",
    number: 5,
    prompt: "Quand tu sens la pression monter, que fait ton corps en premier ?",
    options: [
      {
        key: "A",
        label: "Je respire un bon coup et ça redescend.",
        level: "appui",
        text: "Tu identifies une grande respiration comme un moyen de faire redescendre la pression.",
        resource: "Tu connais un appui concret, la respiration, pour traverser la pression",
        action: "Refaire la respiration qui t’aide avant un moment chargé",
        actionMeta: "Respiration · 1 min",
      },
      {
        key: "B",
        label: "Mes épaules se crispent, je le remarque après coup.",
        level: "nuance",
        text: "Tu repères des tensions dans les épaules, généralement après que la pression est montée.",
        resource: "Tu arrives à reconnaître un signal corporel lié à la pression, même après coup",
        watchout: "La tension peut déjà être installée lorsque tu la remarques",
        action: "Relâcher tes épaules à trois moments de la journée",
        actionMeta: "Repérage corporel · 30 secondes",
      },
      {
        key: "C",
        label: "Mon cœur s'accélère et j'ai du mal à me poser.",
        level: "exploration",
        text: "Tu observes une accélération du cœur et une difficulté à te poser quand la pression monte.",
        watchout: "La pression semble s’accompagner d’une activation corporelle difficile à apaiser",
        action: "Chercher un endroit calme et poser les pieds au sol",
        actionMeta: "Ancrage · 2 min",
      },
      {
        key: "D",
        label: "Je ne sens rien de particulier, tout se passe dans ma tête.",
        level: "nuance",
        text: "Tu perçois surtout la pression dans tes pensées, sans signal corporel particulier.",
        watchout: "Les signaux corporels peuvent passer à l’arrière-plan quand la pression monte",
        action: "Faire un bref tour d’attention de la tête aux pieds",
        actionMeta: "Observation · 2 min",
      },
    ],
  },
  q6: {
    id: "q6",
    number: 6,
    prompt: "Après une journée difficile, qu'est-ce qui t'aide le plus à recharger ?",
    options: [
      {
        key: "A",
        label: "Bouger : marcher, faire du sport, sortir.",
        level: "appui",
        text: "Après une journée difficile, le mouvement et la sortie sont tes principales sources de récupération.",
        resource: "Tu identifies le mouvement comme un moyen concret de récupérer",
        action: "Prévoir une courte marche après une journée chargée",
        actionMeta: "Mouvement · 10 min",
      },
      {
        key: "B",
        label: "Un moment calme, seul·e, sans écran.",
        level: "appui",
        text: "Après une journée difficile, tu récupères surtout dans le calme, seul·e et sans écran.",
        resource: "Tu connais les conditions qui t’aident à récupérer : calme, solitude et distance avec les écrans",
        action: "Réserver un court moment calme sans écran",
        actionMeta: "Récupération · 10 min",
      },
      {
        key: "C",
        label: "Retrouver quelqu'un et changer d'air.",
        level: "appui",
        text: "Après une journée difficile, retrouver quelqu’un et changer d’air t’aide à récupérer.",
        resource: "Le lien avec quelqu’un et le changement d’environnement sont des ressources pour toi",
        action: "Proposer une courte sortie à une personne ressource",
        actionMeta: "Lien et mouvement · cette semaine",
      },
      {
        key: "D",
        label: "Rien ne m'aide vraiment, j'enchaîne.",
        level: "exploration",
        text: "Tu indiques enchaîner sans avoir identifié ce qui t’aide réellement à récupérer.",
        watchout: "Les journées difficiles peuvent s’enchaîner sans véritable temps de récupération",
        action: "Tester une seule pause et observer son effet",
        actionMeta: "Expérimentation · 10 min",
      },
    ],
  },
};

export const SCALE_PROMPT = "« Ces derniers jours, j'ai eu du mal à décrocher de mes pensées le soir. »";
export const SCALE_LABELS = ["Pas du tout", "Plutôt pas", "Ça dépend", "Plutôt oui", "Tout à fait"] as const;

export const SCALE_INTERPRETATIONS: Record<number, AnswerInterpretation> = {
  1: {
    level: "appui",
    text: "Ces derniers jours, tu indiques avoir réussi à décrocher de tes pensées le soir.",
    resource: "Tu arrives actuellement à laisser tes pensées de côté le soir",
    action: "Repérer ce qui t’aide à décrocher le soir",
    actionMeta: "Observation · 2 min",
  },
  2: {
    level: "appui",
    text: "Ces derniers jours, tu indiques avoir plutôt réussi à décrocher de tes pensées le soir.",
    resource: "Le soir est plutôt un moment où tu arrives à prendre de la distance avec tes pensées",
    action: "Garder une trace de ce qui facilite tes soirées",
    actionMeta: "Observation · 2 min",
  },
  3: {
    level: "nuance",
    text: "Ta facilité à décrocher de tes pensées semble varier selon les soirées.",
    watchout: "La place des pensées du soir peut changer d’un jour à l’autre",
    action: "Comparer une soirée facile et une soirée plus chargée",
    actionMeta: "Observation · 3 min",
  },
  4: {
    level: "exploration",
    text: "Ces derniers jours, tes pensées ont plutôt eu tendance à rester présentes le soir.",
    watchout: "Les pensées prennent plutôt de la place au moment du soir",
    action: "Noter ce qui revient avant le coucher",
    actionMeta: "Écriture libre · 5 min",
  },
  5: {
    level: "exploration",
    text: "Ces derniers jours, tu indiques avoir eu beaucoup de mal à décrocher de tes pensées le soir.",
    watchout: "Les pensées occupent actuellement beaucoup de place le soir",
    action: "Déposer tes pensées sur papier avant le coucher",
    actionMeta: "Écriture libre · 5 min",
  },
};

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

export const RESULT_LEVELS: Record<ResultLevel, { label: string; description: string }> = {
  appui: { label: "Appui repéré", description: "Ta réponse décrit une ressource sur laquelle tu peux t’appuyer." },
  nuance: { label: "Tendance nuancée", description: "Ta réponse décrit une stratégie avec des effets qui peuvent varier." },
  exploration: { label: "Point à explorer", description: "Ta réponse décrit une difficulté que tu pourrais observer avec douceur." },
};

export interface ResultInsight extends AnswerInterpretation {
  key: InsightKey;
  title: string;
  prompt: string;
  answer: string;
}

const INSIGHT_SOURCES = [
  { id: "q3", key: "adaptation", title: "Face à l’imprévu" },
  { id: "q4", key: "soutien", title: "Recherche de soutien" },
  { id: "q5", key: "corps", title: "Signaux corporels" },
  { id: "q6", key: "recuperation", title: "Récupération" },
] as const;

export function countAnswered(a: Answers): number {
  return [a.gender, a.age, a.q3, a.q4, a.q5, a.q6, a.scale].filter((v) => v !== null).length;
}

/** Une carte par réponse de contenu ; les questions démographiques n'influencent rien. */
export function computeInsights(a: Answers): ResultInsight[] {
  const insights: ResultInsight[] = [];
  for (const source of INSIGHT_SOURCES) {
    const def = CHOICES[source.id];
    const option = def.options.find((o) => o.key === a[source.id]);
    if (!option) continue;
    insights.push({
      key: source.key,
      title: source.title,
      prompt: def.prompt,
      answer: option.label,
      level: option.level,
      text: option.text,
      action: option.action,
      actionMeta: option.actionMeta,
      ...(option.resource ? { resource: option.resource } : {}),
      ...(option.watchout ? { watchout: option.watchout } : {}),
    });
  }
  if (a.scale !== null) {
    const interpretation = SCALE_INTERPRETATIONS[a.scale];
    const answer = SCALE_LABELS[a.scale - 1];
    if (interpretation && answer) {
      insights.push({
        key: "pensees",
        title: "Pensées du soir",
        prompt: SCALE_PROMPT,
        answer: `${a.scale}/5 · ${answer}`,
        ...interpretation,
      });
    }
  }
  return insights;
}

export function portraitSummary(a: Answers): string {
  const insights = computeInsights(a);
  if (insights.length === 0) return "Aucune réponse de contenu n’a encore été enregistrée.";
  const count = (level: ResultLevel) => insights.filter((i) => i.level === level).length;
  const appuis = count("appui");
  const nuances = count("nuance");
  const explorations = count("exploration");
  return `${insights.length} situation${insights.length > 1 ? "s" : ""} analysée${insights.length > 1 ? "s" : ""} : ${appuis} appui${appuis > 1 ? "s" : ""}, ${nuances} tendance${nuances > 1 ? "s" : ""} nuancée${nuances > 1 ? "s" : ""} et ${explorations} point${explorations > 1 ? "s" : ""} à explorer.`;
}

/** Ces listes reprennent uniquement les formulations associées aux réponses choisies. */
export function strengthsAndWatch(a: Answers) {
  const insights = computeInsights(a);
  return {
    strengths: insights.flatMap((i) => i.resource ? [i.resource] : []),
    watch: insights.flatMap((i) => i.watchout ? [i.watchout] : []),
  };
}

/** Priorise les points à explorer, puis les tendances nuancées, sans score caché. */
export function recommendedActions(a: Answers): { title: string; meta: string }[] {
  const priority: Record<ResultLevel, number> = { exploration: 0, nuance: 1, appui: 2 };
  return computeInsights(a)
    .map((insight, index) => ({ insight, index }))
    .sort((x, y) => priority[x.insight.level] - priority[y.insight.level] || x.index - y.index)
    .slice(0, 3)
    .map(({ insight }) => ({ title: insight.action, meta: insight.actionMeta }));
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
