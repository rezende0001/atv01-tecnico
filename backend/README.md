# SmartStock – Back-end (API REST)

API REST da plataforma SmartStock, feita em **Node.js + Express** com banco de dados **PostgreSQL**.
Ela guarda e controla os produtos, as movimentações de estoque e os indicadores do Dashboard, e é usada pelo front-end da Atividade 7.

**Versão publicada:** https://smartstock-cwhd.onrender.com
**Documentação Swagger:** https://smartstock-cwhd.onrender.com/api-docs

> No plano gratuito do Render, o servidor "dorme" depois de 15 minutos sem uso. O primeiro acesso pode levar cerca de 1 minuto para carregar.

## Tecnologias
- Node.js + Express 5
- PostgreSQL (biblioteca `pg`)
- Swagger (`swagger-ui-express`)
- dotenv e cors

## Estrutura de pastas
```
backend/
├── src/
│   ├── server.js            # inicia o banco e sobe o servidor
│   ├── app.js               # configuração do Express, Swagger e rotas
│   ├── config/database.js   # conexão com o PostgreSQL
│   ├── database/
│   │   ├── schema.sql       # criação das tabelas
│   │   ├── seed.sql         # dados de exemplo
│   │   └── init.js          # cria as tabelas e insere os exemplos se o banco estiver vazio
│   ├── routes/              # rotas (URLs) da API
│   ├── controllers/         # recebem a requisição e devolvem a resposta
│   ├── services/            # regras de negócio e consultas SQL
│   ├── middlewares/         # tratamento de erros
│   ├── utils/               # validações e classe de erro
│   └── docs/swagger.js      # documentação OpenAPI
├── screenshots/             # capturas da documentação Swagger
└── video/                   # vídeo da integração
```

## Rotas
| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/produtos` | Lista os produtos |
| GET | `/api/produtos?busca=texto` | Pesquisa por nome, categoria ou descrição |
| GET | `/api/produtos/:id` | Busca um produto |
| POST | `/api/produtos` | Cadastra um produto |
| PUT | `/api/produtos/:id` | Atualiza um produto |
| DELETE | `/api/produtos/:id` | Exclui um produto (e o histórico dele) |
| GET | `/api/movimentacoes` | Histórico de movimentações |
| POST | `/api/movimentacoes` | Registra entrada ou saída e atualiza o estoque |
| GET | `/api/dashboard` | Indicadores do Dashboard |

A documentação completa, com exemplos e testes, fica em **`/api-docs`** (Swagger).

## Regras de negócio
- O produto precisa de nome, categoria, descrição, quantidade, estoque mínimo e preço. A data de cadastro é preenchida automaticamente.
- Uma entrada soma a quantidade ao estoque, e uma saída subtrai. A movimentação e a atualização do estoque são gravadas juntas, numa transação.
- Uma saída maior que o estoque disponível é recusada.
- Um produto com quantidade menor ou igual ao estoque mínimo conta como **estoque baixo**.

## Tratamento de erros
Os erros voltam sempre em JSON, no formato `{ "erro": "mensagem" }`:

| Código | Quando |
|---|---|
| 400 | Campo obrigatório faltando, valor inválido, estoque insuficiente ou JSON inválido |
| 404 | Produto ou rota não encontrados |
| 500 | Erro interno no servidor |

## Banco de dados
Tem duas tabelas, `produtos` e `movimentacoes`, com relação 1 para N. Veja o [DER](../docs/02-banco-de-dados.md).
As tabelas são criadas automaticamente quando a API inicia. Se o banco estiver vazio, a API também insere produtos de exemplo.

## Como rodar no computador
Precisa do Node.js 18 ou mais novo e de um banco PostgreSQL.

1. Crie o arquivo `.env` copiando o `.env.example` e coloque o endereço do seu banco em `DATABASE_URL`.
   Se o banco estiver na nuvem (por exemplo, o do Render), use `DATABASE_SSL=true`.
2. Instale e rode:
```bash
cd backend
npm install
npm run dev
```
3. A API sobe em `http://localhost:3000`, e o Swagger fica em `http://localhost:3000/api-docs`.
4. Em outro terminal, rode o front-end (`cd frontend && npm run dev`). Ele já está configurado para usar a API em `localhost:3000`.

## Publicação
O arquivo [`render.yaml`](../render.yaml) publica no Render o banco PostgreSQL e a API, que também entrega o front-end.

## Capturas da documentação (Swagger)
![Visão geral](screenshots/swagger-01-visao-geral.png)
![POST movimentações](screenshots/swagger-02-post-movimentacoes.png)
![GET produtos executado](screenshots/swagger-03-get-produtos-executado.png)
![GET dashboard executado](screenshots/swagger-04-get-dashboard-executado.png)
![Schemas](screenshots/swagger-05-schemas.png)

## Vídeo
O vídeo mostra a integração entre front-end, API e banco de dados: [video/smartstock-integracao.mp4](video/smartstock-integracao.mp4).
Nele aparecem o cadastro, a edição, a pesquisa e a exclusão de um produto no front-end; uma entrada e uma saída, incluindo a recusa por estoque insuficiente; a API respondendo no Swagger; e os dados gravados no PostgreSQL.
