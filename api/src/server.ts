// Service api du gabarit : écoute sur PORT (8081 par défaut), journaux sur la sortie standard.
// Lancé directement par Node (suppression des types TypeScript), sans étape de compilation.
import { createServer, type IncomingMessage } from "node:http";
import { migrer } from "./db.ts";
import { router } from "./routes.ts";

const port = Number(process.env.PORT ?? 8081);

function lireCorps(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let donnees = "";
    req.on("data", (morceau) => (donnees += morceau));
    req.on("end", () => resolve(donnees));
    req.on("error", reject);
  });
}

const serveur = createServer(async (req, res) => {
  try {
    const corpsBrut = req.method === "POST" || req.method === "PUT" ? await lireCorps(req) : undefined;
    const { statut, corps } = await router(req.method ?? "GET", req.url ?? "/", corpsBrut);
    if (corps === undefined) {
      res.writeHead(statut).end();
    } else {
      res.writeHead(statut, { "Content-Type": "application/json" }).end(JSON.stringify(corps));
    }
  } catch (erreur) {
    console.error("api : erreur non gérée sur une requête", erreur);
    res.writeHead(500, { "Content-Type": "application/json" }).end(JSON.stringify({ erreur: "erreur interne" }));
  }
});

migrer()
  .then(() => console.log("api : migration terminée"))
  .catch((erreur) => console.error("api : migration échouée au démarrage", erreur));

serveur.listen(port, () => console.log(`api : à l'écoute sur le port ${port}`));

// Arrêt propre : le conteneur reçoit SIGTERM, on termine les requêtes en cours avant de sortir.
for (const signal of ["SIGTERM", "SIGINT"] as const) {
  process.on(signal, () => {
    console.log(`api : ${signal} reçu, arrêt`);
    serveur.close(() => process.exit(0));
  });
}
