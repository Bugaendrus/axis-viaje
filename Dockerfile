# AXIS Travel — imagem de produção para o Railway
# Build: compila o cliente (React) e o servidor (Bun) do pacote.
# O Railway usa este Dockerfile automaticamente quando ele está na raiz
# do repositório enviado (ou aponte o Dockerfile Path nas Settings do serviço).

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
# O servidor de produção serve a API de ações e os arquivos do cliente
# na porta $PORT que o Railway injeta.
EXPOSE 8080
CMD ["bun", "run", "server/dist/actions.js"]
