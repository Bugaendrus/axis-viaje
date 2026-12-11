# AXIS Travel — Pacote deployável para o Railway
## Domínio: axis-viaje.com.br · Projeto no Railway: axis-viaje (PostgreSQL Online)

Este é o pacote **completo e real** gerado em 10/12/2026 (arquivos gerados a partir do banco ao vivo em 11/12/2026 01:55 UTC) para publicar o AXIS Travel no Railway e ligar ao domínio **axis-viaje.com.br**.

Ele foi feito para ser enviado **inteiro** para um repositório GitHub e conectado ao Railway. Não é uma amostra: é o código-fonte que roda hoje no app da Muse, mais o banco de dados atual exportado em SQL PostgreSQL.

---

## O que tem nesta pasta

| Caminho | O que é |
|---|---|
| `client/` | Interface completa (React + TypeScript): `src/App.tsx`, `src/Owner.tsx` (Área do Proprietário), `src/airports.ts`, `src/api.ts`, `src/ui.tsx`, `src/theme.css`, `src/main.tsx`, `src/globals.d.ts`, `src/assets/` com as 14 fotos reais dos destinos, `index.html`, `build.mjs`, `tsconfig.json` |
| `server/` | Servidor TypeScript completo: `src/actions.ts` (todas as ações — cadastro/login, pesquisa IAM-X, hospedagens Nota AXIS, Ir agora/OSRM, aeroportos, registros, exportação), `src/schema.ts` (9 tabelas), `src/seed.ts` (catálogo semente), `tsconfig.json` |
| `package.json` | Dependências e scripts de build (`bun run build` compila cliente + servidor). Cópia fiel do app atual; ver `package.hatch-original.json` |
| `bun.lock` / `bunfig.toml` / `tsconfig.base.json` | Lockfile e configuração do Bun/TypeScript |
| `drizzle/` | Migrações SQLite originais (`0001`–`0003`) — referência do schema; no Railway vale o DDL PostgreSQL do arquivo de importação |
| `Dockerfile` | Imagem de produção (Bun): instala, compila cliente + servidor e sobe o serviço na porta `$PORT` que o Railway injeta |
| `railway.json` | Config do Railway: builder Dockerfile, 1 réplica, restart ON_FAILURE (máx. 10), healthcheck `/` com timeout 30s |
| `.env.example` | Nomes das variáveis a criar no Railway (sem valores reais) |
| `axis-railway-import.sql` | **Importação PostgreSQL dos dados atuais** — DDL das 9 tabelas + INSERTs de tudo que está no banco hoje (ver contagens abaixo). Executar **uma única vez**, num Postgres vazio, antes do primeiro deploy |
| `axis-dados-backup.json` | Os mesmos dados em JSON (backup legível) |
| `.gitignore` | Ignora `node_modules`, `dist`, `.env` e caches no Git |

### Contagens do SQL gerado (banco ao vivo, 11/12/2026)

- **14 destinos**: jpa, rec, nat, pip, gos, tou, mar, nor, gra, bue, len, rio, cha, man
- **188 hospedagens** — incluindo os 137 de João Pessoa da base multi-fonte (Google Places / TripAdvisor / Booking / Hotels.com / Agoda)
- **18 estabelecimentos** (restaurantes/bares)
- **0 cadastros de clientes** no momento da geração (nenhum cliente havia se cadastrado no banco de produção até a exportação — a tabela e a estrutura vão no SQL; novos cadastros entram pelo app)
- **4 pesquisas** registradas
- **0 pedidos de mais opções** · **0 registros de indicação** até a geração
- Sessões **não** são migradas (cada cliente entra de novo com e-mail/senha — os hashes de senha, quando houver clientes, vão no SQL). Chaves de API **não** são exportadas: colar de novo na Área do Proprietário depois do deploy. O hash da senha do proprietário só vai no SQL se estiver configurado no banco no momento da geração; nesta geração não havia `owner_hash` gravado, então configure a senha na primeira abertura da Área do Proprietário no Railway.

> Gere o pacote de novo na Área do Proprietário (botão “Gerar pacote com os dados atuais”) na véspera da migração definitiva, para levar cadastros/pesquisas/registros mais recentes, e substitua `axis-railway-import.sql` + `axis-dados-backup.json` nesta pasta pelos novos.

---

## Como publicar (passo a passo)

