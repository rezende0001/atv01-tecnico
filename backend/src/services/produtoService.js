import { query } from '../config/database.js';
import AppError from '../utils/AppError.js';
import { idValido, inteiroNaoNegativo, numeroNaoNegativo, obrigatorio } from '../utils/validacao.js';

const CAMPOS = ['nome', 'categoria', 'descricao', 'quantidade', 'estoque_minimo', 'preco'];

function validar(dados) {
  obrigatorio(dados, CAMPOS);
  return {
    nome: String(dados.nome).trim(),
    categoria: String(dados.categoria).trim(),
    descricao: String(dados.descricao).trim(),
    quantidade: inteiroNaoNegativo(dados.quantidade, 'quantidade'),
    estoque_minimo: inteiroNaoNegativo(dados.estoque_minimo, 'estoque_minimo'),
    preco: numeroNaoNegativo(dados.preco, 'preco'),
  };
}

// Lista todos os produtos; com "busca", pesquisa por nome, categoria ou descrição
export async function listar(busca) {
  if (busca) {
    const { rows } = await query(
      `SELECT * FROM produtos
       WHERE nome ILIKE $1 OR categoria ILIKE $1 OR descricao ILIKE $1
       ORDER BY nome`,
      [`%${busca}%`]
    );
    return rows;
  }
  const { rows } = await query('SELECT * FROM produtos ORDER BY nome');
  return rows;
}

export async function buscarPorId(id) {
  const { rows } = await query('SELECT * FROM produtos WHERE id = $1', [idValido(id)]);
  if (!rows[0]) throw new AppError('Produto não encontrado.', 404);
  return rows[0];
}

export async function criar(dados) {
  const p = validar(dados);
  const { rows } = await query(
    `INSERT INTO produtos (nome, categoria, descricao, quantidade, estoque_minimo, preco)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [p.nome, p.categoria, p.descricao, p.quantidade, p.estoque_minimo, p.preco]
  );
  return rows[0];
}

export async function atualizar(id, dados) {
  const p = validar(dados);
  const { rows } = await query(
    `UPDATE produtos
     SET nome = $1, categoria = $2, descricao = $3, quantidade = $4, estoque_minimo = $5, preco = $6
     WHERE id = $7 RETURNING *`,
    [p.nome, p.categoria, p.descricao, p.quantidade, p.estoque_minimo, p.preco, idValido(id)]
  );
  if (!rows[0]) throw new AppError('Produto não encontrado.', 404);
  return rows[0];
}

export async function excluir(id) {
  const { rowCount } = await query('DELETE FROM produtos WHERE id = $1', [idValido(id)]);
  if (!rowCount) throw new AppError('Produto não encontrado.', 404);
}
