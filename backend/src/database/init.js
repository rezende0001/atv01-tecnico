import { readFile } from 'node:fs/promises';
import { pool } from '../config/database.js';

const ler = (arquivo) => readFile(new URL(arquivo, import.meta.url), 'utf8');

// Cria as tabelas (se não existirem) e insere os dados de exemplo quando o banco está vazio
export async function iniciarBanco() {
  await pool.query(await ler('./schema.sql'));
  const { rows } = await pool.query('SELECT COUNT(*)::int AS total FROM produtos');
  if (rows[0].total === 0) {
    await pool.query(await ler('./seed.sql'));
    console.log('Banco iniciado com dados de exemplo.');
  }
}
