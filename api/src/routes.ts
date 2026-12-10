// Routage de l'API. Le proxy d'entrée envoie /api/... à ce service sans retirer le préfixe :
// les routes métier se déclarent donc sous /api/v1/... ; /health et /sante restent à la racine
// (port 8081), et ne touchent jamais la base (route 5 du contrat de déployabilité).
import { ajouterFinancement, listerFinancements, mettreAJourFinancement, supprimerFinancement } from "./db.ts";
import { validerFinancement, validerMiseAJourFinancement } from "./financements.ts";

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

  const correspondanceId = chemin.match(/^\/api\/v1\/financements\/(\d+)$/);
  if (methode === "PUT" && correspondanceId) {
    let donnees: unknown;
    try {
      donnees = corpsBrut ? JSON.parse(corpsBrut) : {};
    } catch {
      return { statut: 400, corps: { erreur: "JSON invalide" } };
    }
    const resultat = validerMiseAJourFinancement(donnees);
    if (!resultat.ok) {
      return { statut: 400, corps: { erreur: resultat.erreur } };
    }
    const misAJour = await mettreAJourFinancement(Number(correspondanceId[1]), resultat.valeur);
    if (!misAJour) {
      return { statut: 404, corps: { erreur: "demande introuvable" } };
    }
    return { statut: 200, corps: misAJour };
  }

  if (methode === "DELETE" && correspondanceId) {
    const supprime = await supprimerFinancement(Number(correspondanceId[1]));
    if (!supprime) {
      return { statut: 404, corps: { erreur: "demande introuvable" } };
    }
    return { statut: 204 };
  }

  return { statut: 404 };
}
