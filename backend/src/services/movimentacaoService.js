import { pool, query } from '../config/database.js';
import AppError from '../utils/AppError.js';
import { idValido, obrigatorio } from '../utils/validacao.js';

const SELECT_MOV = `
  SELECT m.id, m.produto_id, p.nome AS produto_nome, m.tipo, m.quantidade, m.data, m.observacao
  FROM movimentacoes m
  JOIN produtos p ON p.id = m.produto_id`;

export async function listar(limite) {
  const params = [];
  let sql = `${SELECT_MOV} ORDER BY m.data DESC, m.id DESC`;
  if (limite) {
    params.push(limite);
    sql += ' LIMIT $1';
  }
  const { rows } = await query(sql, params);
  return rows;
}

// Registra entrada/saída e atualiza o estoque do produto na mesma transação
export async function registrar(dados) {
  obrigatorio(dados, ['produto_id', 'tipo', 'quantidade']);
  const produtoId = idValido(dados.produto_id);
  const tipo = String(dados.tipo).toUpperCase();
  if (!['ENTRADA', 'SAIDA'].includes(tipo)) throw new AppError('O tipo deve ser ENTRADA ou SAIDA.');
  const quantidade = Number(dados.quantidade);
  if (!Number.isInteger(quantidade) || quantidade <= 0) throw new AppError('A quantidade deve ser um número inteiro maior que zero.');
  const observacao = dados.observacao ? String(dados.observacao).trim() : null;
  const data = dados.data || null;

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT * FROM produtos WHERE id = $1 FOR UPDATE', [produtoId]);
    const produto = rows[0];
    if (!produto) throw new AppError('Produto não encontrado.', 404);
    if (tipo === 'SAIDA' && quantidade > produto.quantidade) {
      throw new AppError(`Estoque insuficiente. Disponível: ${produto.quantidade}.`);
    }

    const novaQuantidade = produto.quantidade + (tipo === 'ENTRADA' ? quantidade : -quantidade);
    await client.query('UPDATE produtos SET quantidade = $1 WHERE id = $2', [novaQuantidade, produtoId]);
    const ins = await client.query(
      `INSERT INTO movimentacoes (produto_id, tipo, quantidade, data, observacao)
       VALUES ($1, $2, $3, COALESCE($4::timestamp, CURRENT_TIMESTAMP), $5) RETURNING id`,
      [produtoId, tipo, quantidade, data, observacao]
    );
    await client.query('COMMIT');

    const mov = await query(`${SELECT_MOV} WHERE m.id = $1`, [ins.rows[0].id]);
    return { ...mov.rows[0], estoque_atual: novaQuantidade };
  } catch (err) {
    await client.query('ROLLBACK');
    if (err.code === '22007' || err.code === '22008') throw new AppError('Data inválida.');
    throw err;
  } finally {
    client.release();
  }
}
