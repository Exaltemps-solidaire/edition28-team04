// Connexion au Postgres partagé de la plateforme (voir adr.md, 2026-12-10).
// Pas de tests unitaires ici : logique d'accès aux données, couverte par la validation
// métier de financements.ts et vérifiée manuellement au déploiement (pas d'intégration
// pendant le hackathon, voir CLAUDE.md du projet).
import { Pool } from "pg";
import type { EtapeDemande, FinancementEntree, MiseAJourFinancement } from "./financements.ts";

export interface Financement extends FinancementEntree {
  id: number;
}

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 5432),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

const DEMANDES_EXEMPLE: FinancementEntree[] = [
  { financeur: "Ville d'Aix-en-Provence", projet: "Fonctionnement 2027", etape: "accorde", demande: 8000, obtenu: 6000 },
  { financeur: "Fondation FDJ", projet: "Activités sportives adaptées", etape: "accorde", demande: 5000, obtenu: 4000 },
  { financeur: "Agence nationale du Sport", projet: "Groupe football adapté", etape: "accorde", demande: 3000, obtenu: 2000 },
  { financeur: "CAF des Bouches-du-Rhône", projet: "Sorties familles", etape: "depose", demande: 3000, obtenu: null },
  { financeur: "Département des Bouches-du-Rhône", projet: "Fonctionnement sport 2027", etape: "en-preparation", demande: 7000, obtenu: null },
  { financeur: "Fondation Cap Vélo Solidaire (fictif)", projet: "Séjour vélo", etape: "a-qualifier", demande: 5000, obtenu: null },
];

export async function migrer(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS financements (
      id SERIAL PRIMARY KEY,
      financeur TEXT NOT NULL,
      projet TEXT NOT NULL,
      etape TEXT NOT NULL,
      demande NUMERIC NOT NULL,
      obtenu NUMERIC,
      cree_le TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);

  const { rows } = await pool.query<{ total: string }>("SELECT count(*)::text AS total FROM financements");
  if (Number(rows[0].total) === 0) {
    for (const d of DEMANDES_EXEMPLE) {
      await ajouterFinancement(d);
    }
  }
}

function ligneVersFinancement(ligne: {
  id: number;
  financeur: string;
  projet: string;
  etape: string;
  demande: string;
  obtenu: string | null;
}): Financement {
  return {
    id: ligne.id,
    financeur: ligne.financeur,
    projet: ligne.projet,
    etape: ligne.etape as EtapeDemande,
    demande: Number(ligne.demande),
    obtenu: ligne.obtenu === null ? null : Number(ligne.obtenu),
  };
}

export async function listerFinancements(): Promise<Financement[]> {
  const { rows } = await pool.query(
    "SELECT id, financeur, projet, etape, demande, obtenu FROM financements ORDER BY cree_le ASC, id ASC",
  );
  return rows.map(ligneVersFinancement);
}

export async function ajouterFinancement(f: FinancementEntree): Promise<Financement> {
  const { rows } = await pool.query(
    `INSERT INTO financements (financeur, projet, etape, demande, obtenu)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, financeur, projet, etape, demande, obtenu`,
    [f.financeur, f.projet, f.etape, f.demande, f.obtenu],
  );
  return ligneVersFinancement(rows[0]);
}

export async function mettreAJourFinancement(id: number, f: MiseAJourFinancement): Promise<Financement | null> {
  const { rows } = await pool.query(
    `UPDATE financements SET etape = $1, obtenu = $2 WHERE id = $3
     RETURNING id, financeur, projet, etape, demande, obtenu`,
    [f.etape, f.obtenu, id],
  );
  return rows.length === 0 ? null : ligneVersFinancement(rows[0]);
}

export async function supprimerFinancement(id: number): Promise<boolean> {
  const { rowCount } = await pool.query("DELETE FROM financements WHERE id = $1", [id]);
  return (rowCount ?? 0) > 0;
}
