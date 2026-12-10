// Routage de l'API. Le proxy d'entrée envoie /api/... à ce service sans retirer le préfixe :
// les routes métier se déclarent donc sous /api/v1/... ; /health et /sante restent à la racine
// (port 8081), et ne touchent jamais la base (route 5 du contrat de déployabilité).
import { ajouterFinancement, listerFinancements } from "./db.ts";
import { validerFinancement } from "./financements.ts";

export type Reponse = { statut: number; corps?: unknown };

export async function router(methode: string, url: string, corpsBrut?: string): Promise<Reponse> {
  const chemin = new URL(url, "http://api").pathname;

  if (methode === "GET" && (chemin === "/health" || chemin === "/sante")) {
    return { statut: 200, corps: { status: "ok" } };
  }

  if (methode === "GET" && chemin === "/api/v1/financements") {
    return { statut: 200, corps: await listerFinancements() };
  }

  if (methode === "POST" && chemin === "/api/v1/financements") {
    let donnees: unknown;
    try {
      donnees = corpsBrut ? JSON.parse(corpsBrut) : {};
    } catch {
      return { statut: 400, corps: { erreur: "JSON invalide" } };
    }
    const resultat = validerFinancement(donnees);
    if (!resultat.ok) {
      return { statut: 400, corps: { erreur: resultat.erreur } };
    }
    const cree = await ajouterFinancement(resultat.valeur);
    return { statut: 201, corps: cree };
  }

  return { statut: 404 };
}
