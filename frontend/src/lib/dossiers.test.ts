import { describe, expect, it } from "vitest";
import { progression, type Dossier } from "./dossiers";

describe("progression", () => {
  it("renvoie 0 % quand aucune étape n'est faite", () => {
    const dossier: Dossier = {
      titre: "Test",
      financeur: "Test",
      dateLimite: "demain",
      etapes: [
        { libelle: "a", etat: "a-faire" },
        { libelle: "b", etat: "a-faire" },
      ],
      documents: [],
    };
    expect(progression(dossier)).toBe(0);
  });

  it("calcule le pourcentage d'étapes faites", () => {
    const dossier: Dossier = {
      titre: "Test",
      financeur: "Test",
      dateLimite: "demain",
      etapes: [
        { libelle: "a", etat: "faite" },
        { libelle: "b", etat: "a-faire" },
        { libelle: "c", etat: "a-faire" },
        { libelle: "d", etat: "a-faire" },
      ],
      documents: [],
    };
    expect(progression(dossier)).toBe(25);
  });
});
