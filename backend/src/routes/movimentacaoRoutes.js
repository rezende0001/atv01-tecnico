import { Router } from 'express';
import * as controller from '../controllers/movimentacaoController.js';

const router = Router();

router.get('/', controller.listar);
router.post('/', controller.registrar);

export default router;
