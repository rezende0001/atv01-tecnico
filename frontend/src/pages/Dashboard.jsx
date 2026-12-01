import Card from '../components/Card';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import Table from '../components/Table';
import { TipoMovimentacao } from '../components/Tag';
import { useStock } from '../context/StockContext';
import { dataHora, estoqueBaixo, moeda, numero } from '../utils/format';

export default function Dashboard() {
  const { produtos, movimentacoes, nomeProduto } = useStock();

  const totalItens = produtos.reduce((s, p) => s + p.quantidade, 0);
  const valorTotal = produtos.reduce((s, p) => s + p.quantidade * p.preco, 0);
  const baixos = produtos.filter(estoqueBaixo);
  const recentes = movimentacoes.slice(0, 5);

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Visão geral do estoque" />

      <div className="grid-stats">
        <StatCard label="Total de produtos" value={produtos.length} hint="itens cadastrados" />
        <StatCard label="Quantidade em estoque" value={numero(totalItens)} hint={`Valor: ${moeda(valorTotal)}`} />
        <StatCard label="Estoque baixo" value={baixos.length} color="var(--red)" hint="precisam de reposição" />
        <StatCard label="Movimentações" value={movimentacoes.length} color="var(--green)" hint="registradas" />
      </div>

      <div className="grid-2">
        <Card title="Movimentações recentes">
          <Table
            columns={[
              { key: 'data', label: 'Data', render: (m) => dataHora(m.data) },
              { key: 'produto', label: 'Produto', render: (m) => nomeProduto(m.produto_id) },
              { key: 'tipo', label: 'Tipo', render: (m) => <TipoMovimentacao tipo={m.tipo} /> },
              { key: 'quantidade', label: 'Qtd' },
            ]}
            rows={recentes}
          />
        </Card>

        <Card title={<><Icon name="alerta" size={16} /> Alertas de reposição</>}>
          {baixos.length === 0 && <p className="muted">Nenhum produto abaixo do mínimo.</p>}
          <div className="alerts">
            {baixos.map((p) => (
              <div key={p.id} className="alert">
                <div className="alert-row">
                  <strong>{p.nome}</strong>
                  <span>{p.quantidade} / mín {p.estoque_minimo}</span>
                </div>
                <div className="bar">
                  <div style={{ width: `${Math.min(100, (p.quantidade / p.estoque_minimo) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
