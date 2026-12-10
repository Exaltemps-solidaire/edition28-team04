import { describe, expect, it } from "vitest";
import { qualifierOpportunite } from "./scoring";

describe("qualifierOpportunite", () => {
  it("donne un score élevé, sans point bloquant, pour un cas favorable", () => {
    const resultat = qualifierOpportunite({
      publicVise: "correspond",
      territoire: "pays-aix",
      typeAide: "financiere",
    });

    expect(resultat.score).toBe(100);
    expect(resultat.pointsAVerifier.some((p) => p.includes("bloquant"))).toBe(false);
  });

  it("donne un score bas avec les raisons, pour un cas hors critères", () => {
    const resultat = qualifierOpportunite({
      publicVise: "autre",
      territoire: "autre",
      typeAide: "autre",
    });

    expect(resultat.score).toBe(0);
    expect(resultat.pointsAVerifier.filter((p) => p.includes("bloquant"))).toHaveLength(2);
  });

  it("donne un score intermédiaire pour un cas limite (public partiel, portée nationale)", () => {
    const resultat = qualifierOpportunite({
      publicVise: "partiel",
      territoire: "national",
      typeAide: "materielle",
    });

    expect(resultat.score).toBe(55);
    expect(resultat.pointsAVerifier.length).toBeGreaterThan(1);
  });
});
