export type EtapeDemande = "a-qualifier" | "en-preparation" | "depose" | "accorde";

export interface FinancementEntree {
  financeur: string;
  projet: string;
  etape: EtapeDemande;
  demande: number;
  obtenu: number | null;
}

const ETAPES_VALIDES: EtapeDemande[] = ["a-qualifier", "en-preparation", "depose", "accorde"];

export type ResultatValidation =
  | { ok: true; valeur: FinancementEntree }
  | { ok: false; erreur: string };

export function validerFinancement(donnees: unknown): ResultatValidation {
  if (typeof donnees !== "object" || donnees === null) {
    return { ok: false, erreur: "corps JSON attendu" };
  }
  const d = donnees as Record<string, unknown>;

  if (typeof d.financeur !== "string" || d.financeur.trim() === "") {
    return { ok: false, erreur: "financeur requis" };
  }
  if (typeof d.projet !== "string" || d.projet.trim() === "") {
    return { ok: false, erreur: "projet requis" };
  }
  if (typeof d.etape !== "string" || !ETAPES_VALIDES.includes(d.etape as EtapeDemande)) {
    return { ok: false, erreur: `étape invalide, attendu : ${ETAPES_VALIDES.join(", ")}` };
  }
  if (typeof d.demande !== "number" || !Number.isFinite(d.demande) || d.demande <= 0) {
    return { ok: false, erreur: "montant demandé invalide" };
  }
  const obtenuBrut = d.obtenu ?? null;
  if (obtenuBrut !== null && (typeof obtenuBrut !== "number" || !Number.isFinite(obtenuBrut))) {
    return { ok: false, erreur: "montant obtenu invalide" };
  }

  return {
    ok: true,
    valeur: {
      financeur: d.financeur.trim(),
      projet: d.projet.trim(),
      etape: d.etape as EtapeDemande,
      demande: d.demande,
      obtenu: obtenuBrut,
    },
  };
}

export interface MiseAJourFinancement {
  etape: EtapeDemande;
  obtenu: number | null;
}

export type ResultatValidationMiseAJour =
  | { ok: true; valeur: MiseAJourFinancement }
  | { ok: false; erreur: string };

export function validerMiseAJourFinancement(donnees: unknown): ResultatValidationMiseAJour {
  if (typeof donnees !== "object" || donnees === null) {
    return { ok: false, erreur: "corps JSON attendu" };
  }
  const d = donnees as Record<string, unknown>;

  if (typeof d.etape !== "string" || !ETAPES_VALIDES.includes(d.etape as EtapeDemande)) {
    return { ok: false, erreur: `étape invalide, attendu : ${ETAPES_VALIDES.join(", ")}` };
  }
  const obtenuBrut = d.obtenu ?? null;
  if (obtenuBrut !== null && (typeof obtenuBrut !== "number" || !Number.isFinite(obtenuBrut))) {
    return { ok: false, erreur: "montant obtenu invalide" };
  }

  return { ok: true, valeur: { etape: d.etape as EtapeDemande, obtenu: obtenuBrut } };
}
