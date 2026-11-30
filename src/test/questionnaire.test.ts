import { describe, expect, it } from "vitest";
import {
  computeInsights,
  countAnswered,
  EMPTY_ANSWERS,
  portraitSummary,
  recommendedActions,
  strengthsAndWatch,
  TOTAL_QUESTIONS,
} from "@/lib/questionnaire";

describe("questionnaire", () => {
  it("has seven questions", () => {
    expect(TOTAL_QUESTIONS).toBe(7);
  });

  it("does not invent a result when no content question is answered", () => {
    expect(computeInsights(EMPTY_ANSWERS)).toEqual([]);
    expect(portraitSummary(EMPTY_ANSWERS)).toBe("Aucune réponse de contenu n’a encore été enregistrée.");
    expect(recommendedActions(EMPTY_ANSWERS)).toEqual([]);
  });

  it("uses the exact selected answer for the adaptation insight", () => {
    const insights = computeInsights({ ...EMPTY_ANSWERS, q3: "C" });
    expect(insights).toHaveLength(1);
    expect(insights[0]).toMatchObject({
      key: "adaptation",
      level: "exploration",
      answer: "Je me sens dépassé·e et j'ai du mal à repartir.",
      watchout: "Les imprévus peuvent te donner le sentiment d’être dépassé·e",
    });
  });

  it("changes the result when the real answer changes", () => {
    const first = computeInsights({ ...EMPTY_ANSWERS, q4: "A" });
    const second = computeInsights({ ...EMPTY_ANSWERS, q4: "B" });
    expect(first[0]?.level).toBe("appui");
    expect(second[0]?.level).toBe("nuance");
    expect(second[0]?.answer).toBe("Je garde ça pour moi et je gère seul·e.");
  });

  it("does not use gender or age to alter the insights", () => {
    const base = { ...EMPTY_ANSWERS, q3: "A", q4: "C", scale: 4 };
    const withDemographics = { ...base, gender: "f", age: "45 – 59 ans" };
    expect(computeInsights(withDemographics)).toEqual(computeInsights(base));
  });

  it("interprets the selected evening-thoughts scale directly", () => {
    const insights = computeInsights({ ...EMPTY_ANSWERS, scale: 5 });
    expect(insights[0]).toMatchObject({
      key: "pensees",
      level: "exploration",
      answer: "5/5 · Tout à fait",
    });
  });

  it("builds strengths, watch-outs and actions only from selected answers", () => {
    const answers = { ...EMPTY_ANSWERS, q3: "C", q4: "A", q6: "B" };
    expect(strengthsAndWatch(answers).strengths).toEqual([
      "Tu peux t’appuyer sur un proche et mettre des mots sur ce qui pèse",
      "Tu connais les conditions qui t’aident à récupérer : calme, solitude et distance avec les écrans",
    ]);
    expect(strengthsAndWatch(answers).watch).toEqual([
      "Les imprévus peuvent te donner le sentiment d’être dépassé·e",
    ]);
    expect(recommendedActions(answers)[0]?.title).toBe("Réduire le prochain imprévu à une toute petite étape");
  });

  it("counts all seven answered questions, including demographics", () => {
    expect(countAnswered({ ...EMPTY_ANSWERS, gender: "f", age: "18 – 24 ans", scale: 3 })).toBe(3);
  });
});
