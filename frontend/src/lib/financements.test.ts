import { describe, expect, it } from "vitest";
import { resteAFinancer } from "./financements";

describe("resteAFinancer", () => {
  it("calcule l'objectif moins l'obtenu", () => {
    expect(resteAFinancer(40000, 12000)).toBe(28000);
  });

  it("ne descend jamais sous 0, même si l'obtenu dépasse l'objectif", () => {
    expect(resteAFinancer(10000, 15000)).toBe(0);
  });
});
