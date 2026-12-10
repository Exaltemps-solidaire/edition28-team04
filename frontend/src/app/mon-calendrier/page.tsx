import Image from "next/image";
import Link from "next/link";
import { ECHEANCES, trierParDate, type TypeEcheance } from "@/lib/echeances";
import pageStyles from "../page.module.css";
import styles from "./page.module.css";

const SECTIONS = [
  { label: "Accueil", href: "/", actif: false },
  { label: "Trouver un financement", href: "/trouver-un-financement", actif: false },
  { label: "Vérifier une opportunité", href: "/verifier-une-opportunite", actif: false },
  { label: "Mon calendrier", href: null, actif: true },
  { label: "Mes dossiers", href: "/mes-dossiers", actif: false },
  { label: "Mes financements", href: "/mes-financements", actif: false },
];

const LIBELLE_TYPE: Record<TypeEcheance, string> = {
  cloture: "Clôture d'un appel",
  limite: "Date limite d'un dossier",
  tache: "Tâche",
};

export default function MonCalendrier() {
  const echeances = trierParDate(ECHEANCES);

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.accent} />
      <header className={pageStyles.entete}>
        <Image className={pageStyles.logo} src="/logo.png" alt="Phénix" width={48} height={41} priority />
        <div>
          <strong>Phénix · Mon calendrier</strong>
          <p className={pageStyles.slogan}>Clôtures, dates limites et tâches, dans l&apos;ordre.</p>
        </div>
      </header>

      <section className={styles.contenu}>
        <ul className={styles.legende}>
          <li>
            <span className={`${styles.pastille} ${styles.cloture}`} /> Clôture d&apos;un appel
          </li>
          <li>
            <span className={`${styles.pastille} ${styles.limite}`} /> Date limite d&apos;un dossier
          </li>
          <li>
            <span className={`${styles.pastille} ${styles.tache}`} /> Tâche
          </li>
        </ul>

        <ul className={styles.liste}>
          {echeances.map((echeance) => (
            <li key={echeance.libelle} className={styles.ligne}>
              <span className={`${styles.pastille} ${styles[echeance.type]}`} title={LIBELLE_TYPE[echeance.type]} />
              <span className={styles.libelle}>{echeance.libelle}</span>
              <span className={styles.date}>
                {new Date(echeance.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </li>
          ))}
        </ul>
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
