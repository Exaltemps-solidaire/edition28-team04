import Image from "next/image";
import styles from "./page.module.css";
import { pourcentageObjectif } from "@/lib/objectif";

const SECTIONS = [
  { label: "Tableau de bord", actif: true },
  { label: "Qualifier un appel", actif: false },
  { label: "Financeurs", actif: false },
  { label: "Rétroplanning", actif: false },
  { label: "Blocs de texte", actif: false },
  { label: "Kit de pièces", actif: false },
];

// Données d'exemple : aucune donnée réelle de financeur ni de personne accompagnée (itération 1).
const SECURISE_EUROS = 0;
const OBJECTIF_MIN_EUROS = 35000;
const OBJECTIF_MAX_EUROS = 40000;

export default function TableauDeBord() {
  const pourcentage = pourcentageObjectif(SECURISE_EUROS, OBJECTIF_MIN_EUROS);

  return (
    <div className={styles.page}>
      <div className={styles.accent} />
      <header className={styles.entete}>
        <Image className={styles.logo} src="/logo.png" alt="Phénix" width={48} height={41} priority />
        <div>
          <strong>Phénix · Envol</strong>
          <p className={styles.slogan}>Phénix, déploie tes ailes !</p>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroTexte}>
          <h1>Moins d&apos;heures à chercher, plus de dossiers déposés</h1>
          <p>
            La base partagée des financeurs, un test d&apos;éligibilité en 2 minutes, le
            rétroplanning de l&apos;année et les textes déjà rédigés, au même endroit.
          </p>
        </div>

        <div className={styles.carte}>
          <h2>Objectif financements complémentaires 2027</h2>
          <p className={styles.montant}>
            {SECURISE_EUROS.toLocaleString("fr-FR")} € sécurisés sur {OBJECTIF_MIN_EUROS / 1000}–
            {OBJECTIF_MAX_EUROS / 1000} k€
          </p>
          <div className={styles.barre}>
            <div className={styles.barreRemplie} style={{ width: `${pourcentage}%` }} />
          </div>
          <p className={styles.detailCarte}>
            Il manque {(OBJECTIF_MIN_EUROS - SECURISE_EUROS).toLocaleString("fr-FR")} € de demandes
            pour viser {OBJECTIF_MIN_EUROS / 1000} k€.
          </p>
        </div>
      </section>

      <nav className={styles.nav}>
        {SECTIONS.map((section) => (
          <span
            key={section.label}
            className={`${styles.navLien} ${section.actif ? styles.navActif : ""}`}
          >
            {section.label}
          </span>
        ))}
      </nav>
    </div>
  );
}
