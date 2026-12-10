import { describe, expect, it } from "vitest";
import { OPPORTUNITES, filtrerOpportunites } from "./opportunites";

describe("filtrerOpportunites", () => {
  it("trouve les opportunités dont le nom ou l'organisme contient le terme", () => {
    const resultat = filtrerOpportunites(OPPORTUNITES, "vélo");
    expect(resultat).toHaveLength(1);
    expect(resultat[0].nom).toBe("Séjours sportifs inclusifs");
  });

  it("ne renvoie rien quand aucun terme ne correspond", () => {
    expect(filtrerOpportunites(OPPORTUNITES, "zzz")).toHaveLength(0);
  });
});
