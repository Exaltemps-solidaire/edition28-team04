"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { OPPORTUNITES, filtrerOpportunites } from "@/lib/opportunites";
import pageStyles from "../page.module.css";
import styles from "./page.module.css";

const SECTIONS = [
  { label: "Accueil", href: "/", actif: false },
  { label: "Trouver un financement", href: null, actif: true },
  { label: "Vérifier une opportunité", href: "/verifier-une-opportunite", actif: false },
  { label: "Mon calendrier", href: "/mon-calendrier", actif: false },
  { label: "Mes dossiers", href: "/mes-dossiers", actif: false },
  { label: "Mes financements", href: "/mes-financements", actif: false },
];

export default function TrouverUnFinancement() {
  const [terme, setTerme] = useState("");
  const resultats = filtrerOpportunites(OPPORTUNITES, terme);

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.accent} />
      <header className={pageStyles.entete}>
        <Image className={pageStyles.logo} src="/logo.png" alt="Phénix" width={48} height={41} priority />
        <div>
          <strong>Phénix · Trouver un financement</strong>
          <p className={pageStyles.slogan}>L&apos;annuaire des financeurs et des appels en cours.</p>
        </div>
      </header>

      <section className={styles.contenu}>
        <input
          className={styles.recherche}
          type="text"
          placeholder="Rechercher : vélo, séjour, matériel, Département…"
          value={terme}
          onChange={(e) => setTerme(e.target.value)}
        />
        <p className={styles.compteur}>
          {resultats.length} opportunité{resultats.length > 1 ? "s" : ""} sur {OPPORTUNITES.length}
        </p>

        <ul className={styles.liste}>
          {resultats.map((o) => (
            <li key={o.nom} className={styles.carte}>
              <div className={styles.carteEntete}>
                <strong>{o.nom}</strong>
                <span className={styles.type}>{o.type}</span>
              </div>
              <p className={styles.organisme}>{o.organisme}</p>
              <p className={styles.details}>
                Jusqu&apos;à {o.montantMax.toLocaleString("fr-FR")} € · clôture {o.cloture}
              </p>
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