### 1. Subir para o GitHub
```bash
cd deploy-railway
git init
git add .
git commit -m "AXIS Travel — pacote Railway axis-viaje.com.br"
# crie um repositório vazio no github.com (ex.: axis-viaje) e:
git remote add origin https://github.com/<seu-usuario>/axis-viaje.git
git branch -M main
git push -u origin main
```
Não suba nenhum `.env` com valores reais — só o `.env.example` vai para o Git.

### 2. Projeto no Railway (o que você já fez)
Você já tem um projeto com **Postgres Online** (o nome interno do projeto — “elegância enérgica” ou outro nome aleatório do Railway — não importa; o que vale é o domínio). Se ainda não tiver, crie: **New Project → Empty Project**, depois **+ New → Database → Add PostgreSQL** e aguarde **Online**. Plano **Hobby** (US$ 5/mês; total estimado com consumo ~US$ 8–9/mês).

### 3. Criar o serviço do app a partir do GitHub
No mesmo projeto do Postgres: **+ New → GitHub Repo →** escolha o repositório `axis-viaje`. O Railway detecta o `Dockerfile` + `railway.json` na raiz e compila sozinho.

### 4. Variáveis de ambiente (serviço do app → Variables)
| Nome | Valor |
|---|---|
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` — referência ao Postgres do mesmo projeto; o Railway preenche |
| `NODE_ENV` | `production` |
| `PUBLIC_URL` | `https://axis-viaje.com.br` |
| `PORT` | não defina — o Railway injeta |

### 5. Importar os dados
1. Serviço **Postgres → Data / Query** (ou `psql` com a `DATABASE_PUBLIC_URL` do Postgres).
2. Cole/execute **`axis-railway-import.sql` inteiro, uma vez**, num banco ainda vazio.
3. Confira as contagens: `SELECT count(*) FROM destinations;` → 14 · `hotels` → 188 · `establishments` → 18 · `searches` → 4.

### 6. Primeiro deploy e teste
Acompanhe **Deployments** até ficar verde. Abra a URL `*.up.railway.app` gerada e teste: cadastro, login, pesquisa com Score AXIS, hospedagens, reserva direta (HBook/WhatsApp da Bugaendrus), Ir agora e Área do Proprietário.

### 7. Apontar o domínio axis-viaje.com.br
1. Railway → serviço do app → **Settings → Networking → Custom Domain**: adicione `axis-viaje.com.br` e `www.axis-viaje.com.br`.
2. O Railway mostra um **CNAME** para cada um — copie o alvo **exatamente** como ele mostrar.
3. Registro.br → **axis-viaje.com.br → DNS → Editar zona**: `www` → CNAME → alvo do Railway.
4. Raiz (`@`): o Registro.br não aceita CNAME na raiz. Deixe o `www` como endereço principal e crie no Registro.br o **redirecionamento** da raiz para `https://www.axis-viaje.com.br`.
5. Aguarde a propagação (minutos a algumas horas). O Railway emite o HTTPS automaticamente.

---

## Arquitetura — leitura honesta

Hoje o app roda na runtime da Muse com SQLite interno (`ctx.db` via `@hatch/space-sdk`). Este pacote leva **o mesmo código-fonte** (cliente React + servidor TypeScript, mesmas telas, mesmas fórmulas IAM-X / Nota AXIS, mesmos fluxos). A ligação ao PostgreSQL do Railway é pela variável **`DATABASE_URL`**: no Railway, a camada de dados do servidor passa a ler essa URL com o driver PostgreSQL do Drizzle (mesmo schema convertido no SQL de importação). Essa é a única adaptação de infraestrutura — nenhuma funcionalidade muda para o cliente. Se o build no Railway acusar a dependência `file:/opt/...` do SDK da Muse no `package.json`, é esse ponto: o SDK é interno da Muse e, fora dela, o servidor roda como serviço Bun comum servindo `client/dist` + a API de ações na porta `$PORT` (já é o que o `Dockerfile` faz: `bun run server/dist/actions.js`).

## Depois de publicar
- Cada nova versão = novo push no GitHub (ou `railway up`) no mesmo serviço — endereço e dados não mudam.
- Atualização semanal de preços: continua pela Área do Proprietário; no Railway pode ser agendada no cron do projeto.
- Antes de cobrar comissão de parceiros, providencie o **Cadastur**.
- Custos: domínio já pago no Registro.br (R$ 40/ano, ticket 32860287, axis-viaje.com.br). Railway Hobby ~US$ 5/mês + consumo.
