import { useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Field from '../components/Field';
import PageHeader from '../components/PageHeader';
import Table from '../components/Table';
import { TipoMovimentacao } from '../components/Tag';
import { useStock } from '../context/StockContext';
import { dataHora } from '../utils/format';

const agora = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);

export default function Movimentacoes() {
  const { produtos, movimentacoes, registrarMovimentacao } = useStock();
  const [tipo, setTipo] = useState('ENTRADA');
  const [produtoId, setProdutoId] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [data, setData] = useState(agora());
  const [observacao, setObservacao] = useState('');
  const [msg, setMsg] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const produto = produtos.find((p) => p.id === Number(produtoId)) ?? produtos[0];
  const qtd = Number(quantidade) || 0;
  const apos = produto ? produto.quantidade + (tipo === 'ENTRADA' ? qtd : -qtd) : 0;

  async function handleSubmit(e) {
    e.preventDefault();
    setEnviando(true);
    try {
      // POST /api/movimentacoes — a API grava e atualiza o estoque no banco
      const r = await registrarMovimentacao({ produto_id: produto.id, tipo, quantidade: qtd, data, observacao });
      setMsg({ ok: true, texto: `${tipo === 'ENTRADA' ? 'Entrada' : 'Saída'} registrada. Estoque atual: ${r.estoque_atual}.` });
      setQuantidade('');
      setObservacao('');
    } catch (err) {
      setMsg({ ok: false, texto: err.message });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <PageHeader title="Movimentação de Estoque" subtitle="Registre entradas e saídas" />
      <div className="grid-side">
        <Card title="Nova movimentação">
          <form className="stack" onSubmit={handleSubmit}>
            <div className="segmented">
              <Button type="button" icon="entrada" variant={tipo === 'ENTRADA' ? 'primary' : 'secondary'} onClick={() => setTipo('ENTRADA')}>Entrada</Button>
              <Button type="button" icon="saida" variant={tipo === 'SAIDA' ? 'primary' : 'secondary'} onClick={() => setTipo('SAIDA')}>Saída</Button>
            </div>
            <Field label="Produto" as="select" value={produto?.id ?? ''} onChange={(e) => setProdutoId(e.target.value)}
              options={produtos.map((p) => ({ value: p.id, text: p.nome }))} />
            <div className="row-2">
              <Field label="Quantidade" type="number" min="1" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} required />
              <Field label="Data" type="datetime-local" value={data} onChange={(e) => setData(e.target.value)} required />
            </div>
            <Field label="Observação (opcional)" placeholder="Ex.: compra do fornecedor" value={observacao} onChange={(e) => setObservacao(e.target.value)} />
            {produto && (
              <p className="muted">
                Estoque atual: <b>{produto.quantidade}</b> → após:{' '}
                <b style={{ color: apos < 0 ? 'var(--red)' : 'var(--green)' }}>{apos}</b>
              </p>
            )}
            {msg && <p className={msg.ok ? 'form-success' : 'form-error'}>{msg.texto}</p>}
            <Button type="submit" full disabled={enviando || !produto}>{enviando ? 'Registrando...' : 'Registrar movimentação'}</Button>
          </form>
        </Card>

        <Card title="Histórico de movimentações">
          <Table
            columns={[
              { key: 'data', label: 'Data', render: (m) => dataHora(m.data) },
              { key: 'produto_nome', label: 'Produto' },
              { key: 'tipo', label: 'Tipo', render: (m) => <TipoMovimentacao tipo={m.tipo} /> },
              { key: 'quantidade', label: 'Qtd' },
              { key: 'observacao', label: 'Observação', render: (m) => m.observacao || '—' },
            ]}
            rows={movimentacoes}
          />
        </Card>
      </div>
    </>
  );
}
