import Image from "next/image";
import Link from "next/link";
import { DOSSIERS, progression, type StatutDocument } from "@/lib/dossiers";
import pageStyles from "../page.module.css";
import styles from "./page.module.css";

const SECTIONS = [
  { label: "Accueil", href: "/", actif: false },
  { label: "Trouver un financement", href: "/trouver-un-financement", actif: false },
  { label: "Vérifier une opportunité", href: "/verifier-une-opportunite", actif: false },
  { label: "Mon calendrier", href: "/mon-calendrier", actif: false },
  { label: "Mes dossiers", href: null, actif: true },
  { label: "Mes financements", href: "/mes-financements", actif: false },
];

const LIBELLE_STATUT: Record<StatutDocument, string> = {
  pret: "Prêt",
  "a-mettre-a-jour": "À mettre à jour",
  manquant: "Manquant",
};

export default function MesDossiers() {
  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.accent} />
      <header className={pageStyles.entete}>
        <Image className={pageStyles.logo} src="/logo.png" alt="Phénix" width={48} height={41} priority />
        <div>
          <strong>Phénix · Mes dossiers</strong>
          <p className={pageStyles.slogan}>Étapes, pièces et textes de chaque demande.</p>
        </div>
      </header>

      <section className={styles.contenu}>
        {DOSSIERS.map((dossier) => (
          <article key={dossier.titre} className={styles.dossier}>
            <header className={styles.enteteDossier}>
              <div>
                <h2>{dossier.titre}</h2>
                <p className={styles.financeur}>
                  {dossier.financeur} · date limite {dossier.dateLimite}
                </p>
              </div>
              <div className={styles.progressionBloc}>
                <div className={pageStyles.barre}>
                  <div className={pageStyles.barreRemplie} style={{ width: `${progression(dossier)}%` }} />
                </div>
                <span>{progression(dossier)} %</span>
              </div>
            </header>

            <div className={styles.colonnes}>
              <div>
                <h3>Étapes</h3>
                <ul className={styles.etapes}>
                  {dossier.etapes.map((etape) => (
                    <li key={etape.libelle} className={etape.etat === "faite" ? styles.etapeFaite : undefined}>
                      <span className={styles.coche}>{etape.etat === "faite" ? "✅" : "☐"}</span>
                      {etape.libelle}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3>Documents</h3>
                <ul className={styles.documents}>
                  {dossier.documents.map((document) => (
                    <li key={document.nom}>
                      <span>{document.nom}</span>
                      <span className={`${styles.statut} ${styles[document.statut]}`}>
                        {LIBELLE_STATUT[document.statut]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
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
