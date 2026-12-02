// Documentação OpenAPI (Swagger) da API SmartStock
const erro = (descricao, exemplo) => ({
  description: descricao,
  content: { 'application/json': { schema: { $ref: '#/components/schemas/Erro' }, example: { erro: exemplo } } },
});

const idParam = { name: 'id', in: 'path', required: true, description: 'ID do produto', schema: { type: 'integer', example: 1 } };

export default {
  openapi: '3.0.3',
  info: {
    title: 'SmartStock API',
    version: '1.0.0',
    description: 'API REST da plataforma SmartStock: gestão de produtos, movimentações de estoque e indicadores do dashboard.',
  },
  servers: [{ url: '/', description: 'Servidor atual' }],
  tags: [
    { name: 'Produtos', description: 'Cadastro, consulta, atualização, exclusão e pesquisa de produtos' },
    { name: 'Movimentações', description: 'Entradas e saídas de estoque' },
    { name: 'Dashboard', description: 'Indicadores do estoque' },
  ],
  paths: {
    '/api/produtos': {
      get: {
        tags: ['Produtos'],
        summary: 'Listar e pesquisar produtos',
        parameters: [{ name: 'busca', in: 'query', required: false, description: 'Texto para pesquisar no nome, categoria ou descrição', schema: { type: 'string', example: 'luva' } }],
        responses: {
          200: { description: 'Lista de produtos', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Produto' } } } } },
        },
      },
      post: {
        tags: ['Produtos'],
        summary: 'Cadastrar produto',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProdutoEntrada' } } } },
        responses: {
          201: { description: 'Produto cadastrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Produto' } } } },
          400: erro('Dados inválidos', 'Campos obrigatórios: nome, descricao.'),
        },
      },
    },
    '/api/produtos/{id}': {
      get: {
        tags: ['Produtos'],
        summary: 'Buscar produto pelo ID',
        parameters: [idParam],
        responses: {
          200: { description: 'Produto encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Produto' } } } },
          404: erro('Produto não encontrado', 'Produto não encontrado.'),
        },
      },
      put: {
        tags: ['Produtos'],
        summary: 'Atualizar produto',
        parameters: [idParam],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProdutoEntrada' } } } },
        responses: {
          200: { description: 'Produto atualizado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Produto' } } } },
          400: erro('Dados inválidos', 'O campo preco deve ser um número maior ou igual a zero.'),
          404: erro('Produto não encontrado', 'Produto não encontrado.'),
        },
      },
      delete: {
        tags: ['Produtos'],
        summary: 'Excluir produto',
        description: 'Exclui o produto e o histórico de movimentações dele.',
        parameters: [idParam],
        responses: {
          204: { description: 'Produto excluído' },
          404: erro('Produto não encontrado', 'Produto não encontrado.'),
        },
      },
    },
    '/api/movimentacoes': {
      get: {
        tags: ['Movimentações'],
        summary: 'Histórico de movimentações',
        description: 'Lista todas as movimentações, da mais recente para a mais antiga.',
        responses: {
          200: { description: 'Histórico', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Movimentacao' } } } } },
        },
      },
      post: {
        tags: ['Movimentações'],
        summary: 'Registrar entrada ou saída',
        description: 'Registra a movimentação e atualiza automaticamente a quantidade em estoque do produto. Saídas maiores que o estoque são recusadas.',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/MovimentacaoEntrada' } } } },
        responses: {
          201: {
            description: 'Movimentação registrada',
            content: { 'application/json': { schema: { allOf: [{ $ref: '#/components/schemas/Movimentacao' }, { type: 'object', properties: { estoque_atual: { type: 'integer', example: 68 } } }] } } },
          },
          400: erro('Dados inválidos ou estoque insuficiente', 'Estoque insuficiente. Disponível: 18.'),
          404: erro('Produto não encontrado', 'Produto não encontrado.'),
        },
      },
    },
    '/api/dashboard': {
      get: {
        tags: ['Dashboard'],
        summary: 'Indicadores do dashboard',
        description: 'Total de produtos, quantidade total em estoque, produtos com estoque baixo e últimas movimentações.',
        responses: {
          200: { description: 'Indicadores', content: { 'application/json': { schema: { $ref: '#/components/schemas/Dashboard' } } } },
        },
      },
    },
  },
  components: {
    schemas: {
      Produto: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 2 },
          nome: { type: 'string', example: 'Luva de proteção' },
          categoria: { type: 'string', example: 'EPI' },
          descricao: { type: 'string', example: 'Luva de vaqueta para proteção das mãos' },
          quantidade: { type: 'integer', example: 18 },
          estoque_minimo: { type: 'integer', example: 30 },
          preco: { type: 'number', example: 12.9 },
          data_cadastro: { type: 'string', format: 'date', example: '2026-11-03' },
        },
      },
      ProdutoEntrada: {
        type: 'object',
        required: ['nome', 'categoria', 'descricao', 'quantidade', 'estoque_minimo', 'preco'],
        properties: {
          nome: { type: 'string', example: 'Disjuntor 20A' },
          categoria: { type: 'string', example: 'Elétrica' },
          descricao: { type: 'string', example: 'Disjuntor monopolar 20A curva C' },
          quantidade: { type: 'integer', minimum: 0, example: 40 },
          estoque_minimo: { type: 'integer', minimum: 0, example: 10 },
          preco: { type: 'number', minimum: 0, example: 32.5 },
        },
      },
      Movimentacao: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 7 },
          produto_id: { type: 'integer', example: 2 },
          produto_nome: { type: 'string', example: 'Luva de proteção' },
          tipo: { type: 'string', enum: ['ENTRADA', 'SAIDA'], example: 'ENTRADA' },
          quantidade: { type: 'integer', example: 50 },
          data: { type: 'string', example: '2026-12-02T10:30' },
          observacao: { type: 'string', nullable: true, example: 'Compra do fornecedor' },
        },
      },
      MovimentacaoEntrada: {
        type: 'object',
        required: ['produto_id', 'tipo', 'quantidade'],
        properties: {
          produto_id: { type: 'integer', example: 2 },
          tipo: { type: 'string', enum: ['ENTRADA', 'SAIDA'], example: 'ENTRADA' },
          quantidade: { type: 'integer', minimum: 1, example: 50 },
          data: { type: 'string', description: 'Opcional. Se não for enviada, usa a data e hora atual.', example: '2026-12-02T10:30' },
          observacao: { type: 'string', description: 'Opcional', example: 'Compra do fornecedor' },
        },
      },
      Dashboard: {
        type: 'object',
        properties: {
          total_produtos: { type: 'integer', example: 6 },
          quantidade_total: { type: 'integer', example: 535 },
          valor_total: { type: 'number', example: 6158 },
          total_movimentacoes: { type: 'integer', example: 6 },
          produtos_estoque_baixo: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'integer', example: 4 },
                nome: { type: 'string', example: 'Fita isolante' },
                categoria: { type: 'string', example: 'Elétrica' },
                quantidade: { type: 'integer', example: 5 },
                estoque_minimo: { type: 'integer', example: 20 },
              },
            },
          },
          ultimas_movimentacoes: { type: 'array', items: { $ref: '#/components/schemas/Movimentacao' } },
        },
      },
      Erro: { type: 'object', properties: { erro: { type: 'string', example: 'Mensagem do erro.' } } },
    },
  },
};
