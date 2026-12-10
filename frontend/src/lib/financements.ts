export type EtapeDemande = "a-qualifier" | "en-preparation" | "depose" | "accorde";

export interface Demande {
  financeur: string;
  projet: string;
  etape: EtapeDemande;
  demande: number;
  obtenu: number | null;
}

// Données d'exemple (fiche "Phénix — Mes financements", section 5 "Demandes").
export const DEMANDES: Demande[] = [
  { financeur: "Ville d'Aix-en-Provence", projet: "Fonctionnement 2027", etape: "accorde", demande: 8000, obtenu: 6000 },
  { financeur: "Fondation FDJ", projet: "Activités sportives adaptées", etape: "accorde", demande: 5000, obtenu: 4000 },
  { financeur: "Agence nationale du Sport", projet: "Groupe football adapté", etape: "accorde", demande: 3000, obtenu: 2000 },
  { financeur: "CAF des Bouches-du-Rhône", projet: "Sorties familles", etape: "depose", demande: 3000, obtenu: null },
  { financeur: "Département des Bouches-du-Rhône", projet: "Fonctionnement sport 2027", etape: "en-preparation", demande: 7000, obtenu: null },
  { financeur: "Fondation Cap Vélo Solidaire (fictif)", projet: "Séjour vélo", etape: "a-qualifier", demande: 5000, obtenu: null },
];

export const OBJECTIF_EUROS = 40000;
export const OBTENU_EUROS = 12000;
export const EN_ATTENTE_EUROS = 3000;
export const EN_PREPARATION_EUROS = 12000;

export function resteAFinancer(objectif: number, obtenu: number): number {
  return Math.max(0, objectif - obtenu);
}
