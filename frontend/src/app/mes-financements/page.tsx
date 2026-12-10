"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  EN_ATTENTE_EUROS,
  EN_PREPARATION_EUROS,
  OBJECTIF_EUROS,
  OBTENU_EUROS,
  resteAFinancer,
  type Demande,
  type EtapeDemande,
} from "@/lib/financements";
import pageStyles from "../page.module.css";
import styles from "./page.module.css";

interface DemandeApi extends Demande {
  id: number;
}

const ETAPES: EtapeDemande[] = ["a-qualifier", "en-preparation", "depose", "accorde"];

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
  const [demandes, setDemandes] = useState<DemandeApi[] | null>(null);
  const [erreurChargement, setErreurChargement] = useState<string | null>(null);
  const [erreurEnvoi, setErreurEnvoi] = useState<string | null>(null);
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [financeur, setFinanceur] = useState("");
  const [projet, setProjet] = useState("");
  const [etape, setEtape] = useState<EtapeDemande>("a-qualifier");
  const [montant, setMontant] = useState("");
  const [enEdition, setEnEdition] = useState<number | null>(null);
  const [etapeEdition, setEtapeEdition] = useState<EtapeDemande>("a-qualifier");
  const [obtenuEdition, setObtenuEdition] = useState("");
  const [erreurEdition, setErreurEdition] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/v1/financements")
      .then((reponse) => {
        if (!reponse.ok) throw new Error("réponse non 200");
        return reponse.json() as Promise<DemandeApi[]>;
      })
      .then(setDemandes)
      .catch(() => setErreurChargement("Impossible de charger les demandes depuis l'API."));
  }, []);

  async function ajouterDemande(evenement: FormEvent) {
    evenement.preventDefault();
    setErreurEnvoi(null);
    setEnvoiEnCours(true);
    try {
      const reponse = await fetch("/api/v1/financements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ financeur, projet, etape, demande: Number(montant) }),
      });
      const corps = await reponse.json();
      if (!reponse.ok) {
        setErreurEnvoi(corps.erreur ?? "La demande n'a pas pu être créée.");
        return;
      }
      setDemandes((actuel) => [...(actuel ?? []), corps as DemandeApi]);
      setFinanceur("");
      setProjet("");
      setEtape("a-qualifier");
      setMontant("");
    } catch {
      setErreurEnvoi("Impossible de joindre l'API.");
    } finally {
      setEnvoiEnCours(false);
    }
  }

  function demarrerEdition(demande: DemandeApi) {
    setEnEdition(demande.id);
    setEtapeEdition(demande.etape);
    setObtenuEdition(demande.obtenu !== null ? String(demande.obtenu) : "");
    setErreurEdition(null);
  }

  async function enregistrerEdition(id: number) {
    setErreurEdition(null);
    try {
      const reponse = await fetch(`/api/v1/financements/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          etape: etapeEdition,
          obtenu: obtenuEdition === "" ? null : Number(obtenuEdition),
        }),
      });
      const corps = await reponse.json();
      if (!reponse.ok) {
        setErreurEdition(corps.erreur ?? "La demande n'a pas pu être modifiée.");
        return;
      }
      setDemandes((actuel) => (actuel ?? []).map((d) => (d.id === id ? (corps as DemandeApi) : d)));
      setEnEdition(null);
    } catch {
      setErreurEdition("Impossible de joindre l'API.");
    }
  }

  async function supprimerDemande(id: number) {
    if (!window.confirm("Supprimer définitivement cette demande ?")) return;
    setErreurEdition(null);
    try {
      const reponse = await fetch(`/api/v1/financements/${id}`, { method: "DELETE" });
      if (!reponse.ok) {
        const corps = await reponse.json().catch(() => null);
        setErreurEdition(corps?.erreur ?? "La demande n'a pas pu être supprimée.");
        return;
      }
      setDemandes((actuel) => (actuel ?? []).filter((d) => d.id !== id));
    } catch {
      setErreurEdition("Impossible de joindre l'API.");
    }
  }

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

        <h2 className={styles.titreTableau}>Ajouter une demande</h2>
        <form className={styles.formulaire} onSubmit={ajouterDemande}>
          <input
            className={styles.champ}
            placeholder="Financeur"
            value={financeur}
            onChange={(e) => setFinanceur(e.target.value)}
            required
          />
          <input
            className={styles.champ}
            placeholder="Projet"
            value={projet}
            onChange={(e) => setProjet(e.target.value)}
            required
          />
          <select className={styles.champ} value={etape} onChange={(e) => setEtape(e.target.value as EtapeDemande)}>
            {ETAPES.map((e) => (
              <option key={e} value={e}>
                {LIBELLE_ETAPE[e]}
              </option>
            ))}
          </select>
          <input
            className={styles.champ}
            type="number"
            min="1"
            step="100"
            placeholder="Montant demandé (€)"
            value={montant}
            onChange={(e) => setMontant(e.target.value)}
            required
          />
          <button className={styles.bouton} type="submit" disabled={envoiEnCours}>
            {envoiEnCours ? "Envoi…" : "Ajouter"}
          </button>
        </form>
        {erreurEnvoi && <p className={styles.erreur}>{erreurEnvoi}</p>}

        <h2 className={styles.titreTableau}>Toutes les demandes</h2>
        {erreurChargement && <p className={styles.erreur}>{erreurChargement}</p>}
        {erreurEdition && <p className={styles.erreur}>{erreurEdition}</p>}
        <table className={styles.tableau}>
          <thead>
            <tr>
              <th>Financeur</th>
              <th>Projet</th>
              <th>Étape</th>
              <th>Demandé</th>
              <th>Obtenu</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {(demandes ?? []).map((demande) =>
              enEdition === demande.id ? (
                <tr key={demande.id}>
                  <td>{demande.financeur}</td>
                  <td>{demande.projet}</td>
                  <td>
                    <select
                      className={styles.champ}
                      value={etapeEdition}
                      onChange={(e) => setEtapeEdition(e.target.value as EtapeDemande)}
                    >
                      {ETAPES.map((e) => (
                        <option key={e} value={e}>
                          {LIBELLE_ETAPE[e]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>{euros(demande.demande)}</td>
                  <td>
                    <input
                      className={styles.champ}
                      type="number"
                      min="0"
                      step="100"
                      placeholder="Montant obtenu (€)"
                      value={obtenuEdition}
                      onChange={(e) => setObtenuEdition(e.target.value)}
                    />
                  </td>
                  <td>
                    <button className={styles.bouton} type="button" onClick={() => enregistrerEdition(demande.id)}>
                      Enregistrer
                    </button>
                    <button className={styles.bouton} type="button" onClick={() => setEnEdition(null)}>
                      Annuler
                    </button>
                  </td>
                </tr>
              ) : (
                <tr key={demande.id}>
                  <td>{demande.financeur}</td>
                  <td>{demande.projet}</td>
                  <td>
                    <span className={`${styles.etape} ${styles[demande.etape]}`}>{LIBELLE_ETAPE[demande.etape]}</span>
                  </td>
                  <td>{euros(demande.demande)}</td>
                  <td>{demande.obtenu !== null ? euros(demande.obtenu) : "—"}</td>
                  <td>
                    <button className={styles.bouton} type="button" onClick={() => demarrerEdition(demande)}>
                      Modifier
                    </button>
                    <button className={styles.bouton} type="button" onClick={() => supprimerDemande(demande.id)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
        {demandes === null && !erreurChargement && <p className={styles.chargement}>Chargement…</p>}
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
