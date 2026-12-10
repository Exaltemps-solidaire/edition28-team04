import { describe, expect, it } from "vitest";
import { trierParDate, type Echeance } from "./echeances";

describe("trierParDate", () => {
  it("trie les échéances par date croissante, quel que soit leur type", () => {
    const echeances: Echeance[] = [
      { libelle: "Plus tard", date: "2027-02-01", type: "cloture" },
      { libelle: "Plus tôt", date: "2026-12-20", type: "tache" },
    ];

    expect(trierParDate(echeances).map((e) => e.libelle)).toEqual(["Plus tôt", "Plus tard"]);
  });

  it("ne modifie pas le tableau d'origine", () => {
    const echeances: Echeance[] = [
      { libelle: "B", date: "2027-01-01", type: "limite" },
      { libelle: "A", date: "2026-12-01", type: "tache" },
    ];

    trierParDate(echeances);
    expect(echeances[0].libelle).toBe("B");
  });
});
