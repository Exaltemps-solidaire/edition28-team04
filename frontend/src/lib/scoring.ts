// Scoring en dur (pas d'IA) : un score indicatif et des points à vérifier, jamais une éligibilité affirmée.

export type PublicVise = "correspond" | "partiel" | "autre";
export type Territoire = "pays-aix" | "paca" | "national" | "autre";
export type TypeAide = "financiere" | "materielle" | "autre";

export interface QualificationInput {
  publicVise: PublicVise;
  territoire: Territoire;
  typeAide: TypeAide;
}

export interface ResultatQualification {
  score: number;
  pointsAVerifier: string[];
}

export function qualifierOpportunite({
  publicVise,
  territoire,
  typeAide,
}: QualificationInput): ResultatQualification {
  let score = 0;
  const pointsAVerifier: string[] = [];

  if (publicVise === "correspond") {
    score += 50;
  } else if (publicVise === "partiel") {
    score += 25;
    pointsAVerifier.push(
      "Le public visé ne correspond que partiellement au profil de Phénix (handicap mental ou troubles psychiques) : à vérifier en priorité.",
    );
  } else {
    pointsAVerifier.push(
      "Le public visé ne semble pas correspondre au profil de Phénix : point bloquant à vérifier en priorité.",
    );
  }

  if (territoire === "pays-aix") {
    score += 30;
  } else if (territoire === "paca") {
    score += 20;
  } else if (territoire === "national") {
    score += 10;
    pointsAVerifier.push(
      "Financement national : vérifier si une implantation locale ou le parrainage d'un salarié est exigé.",
    );
  } else {
    pointsAVerifier.push(
      "Le territoire ne couvre pas le Pays d'Aix : point bloquant à vérifier en priorité.",
    );
  }

  if (typeAide === "financiere" || typeAide === "materielle") {
    score += 20;
  } else {
    pointsAVerifier.push("Le type d'aide n'est ni financier ni matériel : à clarifier avec le financeur.");
  }

  pointsAVerifier.push("Vérifier systématiquement les critères, montants et dates sur la source officielle du financeur.");

  return { score, pointsAVerifier };
}
