import { Router } from 'express';
import dashboardRoutes from './dashboardRoutes.js';
import movimentacaoRoutes from './movimentacaoRoutes.js';
import produtoRoutes from './produtoRoutes.js';

const router = Router();

router.use('/produtos', produtoRoutes);
router.use('/movimentacoes', movimentacaoRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
