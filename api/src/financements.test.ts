import { describe, expect, it } from "vitest";
import { validerFinancement, validerMiseAJourFinancement } from "./financements.ts";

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

describe("validerMiseAJourFinancement", () => {
  it("accepte une étape et un montant obtenu valides", () => {
    const resultat = validerMiseAJourFinancement({ etape: "accorde", obtenu: 4000 });
    expect(resultat).toEqual({ ok: true, valeur: { etape: "accorde", obtenu: 4000 } });
  });

  it("accepte un montant obtenu absent (null)", () => {
    const resultat = validerMiseAJourFinancement({ etape: "depose" });
    expect(resultat).toEqual({ ok: true, valeur: { etape: "depose", obtenu: null } });
  });

  it("rejette une étape inconnue", () => {
    const resultat = validerMiseAJourFinancement({ etape: "en-cours", obtenu: 100 });
    expect(resultat.ok).toBe(false);
  });
});
