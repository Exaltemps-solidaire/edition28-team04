# Service api : Node exécute le TypeScript directement (suppression des types), sans étape de
# compilation. Dépendances installées (pg, voir adr.md du 2026-12-10) : npm ci avant de démarrer.
FROM docker.io/library/node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY src ./src
ENV NODE_ENV=production PORT=8081
EXPOSE 8081
USER node
CMD ["node", "src/server.ts"]
