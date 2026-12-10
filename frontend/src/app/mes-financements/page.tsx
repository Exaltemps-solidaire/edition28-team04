import Image from "next/image";
import Link from "next/link";
import {
  DEMANDES,
  EN_ATTENTE_EUROS,
  EN_PREPARATION_EUROS,
  OBJECTIF_EUROS,
  OBTENU_EUROS,
  resteAFinancer,
  type EtapeDemande,
} from "@/lib/financements";
import pageStyles from "../page.module.css";
import styles from "./page.module.css";

const SECTIONS = [
  { label: "Accueil", href: "/", actif: false },
  { label: "Trouver un financement", href: "/trouver-un-financement", actif: false },
  { label: "Vérifier une opportunité", href: "/verifier-une-opportunite", actif: false },
  { label: "Mon calendrier", href: "/mon-calendrier", actif: false },
  { label: "Mes dossiers", href: "/mes-dossiers", actif: false },
  { label: "Mes financements", href: null, actif: true },
];

const LIBELLE_ETAPE: Record<EtapeDemande, string> = {
  "a-qualifier": "À qualifier",
  "en-preparation": "En préparation",
  depose: "Déposé",
  accorde: "Accordé",
};

function euros(montant: number): string {
  return `${montant.toLocaleString("fr-FR")} €`;
}

export default function MesFinancements() {
  const reste = resteAFinancer(OBJECTIF_EUROS, OBTENU_EUROS);

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.accent} />
      <header className={pageStyles.entete}>
        <Image className={pageStyles.logo} src="/logo.png" alt="Phénix" width={48} height={41} priority />
        <div>
          <strong>Phénix · Mes financements</strong>
          <p className={pageStyles.slogan}>Ce que nous avons demandé, obtenu, et ce qu&apos;il reste à trouver.</p>
        </div>
      </header>

      <section className={styles.contenu}>
        <div className={styles.indicateurs}>
          <div className={styles.indicateur}>
            <span className={styles.montant}>{euros(OBJECTIF_EUROS)}</span>
            <span className={styles.libelleIndicateur}>Objectif 2027</span>
          </div>
          <div className={styles.indicateur}>
            <span className={styles.montant}>{euros(OBTENU_EUROS)}</span>
            <span className={styles.libelleIndicateur}>Obtenu</span>
          </div>
          <div className={styles.indicateur}>
            <span className={styles.montant}>{euros(EN_ATTENTE_EUROS)}</span>
            <span className={styles.libelleIndicateur}>En attente de réponse</span>
          </div>
          <div className={styles.indicateur}>
            <span className={styles.montant}>{euros(EN_PREPARATION_EUROS)}</span>
            <span className={styles.libelleIndicateur}>En préparation ou à qualifier</span>
          </div>
          <div className={styles.indicateur}>
            <span className={styles.montant}>{euros(reste)}</span>
            <span className={styles.libelleIndicateur}>Reste à financer</span>
          </div>
        </div>

        <h2 className={styles.titreTableau}>Toutes les demandes</h2>
        <table className={styles.tableau}>
          <thead>
            <tr>
              <th>Financeur</th>
              <th>Projet</th>
              <th>Étape</th>
              <th>Demandé</th>
              <th>Obtenu</th>
            </tr>
          </thead>
          <tbody>
            {DEMANDES.map((demande) => (
              <tr key={`${demande.financeur}-${demande.projet}`}>
                <td>{demande.financeur}</td>
                <td>{demande.projet}</td>
                <td>
                  <span className={`${styles.etape} ${styles[demande.etape]}`}>{LIBELLE_ETAPE[demande.etape]}</span>
                </td>
                <td>{euros(demande.demande)}</td>
                <td>{demande.obtenu !== null ? euros(demande.obtenu) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <nav className={pageStyles.nav}>
        {SECTIONS.map((section) =>
          section.href ? (
            <Link
              key={section.label}
              href={section.href}
              className={`${pageStyles.navLien} ${section.actif ? pageStyles.navActif : ""}`}
            >
              {section.label}
            </Link>
          ) : (
            <span
              key={section.label}
              className={`${pageStyles.navLien} ${section.actif ? pageStyles.navActif : ""}`}
            >
              {section.label}
            </span>
          ),
        )}
      </nav>
    </div>
  );
}
