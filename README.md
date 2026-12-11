# Axis Viaje — Publicação no Railway (axis-viaje.com.br)

Pacote de deploy **100% standalone** do app Axis Viaje para o **Railway
(plano Hobby)** com o domínio próprio **axis-viaje.com.br** (registrado no
Registro.br).

> Arquitetura: um único serviço Bun serve a página (React) e a API de
> ações (`POST /actions`, JSON), e os dados moram no **PostgreSQL** do
> próprio Railway, lido pela variável `DATABASE_URL` com o driver
> PostgreSQL do Drizzle. **Nenhuma dependência interna de plataforma**:
> `package.json` só usa pacotes públicos do npm (React, TanStack Query,
> Drizzle, postgres, Leaflet, zod) — o pacote instala e compila em
> qualquer máquina com Bun, sem acesso a arquivos locais de terceiros.
> Nenhuma funcionalidade muda para o cliente: cadastro com login,
> pesquisa com Score AXIS (IAM-X), hospedagens com Nota AXIS e reserva
> direta, Ir agora (mapa Leaflet/OpenStreetMap), aeroportos e a Área do
> Proprietário continuam iguais. Desde 11/12/2026 o pacote inclui também
> **passeios** por localidade (Nota AXIS, preço publicado por pessoa/
> veículo/entrada, contato direto com voucher interno), **restaurantes
> com cardápio** publicado e reserva de mesa antecipada, e o **roteiro
> dia a dia** editável a partir da pesquisa — com cadastro/edição de
> passeios, restaurantes e cardápios na Área do Proprietário.

## O que tem neste pacote

| Arquivo / pasta | Para quê |
|---|---|
| `client/` | A página (React + Tailwind): telas, mapa Leaflet, fotos dos 14 destinos. |
| `server/` | O servidor HTTP Bun (`server/src/server.ts`): despacha as ações em `POST /actions`, serve a página e lê o PostgreSQL via `DATABASE_URL`. |
| `drizzle/0001_postgres_schema.sql` + `drizzle/0002_passeios_cardapios_roteiros.sql` | Referência legível do schema PostgreSQL (12 tabelas). O servidor cria as tabelas sozinho na primeira subida e adiciona as colunas novas em bancos existentes, sem tocar nos dados; não é preciso executar à mão. |
| `Dockerfile` | Receita da imagem de produção (Bun): instala, compila cliente + servidor e sobe o serviço na porta `$PORT`. |
| `railway.json` | Configuração do serviço no Railway (builder Dockerfile, restart em falha, healthcheck em `/healthz`). |
| `.env.example` | Nomes das variáveis de ambiente a criar no Railway (sem valores reais). |
| `axis-railway-import.sql` | Schema PostgreSQL + todos os dados atuais (14 destinos, 188 hospedagens, 18 estabelecimentos, cadastros, pesquisas e registros), gerado do banco ao vivo. |
| `axis-dados-backup.json` | Backup em JSON dos mesmos dados. |

## Passo a passo

### 1. Subir o código para o GitHub
Crie o repositório e envie **esta pasta inteira** (raiz com `Dockerfile`,
`railway.json`, `package.json`, `bun.lock`, `client/`, `server/`,
`drizzle/` e os arquivos de dados).

### 2. Criar o projeto no Railway
1. Entre em railway.com → **New Project → Deploy from GitHub repo** e
   escolha o repositório.
2. Confirme o plano **Hobby** no projeto.

### 3. Ligar o banco PostgreSQL
1. No projeto: **New → Database → Add PostgreSQL**. O Railway cria o
   serviço `Postgres` com volume e backups do plano.
2. Não precisa criar tabelas à mão: ou o script de importação (passo 5)
   cria tudo, ou o próprio servidor cria as tabelas na primeira subida e
   semeia o catálogo (14 destinos, 188 hospedagens, 18 estabelecimentos)
   a partir dos dados que acompanham o código (`server/src/seed.ts`).

### 4. Variáveis de ambiente (serviço do app → Variables)
| Nome | Valor |
|---|---|
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` (referência ao serviço Postgres — o Railway preenche) |
| `NODE_ENV` | `production` |
| `PUBLIC_URL` | `https://axis-viaje.com.br` |
| `PORT` | não defina — o Railway injeta |

### 5. Importar os dados já cadastrados (recomendado, antes do 1º deploy)
1. No Railway: serviço **Postgres → Data/Query** (ou `psql` com a
   `DATABASE_PUBLIC_URL` do serviço) e execute `axis-railway-import.sql`
   inteiro, uma única vez, num banco ainda vazio.
2. O script leva: 14 destinos, as 188 hospedagens (incl. os 137 de João
   Pessoa), os 18 estabelecimentos, **cadastros de clientes com as senhas
   (hash)**, pesquisas, pedidos de mais opções, registros de indicação e
   o hash da senha do proprietário.
