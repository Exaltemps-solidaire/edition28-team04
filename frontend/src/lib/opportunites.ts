export interface Opportunite {
  nom: string;
  organisme: string;
  type: "Public" | "Fondation" | "Entreprise";
  montantMax: number;
  cloture: string;
}

// Données d'exemple (fiche "Phénix — Mes financements", section 5) : organismes fictifs marqués comme tels.
export const OPPORTUNITES: Opportunite[] = [
  { nom: "Séjours sportifs inclusifs", organisme: "Fondation Cap Vélo Solidaire (fictif)", type: "Fondation", montantMax: 5000, cloture: "8 janv. 2027" },
  { nom: "Sport : fonctionnement général ou projet spécifique", organisme: "Département des Bouches-du-Rhône", type: "Public", montantMax: 8000, cloture: "1er févr. 2027" },
  { nom: "FDVA 2 : projets innovants", organisme: "État, service départemental (SDJES 13)", type: "Public", montantMax: 6000, cloture: "12 févr. 2027 (estimée)" },
  { nom: "Subvention de fonctionnement", organisme: "CAF des Bouches-du-Rhône", type: "Public", montantMax: 4000, cloture: "15 janv. 2027" },
  { nom: "Projet sportif fédéral (PSF)", organisme: "Agence nationale du Sport, via la FFSA", type: "Public", montantMax: 4000, cloture: "5 mai 2027 (estimée)" },
  { nom: "Matériel sportif adapté", organisme: "Fondation d'entreprise Horizon Sud (fictif)", type: "Entreprise", montantMax: 3000, cloture: "mars 2027" },
  { nom: "Activité physique et santé mentale", organisme: "Fonds régional Mieux-Être (fictif)", type: "Fondation", montantMax: 7000, cloture: "févr. 2027" },
  { nom: "Subvention de fonctionnement 2028", organisme: "Ville d'Aix-en-Provence", type: "Public", montantMax: 8000, cloture: "30 nov. 2027" },
];

export function filtrerOpportunites(opportunites: Opportunite[], terme: string): Opportunite[] {
  const recherche = terme.trim().toLowerCase();
  if (!recherche) return opportunites;
  return opportunites.filter(
    (o) => o.nom.toLowerCase().includes(recherche) || o.organisme.toLowerCase().includes(recherche),
  );
}
