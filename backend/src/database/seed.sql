-- Dados de exemplo (só são inseridos quando o banco está vazio).
-- As quantidades já são o saldo atual; as movimentações abaixo são o histórico.

INSERT INTO produtos (nome, categoria, descricao, quantidade, estoque_minimo, preco, data_cadastro) VALUES
  ('Parafuso M8', 'Ferragens', 'Parafuso sextavado M8 x 30 mm, aço zincado', 450, 100, 0.35, '2026-11-02'),
  ('Luva de proteção', 'EPI', 'Luva de vaqueta para proteção das mãos', 18, 30, 12.90, '2026-11-03'),
  ('Óleo hidráulico 20L', 'Lubrificantes', 'Óleo hidráulico ISO 68, balde de 20 litros', 12, 10, 289.00, '2026-11-05'),
  ('Fita isolante', 'Elétrica', 'Fita isolante preta 19 mm x 20 m', 5, 20, 6.50, '2026-11-08'),
  ('Capacete de segurança', 'EPI', 'Capacete com aba frontal e carneira ajustável', 42, 15, 39.90, '2026-11-10'),
  ('Filtro de ar', 'Peças', 'Filtro de ar para motor de empilhadeira', 8, 10, 74.00, '2026-11-12');

INSERT INTO movimentacoes (produto_id, tipo, quantidade, data, observacao)
SELECT p.id, m.tipo, m.quantidade, m.data::timestamp, m.observacao
FROM (VALUES
  ('Parafuso M8', 'ENTRADA', 200, '2026-11-25 14:32', 'Compra do fornecedor'),
  ('Luva de proteção', 'SAIDA', 12, '2026-11-25 11:10', 'Entregue para a equipe de manutenção'),
  ('Fita isolante', 'SAIDA', 15, '2026-11-25 09:45', NULL),
  ('Capacete de segurança', 'ENTRADA', 30, '2026-11-24 16:20', 'Reposição'),
  ('Filtro de ar', 'SAIDA', 4, '2026-11-24 10:05', NULL),
  ('Óleo hidráulico 20L', 'SAIDA', 3, '2026-11-23 15:40', NULL)
) AS m(nome, tipo, quantidade, data, observacao)
JOIN produtos p ON p.nome = m.nome;
