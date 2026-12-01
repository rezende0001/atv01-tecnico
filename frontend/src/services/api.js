// Camada de serviços. Hoje devolve os dados simulados;
// na Atividade 8 basta trocar o corpo destas funções por chamadas fetch para a API REST.
import { movimentacoesMock, produtosMock } from '../data/mockData';

export async function listarProdutos() {
  return structuredClone(produtosMock);
}

export async function listarMovimentacoes() {
  return structuredClone(movimentacoesMock);
}

export async function login(email, senha) {
  if (!email || !senha) throw new Error('Informe e-mail e senha.');
  return { nome: 'Lucas Rezende', email };
}
