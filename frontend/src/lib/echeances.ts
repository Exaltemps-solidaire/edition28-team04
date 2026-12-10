export type TypeEcheance = "cloture" | "limite" | "tache";

export interface Echeance {
  libelle: string;
  date: string; // ISO (yyyy-mm-dd), sert aussi au tri
  type: TypeEcheance;
}

// Données d'exemple (fiche "Phénix — Mes financements") : mêmes dossiers que l'Accueil et l'annuaire.
export const ECHEANCES: Echeance[] = [
  { libelle: "Relire le budget prévisionnel du séjour vélo", date: "2026-12-20", type: "tache" },
  { libelle: "Mettre à jour les comptes approuvés (Fonctionnement sport 2027)", date: "2026-12-22", type: "tache" },
  { libelle: "Clôture : Séjours sportifs inclusifs (Fondation Cap Vélo Solidaire)", date: "2027-01-08", type: "cloture" },
  { libelle: "Date limite : dossier Séjour vélo", date: "2027-01-08", type: "limite" },
  { libelle: "Clôture : Subvention de fonctionnement (CAF des Bouches-du-Rhône)", date: "2027-01-15", type: "cloture" },
  { libelle: "Clôture : Sport fonctionnement général (Département des Bouches-du-Rhône)", date: "2027-02-01", type: "cloture" },
  { libelle: "Date limite : dossier Fonctionnement sport 2027", date: "2027-02-01", type: "limite" },
];

export function trierParDate(echeances: Echeance[]): Echeance[] {
  return [...echeances].sort((a, b) => a.date.localeCompare(b.date));
}
