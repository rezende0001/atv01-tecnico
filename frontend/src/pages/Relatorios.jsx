import { useState } from 'react';
import Card from '../components/Card';
import Field from '../components/Field';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import Table from '../components/Table';
import { StatusEstoque } from '../components/Tag';
import { useStock } from '../context/StockContext';
import { CATEGORIAS } from '../data/categorias';
import { estoqueBaixo, moeda, numero } from '../utils/format';

export default function Relatorios() {
  const { produtos, movimentacoes } = useStock();
  const [categoria, setCategoria] = useState('');

  const lista = produtos.filter((p) => !categoria || p.categoria === categoria);
  const baixos = lista.filter(estoqueBaixo);
  const entradas = movimentacoes.filter((m) => m.tipo === 'ENTRADA').reduce((s, m) => s + m.quantidade, 0);
  const saidas = movimentacoes.filter((m) => m.tipo === 'SAIDA').reduce((s, m) => s + m.quantidade, 0);

  // Resumo das movimentações por produto
  const resumo = produtos
    .map((p) => {
      const ms = movimentacoes.filter((m) => m.produto_id === p.id);
      const ent = ms.filter((m) => m.tipo === 'ENTRADA').reduce((s, m) => s + m.quantidade, 0);
      const sai = ms.filter((m) => m.tipo === 'SAIDA').reduce((s, m) => s + m.quantidade, 0);
      return { id: p.id, nome: p.nome, entradas: ent, saidas: sai, saldo: ent - sai, total: ms.length };
    })
    .filter((r) => r.total > 0);

  return (
    <>
      <PageHeader
        title="Relatórios"
        subtitle="Relatórios gerenciais de estoque"
        action={
          <div className="header-filter">
            <Field label="Categoria" as="select" value={categoria} onChange={(e) => setCategoria(e.target.value)}
              options={[{ value: '', text: 'Todas' }, ...CATEGORIAS]} />
          </div>
        }
      />

      <div className="grid-stats">
        <StatCard label="Produtos cadastrados" value={lista.length} />
        <StatCard label="Estoque baixo" value={baixos.length} color="var(--red)" />
        <StatCard label="Total de entradas" value={`${numero(entradas)} un.`} color="var(--green)" />
        <StatCard label="Total de saídas" value={`${numero(saidas)} un.`} color="var(--orange)" />
      </div>

      <Card title="Produtos cadastrados">
        <Table
          columns={[
            { key: 'nome', label: 'Produto' },
            { key: 'categoria', label: 'Categoria' },
            { key: 'quantidade', label: 'Qtd' },
            { key: 'valor', label: 'Valor em estoque', render: (p) => moeda(p.quantidade * p.preco) },
            { key: 'status', label: 'Status', render: (p) => <StatusEstoque produto={p} /> },
          ]}
          rows={lista}
        />
      </Card>

      <div className="grid-2 grid-equal">
        <Card title="Produtos com estoque baixo">
          <Table
            columns={[
              { key: 'nome', label: 'Produto' },
              { key: 'quantidade', label: 'Qtd atual' },
              { key: 'estoque_minimo', label: 'Mínimo' },
              { key: 'falta', label: 'Repor', render: (p) => p.estoque_minimo - p.quantidade > 0 ? p.estoque_minimo - p.quantidade : '—' },
            ]}
            rows={baixos}
            empty="Nenhum produto com estoque baixo."
          />
        </Card>
        <Card title="Resumo das movimentações">
          <Table
            columns={[
              { key: 'nome', label: 'Produto' },
              { key: 'entradas', label: 'Entradas' },
              { key: 'saidas', label: 'Saídas' },
              { key: 'saldo', label: 'Saldo' },
            ]}
            rows={resumo}
          />
        </Card>
      </div>
    </>
  );
}
