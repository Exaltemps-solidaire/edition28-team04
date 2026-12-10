import { describe, expect, it } from "vitest";
import { pourcentageObjectif } from "./objectif";

describe("pourcentageObjectif", () => {
  it("vaut 0 % quand rien n'est sécurisé", () => {
    expect(pourcentageObjectif(0, 35000)).toBe(0);
  });

  it("calcule le pourcentage du montant sécurisé sur l'objectif", () => {
    expect(pourcentageObjectif(17500, 35000)).toBe(50);
  });

  it("se plafonne à 100 % si le montant sécurisé dépasse l'objectif", () => {
    expect(pourcentageObjectif(40000, 35000)).toBe(100);
  });

  it("calcule 30 % pour l'exemple de l'Accueil (12 000 € sur 40 000 €)", () => {
    expect(pourcentageObjectif(12000, 40000)).toBe(30);
  });
});
