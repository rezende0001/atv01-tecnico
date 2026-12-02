# SmartStock – Plataforma Inteligente de Gestão de Estoque

Projeto Integrador do Programa de Estágio de Férias – Desenvolvimento de Software.

**Aplicação publicada:** https://smartstock-cwhd.onrender.com
**Documentação da API (Swagger):** https://smartstock-cwhd.onrender.com/api-docs

> No plano gratuito do Render, o servidor "dorme" depois de 15 minutos sem uso. O primeiro acesso pode levar cerca de 1 minuto para carregar.

## Etapas
| Dia | Etapa | Status |
|---|---|---|
| 6 | Planejamento: requisitos, banco de dados, arquitetura e protótipo | Concluído |
| 7 | Front-end em React | Concluído |
| 8 | Back-end (API REST) e Banco de Dados PostgreSQL | Concluído |
| 9 | Integração com IA, automação (N8N) e finalização | Próxima etapa |

## Arquitetura
Usuário → Front-end (React) → API REST (Node.js + Express) → Banco de Dados (PostgreSQL)

## Dia 8 – Back-end e Banco de Dados
API, rotas, regras de negócio, como rodar, capturas do Swagger e vídeo: **[backend/README.md](backend/README.md)**
- Modelo do banco (DER): [docs/02-banco-de-dados.md](docs/02-banco-de-dados.md)
- Vídeo da integração entre front-end, API e banco: [backend/video/smartstock-integracao.mp4](backend/video/smartstock-integracao.mp4)

## Dia 7 – Front-end
Código, telas, prints e vídeo: **[frontend/README.md](frontend/README.md)**

## Dia 6 – Documentação
1. [Documento de Requisitos](docs/01-requisitos.md)
2. [Modelagem do Banco de Dados](docs/02-banco-de-dados.md), com o script em [`database/schema.sql`](database/schema.sql)
3. [Arquitetura da Solução (fluxograma)](docs/03-arquitetura.md)
4. [Protótipo das Telas](docs/04-prototipo.md), também no Figma: https://www.figma.com/design/zDn00u3jyh2PibjZ1f292i

## Como rodar localmente
```bash
# 1. API (precisa de um PostgreSQL; configure o backend/.env a partir do .env.example)
cd backend
npm install
npm run dev        # http://localhost:3000  |  Swagger: http://localhost:3000/api-docs

# 2. Front-end (em outro terminal)
cd frontend
npm install
npm run dev        # http://localhost:5173
```

## Estrutura
```
├── README.md
├── render.yaml            # publicação no Render (banco + API + front-end)
├── database/schema.sql    # script do banco (PostgreSQL)
├── docs/                  # documentação (Dia 6) e DER atualizado
├── prototipo/screenshots  # prints do protótipo (Dia 6)
├── frontend/              # aplicação React (Dia 7)
└── backend/               # API REST + PostgreSQL (Dia 8)
```
