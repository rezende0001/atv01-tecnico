import { useEffect, useState } from 'react';
import Card from '../components/Card';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import Table from '../components/Table';
import { TipoMovimentacao } from '../components/Tag';
import { useStock } from '../context/StockContext';
import { buscarDashboard } from '../services/api';
import { dataHora, moeda, numero } from '../utils/format';

export default function Dashboard() {
  const { movimentacoes, produtos } = useStock();
  const [dados, setDados] = useState(null);

  // Indicadores calculados pela API (GET /api/dashboard)
  useEffect(() => {
    buscarDashboard().then(setDados).catch(() => setDados(null));
  }, [movimentacoes, produtos]);

  const d = dados ?? { total_produtos: '—', quantidade_total: 0, valor_total: 0, total_movimentacoes: '—', produtos_estoque_baixo: [], ultimas_movimentacoes: [] };

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Visão geral do estoque" />

      <div className="grid-stats">
        <StatCard label="Total de produtos" value={d.total_produtos} hint="itens cadastrados" />
        <StatCard label="Quantidade em estoque" value={numero(d.quantidade_total)} hint={`Valor: ${moeda(d.valor_total)}`} />
        <StatCard label="Estoque baixo" value={dados ? d.produtos_estoque_baixo.length : '—'} color="var(--red)" hint="precisam de reposição" />
        <StatCard label="Movimentações" value={d.total_movimentacoes} color="var(--green)" hint="registradas" />
      </div>

      <div className="grid-2">
        <Card title="Últimas movimentações">
          <Table
            columns={[
              { key: 'data', label: 'Data', render: (m) => dataHora(m.data) },
              { key: 'produto_nome', label: 'Produto' },
              { key: 'tipo', label: 'Tipo', render: (m) => <TipoMovimentacao tipo={m.tipo} /> },
              { key: 'quantidade', label: 'Qtd' },
            ]}
            rows={d.ultimas_movimentacoes}
          />
        </Card>

        <Card title={<><Icon name="alerta" size={16} /> Alertas de reposição</>}>
          {dados && d.produtos_estoque_baixo.length === 0 && <p className="muted">Nenhum produto abaixo do mínimo.</p>}
          <div className="alerts">
            {d.produtos_estoque_baixo.map((p) => (
              <div key={p.id} className="alert">
                <div className="alert-row">
                  <strong>{p.nome}</strong>
                  <span>{p.quantidade} / mín {p.estoque_minimo}</span>
                </div>
                <div className="bar">
                  <div style={{ width: `${p.estoque_minimo ? Math.min(100, (p.quantidade / p.estoque_minimo) * 100) : 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
