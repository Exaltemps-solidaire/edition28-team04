export type EtatEtape = "faite" | "a-faire";
export type StatutDocument = "pret" | "a-mettre-a-jour" | "manquant";

export interface Etape {
  libelle: string;
  etat: EtatEtape;
}

export interface Document {
  nom: string;
  statut: StatutDocument;
}

export interface Dossier {
  titre: string;
  financeur: string;
  dateLimite: string;
  etapes: Etape[];
  documents: Document[];
}

// Données d'exemple (fiche "Phénix — Mes financements", section 5 "Dossiers").
export const DOSSIERS: Dossier[] = [
  {
    titre: "Séjour vélo",
    financeur: "Fondation Cap Vélo Solidaire (fictif)",
    dateLimite: "8 janvier 2027",
    etapes: [
      { libelle: "Vérifier les critères", etat: "a-faire" },
      { libelle: "Compléter les documents", etat: "a-faire" },
      { libelle: "Relire le budget prévisionnel", etat: "a-faire" },
      { libelle: "Rédiger la présentation du séjour", etat: "a-faire" },
      { libelle: "Faire relire par le fondateur", etat: "a-faire" },
      { libelle: "Déposer le dossier", etat: "a-faire" },
    ],
    documents: [
      { nom: "Statuts", statut: "pret" },
      { nom: "RIB", statut: "pret" },
      { nom: "Budget prévisionnel du séjour", statut: "a-mettre-a-jour" },
      { nom: "Devis transport et hébergement", statut: "manquant" },
      { nom: "Attestation d'assurance", statut: "manquant" },
    ],
  },
  {
    titre: "Fonctionnement sport 2027",
    financeur: "Département des Bouches-du-Rhône",
    dateLimite: "1er février 2027",
    etapes: [
      { libelle: "Mettre à jour les comptes approuvés", etat: "faite" },
      { libelle: "Assembler les textes de présentation", etat: "a-faire" },
      { libelle: "Budget prévisionnel annuel", etat: "a-faire" },
      { libelle: "Saisie sur le portail du Département", etat: "a-faire" },
    ],
    documents: [
      { nom: "Statuts", statut: "pret" },
      { nom: "RIB", statut: "pret" },
      { nom: "Comptes approuvés", statut: "pret" },
      { nom: "Rapport d'activité et PV d'AG", statut: "a-mettre-a-jour" },
      { nom: "Attestation d'affiliation FFSA", statut: "pret" },
    ],
  },
];

export function progression(dossier: Dossier): number {
  if (dossier.etapes.length === 0) return 0;
  const faites = dossier.etapes.filter((e) => e.etat === "faite").length;
  return Math.round((faites / dossier.etapes.length) * 100);
}

export function basculerEtape(dossier: Dossier, index: number): Dossier {
  return {
    ...dossier,
    etapes: dossier.etapes.map((etape, i) =>
      i === index ? { ...etape, etat: etape.etat === "faite" ? "a-faire" : "faite" } : etape,
    ),
  };
}
