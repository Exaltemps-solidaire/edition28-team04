import { describe, expect, it } from "vitest";
import { basculerEtape, progression, type Dossier } from "./dossiers";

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

describe("basculerEtape", () => {
  const dossier: Dossier = {
    titre: "Test",
    financeur: "Test",
    dateLimite: "demain",
    etapes: [
      { libelle: "a", etat: "a-faire" },
      { libelle: "b", etat: "faite" },
    ],
    documents: [],
  };

  it("bascule une étape à faire vers faite sans toucher les autres", () => {
    const resultat = basculerEtape(dossier, 0);
    expect(resultat.etapes[0].etat).toBe("faite");
    expect(resultat.etapes[1].etat).toBe("faite");
  });

  it("bascule une étape faite vers à faire", () => {
    const resultat = basculerEtape(dossier, 1);
    expect(resultat.etapes[1].etat).toBe("a-faire");
    expect(resultat.etapes[0].etat).toBe("a-faire");
  });
});
