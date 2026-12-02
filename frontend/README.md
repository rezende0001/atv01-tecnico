# SmartStock – Front-end

Interface web da plataforma SmartStock, feita em **React** a partir do protótipo da Atividade 6.

Desde a Atividade 8, os dados vêm da **API REST** ([backend](../backend/README.md)), que grava tudo no PostgreSQL.

## Tecnologias
- React 19
- Consumo da API REST com `fetch`
- Vite
- React Router (rotas e navegação)
- CSS próprio (tema com variáveis, responsivo)

## Como rodar
Precisa do [Node.js](https://nodejs.org) 18 ou mais novo.

```bash
cd frontend
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).
Antes, deixe a API rodando (veja o [README do back-end](../backend/README.md)). No login, qualquer e-mail e senha preenchidos dão acesso. O login ainda é simulado, porque não fazia parte da Atividade 8.

Para gerar a versão de produção: `npm run build`.

## Telas
| Tela | Rota | O que faz |
|---|---|---|
| Login | `/login` | E-mail, senha e botão de acesso |
| Dashboard | `/dashboard` | Total de produtos, quantidade em estoque, estoque baixo, movimentações recentes e alertas de reposição |
| Gestão de Produtos | `/produtos` | Listar, buscar, cadastrar, editar e excluir produtos |
| Movimentação de Estoque | `/movimentacoes` | Registrar entrada e saída (atualiza a quantidade) e ver o histórico |
| Relatórios | `/relatorios` | Produtos cadastrados, produtos com estoque baixo e resumo das movimentações |
| Configurações | `/configuracoes` | Dados do perfil |

As telas internas só abrem depois do login.

## Estrutura de pastas
```
frontend/
├── index.html
├── public/              # favicon
└── src/
    ├── main.jsx         # ponto de entrada
    ├── App.jsx          # rotas
    ├── components/      # componentes reutilizáveis
    │   ├── Layout.jsx, Sidebar.jsx, PrivateRoute.jsx
    │   ├── Button.jsx, Card.jsx, StatCard.jsx, Field.jsx
    │   ├── Table.jsx, Tag.jsx, PageHeader.jsx, Logo.jsx, Icon.jsx
    ├── pages/           # uma página por tela
    ├── context/         # estado global (login e estoque)
    ├── services/api.js  # chamadas à API REST (fetch)
    ├── data/categorias.js # lista de categorias
    ├── utils/format.js  # formatação de moeda, data etc.
    └── styles/global.css
```

## Integração com a API (Atividade 8)
Todas as telas falam com a API pelo `src/services/api.js`. Rodando localmente, ele usa `http://localhost:3000/api`; na versão publicada, usa `/api`, no mesmo endereço do site. Se a API recusar algo, como uma saída maior que o estoque, a mensagem de erro aparece na tela.

## Responsividade
- **Computador:** menu lateral fixo.
- **Tablet:** os cards e as colunas se reorganizam.
- **Celular:** o menu vira um botão (☰) que abre por cima da tela, e as tabelas viram cartões.

## Capturas de tela
| Computador | Celular |
|---|---|
| ![Login](screenshots/desktop-01-login.png) | ![Login](screenshots/mobile-01-login.png) |
| ![Dashboard](screenshots/desktop-02-dashboard.png) | ![Dashboard](screenshots/mobile-02-dashboard.png) |
| ![Produtos](screenshots/desktop-03-produtos.png) | ![Produtos](screenshots/mobile-03-produtos.png) |
| ![Movimentações](screenshots/desktop-04-movimentacoes.png) | ![Movimentações](screenshots/mobile-04-movimentacoes.png) |
| ![Relatórios](screenshots/desktop-05-relatorios.png) | ![Relatórios](screenshots/mobile-05-relatorios.png) |
| ![Configurações](screenshots/desktop-06-configuracoes.png) | ![Menu](screenshots/mobile-07-menu.png) |

## Vídeo
Demonstração da navegação entre as telas e da versão para celular: [video/smartstock-navegacao.mp4](video/smartstock-navegacao.mp4)
