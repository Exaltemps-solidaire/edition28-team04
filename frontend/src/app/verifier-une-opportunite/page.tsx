"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { qualifierOpportunite, type PublicVise, type Territoire, type TypeAide } from "@/lib/scoring";
import pageStyles from "../page.module.css";
import styles from "./page.module.css";

const SECTIONS = [
  { label: "Accueil", href: "/", actif: false },
  { label: "Trouver un financement", href: "/trouver-un-financement", actif: false },
  { label: "Vérifier une opportunité", href: null, actif: true },
  { label: "Mon calendrier", href: "/mon-calendrier", actif: false },
  { label: "Mes dossiers", href: "/mes-dossiers", actif: false },
  { label: "Mes financements", href: "/mes-financements", actif: false },
];

export default function VerifierUneOpportunite() {
  const [publicVise, setPublicVise] = useState<PublicVise>("correspond");
  const [territoire, setTerritoire] = useState<Territoire>("pays-aix");
  const [typeAide, setTypeAide] = useState<TypeAide>("financiere");
  const [resultat, setResultat] = useState<ReturnType<typeof qualifierOpportunite> | null>(null);

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.accent} />
      <header className={pageStyles.entete}>
        <Image className={pageStyles.logo} src="/logo.png" alt="Phénix" width={48} height={41} priority />
        <div>
          <strong>Phénix · Vérifier une opportunité</strong>
          <p className={pageStyles.slogan}>Un score indicatif, jamais une éligibilité affirmée.</p>
        </div>
      </header>

      <section className={styles.contenu}>
        <form
          className={styles.formulaire}
          onSubmit={(evenement) => {
            evenement.preventDefault();
            setResultat(qualifierOpportunite({ publicVise, territoire, typeAide }));
          }}
        >
          <label>
            Public visé par l&apos;appel à projets
            <select value={publicVise} onChange={(e) => setPublicVise(e.target.value as PublicVise)}>
              <option value="correspond">Correspond (handicap mental ou troubles psychiques)</option>
              <option value="partiel">Correspond partiellement</option>
              <option value="autre">Ne correspond pas</option>
            </select>
          </label>

          <label>
            Territoire couvert
            <select value={territoire} onChange={(e) => setTerritoire(e.target.value as Territoire)}>
              <option value="pays-aix">Pays d&apos;Aix / Bouches-du-Rhône</option>
              <option value="paca">Région PACA</option>
              <option value="national">National</option>
              <option value="autre">Autre région</option>
            </select>
          </label>

          <label>
            Type d&apos;aide proposée
            <select value={typeAide} onChange={(e) => setTypeAide(e.target.value as TypeAide)}>
              <option value="financiere">Financière</option>
              <option value="materielle">Matérielle</option>
              <option value="autre">Autre</option>
            </select>
          </label>

          <button type="submit">Vérifier cette opportunité</button>
        </form>

        {resultat && (
          <div className={styles.resultat}>
            <h2>Score indicatif : {resultat.score} %</h2>
            <div className={pageStyles.barre}>
              <div className={pageStyles.barreRemplie} style={{ width: `${resultat.score}%` }} />
            </div>
            <p className={styles.avertissement}>
              Ceci n&apos;est pas une éligibilité confirmée : vérifiez chaque point ci-dessous.
            </p>
            <h3>Points à vérifier</h3>
            <ul>
              {resultat.pointsAVerifier.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        )}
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
