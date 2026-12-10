export function pourcentageObjectif(securiseEuros: number, objectifMinEuros: number): number {
  if (objectifMinEuros <= 0) return 0;
  const pourcentage = (securiseEuros / objectifMinEuros) * 100;
  return Math.min(100, Math.max(0, Math.round(pourcentage)));
}
