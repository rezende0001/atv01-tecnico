import { existsSync } from 'node:fs';
import cors from 'cors';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './docs/swagger.js';
import { rotaNaoEncontrada, tratarErros } from './middlewares/errorHandler.js';
import routes from './routes/index.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api-docs.json', (req, res) => res.json(swaggerDocument));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, { customSiteTitle: 'SmartStock API' }));
app.use('/api', routes);

// Em produção, a API também entrega o front-end já compilado (frontend/dist)
const frontDist = new URL('../../frontend/dist/', import.meta.url).pathname;
if (existsSync(frontDist)) {
  app.use(express.static(frontDist));
  app.get(/^\/(?!api).*/, (req, res) => res.sendFile('index.html', { root: frontDist }));
} else {
  app.get('/', (req, res) => res.redirect('/api-docs'));
}

app.use(rotaNaoEncontrada);
app.use(tratarErros);

export default app;
