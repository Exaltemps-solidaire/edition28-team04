import { describe, expect, it } from "vitest";
import { router } from "./routes.ts";

describe("router", () => {
  it("répond 200 sur les deux routes de santé, sans toucher la base", async () => {
    expect((await router("GET", "/health")).statut).toBe(200);
    expect((await router("GET", "/sante?x=1")).statut).toBe(200);
  });

  it("répond 404 sur une route inconnue ou une méthode non prévue", async () => {
    expect((await router("GET", "/api/v1/inconnue")).statut).toBe(404);
    expect((await router("POST", "/health")).statut).toBe(404);
  });

  it("répond 400 sur un POST /api/v1/financements avec un corps invalide", async () => {
    const reponse = await router("POST", "/api/v1/financements", JSON.stringify({ financeur: "" }));
    expect(reponse.statut).toBe(400);
  });
});
