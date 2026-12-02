import 'dotenv/config';
import app from './app.js';
import { iniciarBanco } from './database/init.js';

const PORT = process.env.PORT || 3000;

iniciarBanco()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API SmartStock rodando em http://localhost:${PORT}`);
      console.log(`Documentação Swagger: http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((err) => {
    console.error('Não foi possível conectar ao banco de dados:', err.message);
    process.exit(1);
  });
