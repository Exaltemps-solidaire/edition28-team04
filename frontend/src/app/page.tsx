import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { pourcentageObjectif } from "@/lib/objectif";

const SECTIONS = [
  { label: "Accueil", href: null, actif: true },
  { label: "Trouver un financement", href: "/trouver-un-financement", actif: false },
  { label: "Vérifier une opportunité", href: "/verifier-une-opportunite", actif: false },
  { label: "Mon calendrier", href: "/mon-calendrier", actif: false },
  { label: "Mes dossiers", href: "/mes-dossiers", actif: false },
  { label: "Mes financements", href: "/mes-financements", actif: false },
];

// Libellés des actions rapides proposées à l'accueil (itération 2) : pas encore de lien fonctionnel.
const ACTIONS_RAPIDES = [
  "Trouver un financement",
  "Vérifier mon éligibilité",
  "Préparer un dossier",
  "Voir mes échéances",
  "Suivre mes demandes",
  "Consulter mes résultats",
];

// Données d'exemple (itération 2, fiche eXalTemps) : aucune donnée réelle de financeur ni de personne accompagnée.
const PROCHAINES_ACTIONS = [
  { texte: "Vérifier les critères du financement séjour vélo", delai: "Aujourd'hui" },
  { texte: "Compléter les documents du dossier", delai: "Dans 5 jours" },
  { texte: "Relire le budget prévisionnel", delai: "Dans 10 jours" },
];

const SECURISE_EUROS = 12000;
const OBJECTIF_EUROS = 40000;

export default function Accueil() {
  const pourcentage = pourcentageObjectif(SECURISE_EUROS, OBJECTIF_EUROS);

  return (
    <div className={styles.page}>
      <div className={styles.accent} />
      <header className={styles.entete}>
        <Image className={styles.logo} src="/logo.png" alt="Phénix" width={48} height={41} priority />
        <div>
          <strong>Phénix · Mes financements</strong>
          <p className={styles.slogan}>Phénix, déploie tes ailes !</p>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroTexte}>
          <h1>Bonjour, que souhaitez-vous faire aujourd&apos;hui ?</h1>
          <ul className={styles.actionsRapides}>
            {ACTIONS_RAPIDES.map((action) => (
              <li key={action}>{action}</li>
            ))}
          </ul>

          <h2 className={styles.titreProchainesActions}>Mes prochaines actions</h2>
          <ul className={styles.prochainesActions}>
            {PROCHAINES_ACTIONS.map((action) => (
              <li key={action.texte}>
                <span>{action.texte}</span>
                <span className={styles.delai}>{action.delai}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.carte}>
          <h2>Mon objectif de financement annuel</h2>
          <p className={styles.montant}>
            {SECURISE_EUROS.toLocaleString("fr-FR")} € sur {OBJECTIF_EUROS.toLocaleString("fr-FR")} €
          </p>
          <div className={styles.barre}>
            <div className={styles.barreRemplie} style={{ width: `${pourcentage}%` }} />
          </div>
          <p className={styles.detailCarte}>
            {pourcentage} % de l&apos;objectif atteint — données fictives de démonstration.
          </p>
        </div>
      </section>

      <nav className={styles.nav}>
        {SECTIONS.map((section) =>
          section.href ? (
            <Link
              key={section.label}
              href={section.href}
              className={`${styles.navLien} ${section.actif ? styles.navActif : ""}`}
            >
              {section.label}
            </Link>
          ) : (
            <span
              key={section.label}
              className={`${styles.navLien} ${section.actif ? styles.navActif : ""}`}
            >
              {section.label}
            </span>
          ),
        )}
      </nav>
    </div>
  );
}
