// Camada de serviços: toda comunicação do front-end com a API REST passa por aqui.

// Endereço da API: na versão publicada, a API está no mesmo endereço do site (/api);
// rodando localmente com "npm run dev", usa VITE_API_URL ou http://localhost:3000/api
export const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:3000/api');

async function request(caminho, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opcoes,
      body: opcoes.body ? JSON.stringify(opcoes.body) : undefined,
    });
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique se o back-end está rodando.');
  }
  if (resposta.status === 204) return null;
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(dados.erro || `Erro ${resposta.status} na API.`);
  return dados;
}

// Produtos
export const listarProdutos = (busca) =>
  request(`/produtos${busca ? `?busca=${encodeURIComponent(busca)}` : ''}`);
export const criarProduto = (produto) => request('/produtos', { method: 'POST', body: produto });
export const atualizarProduto = (id, produto) => request(`/produtos/${id}`, { method: 'PUT', body: produto });
export const excluirProduto = (id) => request(`/produtos/${id}`, { method: 'DELETE' });

// Movimentações
export const listarMovimentacoes = () => request('/movimentacoes');
export const registrarMovimentacao = (mov) => request('/movimentacoes', { method: 'POST', body: mov });

// Dashboard
export const buscarDashboard = () => request('/dashboard');

// Login continua simulado no front-end (não faz parte da Atividade 8)
export async function login(email, senha) {
  if (!email || !senha) throw new Error('Informe e-mail e senha.');
  return { nome: 'Lucas Rezende', email };
}
