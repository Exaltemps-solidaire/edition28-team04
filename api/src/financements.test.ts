import { describe, expect, it } from "vitest";
import { validerFinancement } from "./financements.ts";

describe("validerFinancement", () => {
  it("accepte une demande valide", () => {
    const resultat = validerFinancement({
      financeur: " Ville d'Aix-en-Provence ",
      projet: "Fonctionnement 2028",
      etape: "depose",
      demande: 5000,
      obtenu: null,
    });
    expect(resultat).toEqual({
      ok: true,
      valeur: {
        financeur: "Ville d'Aix-en-Provence",
        projet: "Fonctionnement 2028",
        etape: "depose",
        demande: 5000,
        obtenu: null,
      },
    });
  });

  it("rejette un financeur vide", () => {
    const resultat = validerFinancement({ financeur: "  ", projet: "X", etape: "depose", demande: 100 });
    expect(resultat.ok).toBe(false);
  });

  it("rejette une étape inconnue", () => {
    const resultat = validerFinancement({ financeur: "X", projet: "Y", etape: "en-cours", demande: 100 });
    expect(resultat.ok).toBe(false);
  });
});
