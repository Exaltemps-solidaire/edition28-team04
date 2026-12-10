export type EtapeDemande = "a-qualifier" | "en-preparation" | "depose" | "accorde";

export interface Demande {
  financeur: string;
  projet: string;
  etape: EtapeDemande;
  demande: number;
  obtenu: number | null;
}

export const OBJECTIF_EUROS = 40000;
export const OBTENU_EUROS = 12000;
export const EN_ATTENTE_EUROS = 3000;
export const EN_PREPARATION_EUROS = 12000;

export function resteAFinancer(objectif: number, obtenu: number): number {
  return Math.max(0, objectif - obtenu);
}
