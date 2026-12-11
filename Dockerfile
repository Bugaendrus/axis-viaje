# AXIS Travel — imagem de produção para o Railway (pacote standalone)
# Build: instala as dependências públicas (npm), compila o cliente (React)
# e o servidor (Bun) e sobe o serviço HTTP na porta $PORT do Railway.
# Nenhuma dependência interna de plataforma: só pacotes públicos do npm.

FROM oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install
COPY . .
RUN bun run build

FROM oven/bun:1-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/client/dist ./client/dist
COPY --from=build /app/server/dist ./server/dist
COPY --from=build /app/package.json ./package.json
# O servidor (server/dist/server.js) serve a API de ações (POST /actions)
# e os arquivos do cliente, lendo o PostgreSQL pela DATABASE_URL.
EXPOSE 8080
CMD ["bun", "run", "server/dist/server.js"]
