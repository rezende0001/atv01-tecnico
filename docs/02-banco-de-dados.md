# Modelagem do Banco de Dados – SmartStock

Banco: **PostgreSQL**. O modelo foi atualizado na Atividade 8: saiu o script em MySQL e entraram os campos `descricao` e `observacao`.

![DER](img/der.png)

## Relacionamento
Um **produto** pode ter várias **movimentações** (1:N). Cada movimentação pertence a um único produto, ligada pela chave estrangeira `produto_id`. Ao excluir um produto, as movimentações dele também são excluídas (`ON DELETE CASCADE`).

## Tabela `produtos`
| Campo | Tipo | Descrição |
|---|---|---|
| id | SERIAL (PK) | Identificador do produto |
| nome | VARCHAR(100) | Nome do produto |
| categoria | VARCHAR(50) | Categoria do produto |
| descricao | TEXT | Descrição do produto |
| quantidade | INTEGER (>= 0) | Quantidade atual em estoque |
| estoque_minimo | INTEGER (>= 0) | Quantidade mínima antes de gerar alerta |
| preco | NUMERIC(10,2) | Preço unitário |
| data_cadastro | DATE | Data de cadastro (automática) |

## Tabela `movimentacoes`
| Campo | Tipo | Descrição |
|---|---|---|
| id | SERIAL (PK) | Identificador da movimentação |
| produto_id | INTEGER (FK) | Produto movimentado |
| tipo | VARCHAR(7): 'ENTRADA' ou 'SAIDA' | Tipo da movimentação |
| quantidade | INTEGER (> 0) | Quantidade movimentada |
| data | TIMESTAMP | Data e hora da movimentação |
| observacao | TEXT (opcional) | Observação |

Script de criação: [`database/schema.sql`](../database/schema.sql)
