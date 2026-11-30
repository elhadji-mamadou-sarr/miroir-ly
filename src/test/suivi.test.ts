import { describe, expect, it } from "vitest";
import { renewLevel, renewedTrends, DEMO_ANSWERS } from "@/lib/suivi";
import { buildParcours } from "@/lib/parcours";

describe("suivi des tendances", () => {
  it("monte d'un cran quand les réponses complémentaires sont positives", () => {
    expect(renewLevel("exploration", [1, 1])).toBe("nuance");
  });
  it("descend d'un cran quand elles sont négatives", () => {
    expect(renewLevel("appui", [-1, 0])).toBe("nuance");
  });
  it("ne bouge pas sans réponse ni au-delà des bornes", () => {
    expect(renewLevel("nuance", [])).toBe("nuance");
    expect(renewLevel("appui", [1, 1])).toBe("appui");
  });
  it("renouvelle une seule tendance sans toucher les autres", () => {
    const before = renewedTrends(DEMO_ANSWERS, {});
    const after = renewedTrends(DEMO_ANSWERS, { "pensees-1": 0, "pensees-2": 0 });
    const others = (t: typeof before) => t.filter((x) => x.key !== "pensees").map((x) => x.level);
    expect(others(after)).toEqual(others(before));
    expect(after.find((x) => x.key === "pensees")?.answeredFollowUps).toBe(2);
  });
  it("le parcours commence par les points à explorer", () => {
    const steps = buildParcours(renewedTrends(DEMO_ANSWERS, {}));
    const levels = steps.map((s) => s.trend.level);
    expect(levels.indexOf("exploration")).toBeLessThanOrEqual(levels.lastIndexOf("exploration"));
    expect(levels[0]).not.toBe("appui");
    expect(steps.every((s) => s.conseils.length > 0)).toBe(true);
  });
});
