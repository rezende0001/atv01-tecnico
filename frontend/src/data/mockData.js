// Dados simulados (mock). Na Atividade 8 serão substituídos pela API + banco de dados.
// Os campos seguem a modelagem do banco definida na Atividade 6.

export const CATEGORIAS = ['Ferragens', 'EPI', 'Lubrificantes', 'Elétrica', 'Peças'];

export const produtosMock = [
  { id: 1, nome: 'Parafuso M8', categoria: 'Ferragens', quantidade: 450, estoque_minimo: 100, preco: 0.35, data_cadastro: '2026-11-02' },
  { id: 2, nome: 'Luva de proteção', categoria: 'EPI', quantidade: 18, estoque_minimo: 30, preco: 12.9, data_cadastro: '2026-11-03' },
  { id: 3, nome: 'Óleo hidráulico 20L', categoria: 'Lubrificantes', quantidade: 12, estoque_minimo: 10, preco: 289.0, data_cadastro: '2026-11-05' },
  { id: 4, nome: 'Fita isolante', categoria: 'Elétrica', quantidade: 5, estoque_minimo: 20, preco: 6.5, data_cadastro: '2026-11-08' },
  { id: 5, nome: 'Capacete de segurança', categoria: 'EPI', quantidade: 42, estoque_minimo: 15, preco: 39.9, data_cadastro: '2026-11-10' },
  { id: 6, nome: 'Filtro de ar', categoria: 'Peças', quantidade: 8, estoque_minimo: 10, preco: 74.0, data_cadastro: '2026-11-12' },
];

export const movimentacoesMock = [
  { id: 1, produto_id: 1, tipo: 'ENTRADA', quantidade: 200, data: '2026-11-25T14:32' },
  { id: 2, produto_id: 2, tipo: 'SAIDA', quantidade: 12, data: '2026-11-25T11:10' },
  { id: 3, produto_id: 4, tipo: 'SAIDA', quantidade: 15, data: '2026-11-25T09:45' },
  { id: 4, produto_id: 5, tipo: 'ENTRADA', quantidade: 30, data: '2026-11-24T16:20' },
  { id: 5, produto_id: 6, tipo: 'SAIDA', quantidade: 4, data: '2026-11-24T10:05' },
  { id: 6, produto_id: 3, tipo: 'SAIDA', quantidade: 3, data: '2026-11-23T15:40' },
];