3. Sessões abertas não migram: cada cliente entra de novo com e-mail e
   senha. As chaves de API não são exportadas — cole-as de novo na Área
   do Proprietário depois do deploy.
4. Se pular este passo, o app sobe com o catálogo semeado pelo código e
   sem os cadastros/pesquisas anteriores — dá para importar depois só
   com o banco vazio, então prefira importar antes.

### 6. Primeiro deploy
Com o `Dockerfile` e o `railway.json` na raiz, o Railway compila e sobe
sozinho. Acompanhe em **Deployments** até ficar verde e teste na URL
`*.up.railway.app`: cadastro, login, pesquisa com Score AXIS, reserva
direta e a Área do Proprietário.

### 7. Apontar o domínio axis-viaje.com.br
1. No Railway: serviço do app → **Settings → Networking → Custom
   Domain** — adicione `axis-viaje.com.br` e `www.axis-viaje.com.br`. O
   Railway mostra um registro CNAME para cada um; copie o alvo exatamente
   como ele mostrar.
2. No Registro.br: seu domínio → **DNS → Editar zona** → crie o CNAME de
   `www` apontando para esse alvo. A raiz (`@`) não aceita CNAME no
   Registro.br: deixe o `www` como endereço principal e crie o
   redirecionamento da raiz para `https://www.axis-viaje.com.br`.
3. Aguarde a propagação (de minutos a algumas horas); o Railway emite o
   certificado HTTPS sozinho quando o DNS confere.

### 8. Depois de publicar
Melhorias continuam normalmente: cada nova versão é um novo deploy do
mesmo serviço (push no GitHub) — endereço, cadastros e registros não se
perdem. Antes de cobrar comissão de parceiros, providencie o Cadastur.

## Rodar localmente (opcional)
```bash
bun install
DATABASE_URL=postgres://usuario:senha@localhost:5432/axis bun run build
DATABASE_URL=postgres://usuario:senha@localhost:5432/axis bun run start
# http://localhost:8080 — a página e a API no mesmo processo.
```


## Atualização de 11/12/2026 — passeios, cardápios e roteiros

Para republicar: suba os arquivos alterados para o GitHub (o Railway faz o
deploy sozinho). Na primeira subida da versão nova, o servidor:

1. cria as tabelas `tours`, `menu_items` e `itineraries` e as colunas novas
   de `establishments` e `reservation_records`, **sem apagar nada** do
   banco atual (cadastros, pesquisas e registros ficam intactos);
2. carrega uma única vez o catálogo inicial coletado em 11/12/2026 —
   18 passeios (Touros, São Miguel do Gostoso, Maracajaú, Natal, Pipa e
   João Pessoa) com preço publicado e fonte, cardápios onde a casa publica
   (Camarões, Mangai, Gulliver Mar, Ponta do Pirambu, Buji; pratos sem
   preço na Tábua de Carne e no Amô) e os restaurantes de Maracajaú
   (O Pajé, Buji Bar da Praia, Parrachos Praia Clube). Onde não há
   cardápio publicado, o app mostra “cardápio a confirmar com a casa” com
   o motivo. Um marcador em `settings` garante que edições feitas depois
   na Área do Proprietário nunca são sobrescritas.

Alertas de cadastro encontrados na coleta de 11/12/2026 (já tratados no
carregamento e visíveis como ressalva no app, para a equipe confirmar):
“Restaurante Luz de Candeeiro” não fica em São Miguel do Gostoso (foi
localizado em Baía Formosa/RN, fechado) — o cadastro virou “Candieiro
Restaurante”, que existe em Gostoso; “Joais do Nordeste” consta online
como hospedagem, sem restaurante/cardápio localizado; “Recanto do Farol”
não foi localizado em Touros/RN (só homônimo em Itapoá/SC).

O `axis-railway-import.sql`/`axis-dados-backup.json` deste pacote são do
snapshot anterior e **não precisam ser reimportados** numa atualização —
o banco do Railway já tem os dados e a versão nova se adapta sozinha. Para
um banco novo do zero, importe o SQL (ou deixe o servidor semear) e a
primeira subida completa passeios e cardápios do mesmo jeito. Para gerar
um pacote de migração atualizado com todos os registros, use o botão
“Gerar pacote com os dados atuais” na Área do Proprietário.

## Logomarca oficial (11/12/2026)

A bússola dourada com arco de rota, sol nascente e ondas sobre azul-marinho,
com AXIS VIAJE em serifada dourada, é a logomarca oficial escolhida pelo
proprietário. Arquivos em `client/src/assets/`: `logo-axis-viaje.webp`
(original), `logo-lockup.webp` (símbolo + nome, usado no topo da página),
`logo-symbol.webp` (só o símbolo, rodapé) e `logo-symbol-512.png` /
`logo-symbol-180.png` (favicon e ícone de tela inicial). Nenhuma função mudou.
