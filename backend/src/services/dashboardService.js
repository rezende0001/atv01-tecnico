import { query } from '../config/database.js';
import * as movimentacaoService from './movimentacaoService.js';

export async function resumo() {
  const totais = await query(`
    SELECT COUNT(*)::int                          AS total_produtos,
           COALESCE(SUM(quantidade), 0)::int      AS quantidade_total,
           COALESCE(SUM(quantidade * preco), 0)   AS valor_total
    FROM produtos`);
  const baixo = await query(`
    SELECT id, nome, categoria, quantidade, estoque_minimo
    FROM produtos
    WHERE quantidade <= estoque_minimo
    ORDER BY (quantidade::float / NULLIF(estoque_minimo, 0)) NULLS LAST, nome`);
  const movs = await query('SELECT COUNT(*)::int AS total FROM movimentacoes');

  return {
    ...totais.rows[0],
    total_movimentacoes: movs.rows[0].total,
    produtos_estoque_baixo: baixo.rows,
    ultimas_movimentacoes: await movimentacaoService.listar(5),
  };
}
