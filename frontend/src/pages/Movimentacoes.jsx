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
  const { produtos, movimentacoes, registrarMovimentacao, nomeProduto } = useStock();
  const [tipo, setTipo] = useState('ENTRADA');
  const [produtoId, setProdutoId] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [data, setData] = useState(agora());
  const [msg, setMsg] = useState(null);

  const produto = produtos.find((p) => p.id === Number(produtoId)) ?? produtos[0];
  const qtd = Number(quantidade) || 0;
  const apos = produto ? produto.quantidade + (tipo === 'ENTRADA' ? qtd : -qtd) : 0;

  function handleSubmit(e) {
    e.preventDefault();
    try {
      registrarMovimentacao({ produto_id: produto.id, tipo, quantidade: qtd, data });
      setMsg({ ok: true, texto: `${tipo === 'ENTRADA' ? 'Entrada' : 'Saída'} registrada com sucesso.` });
      setQuantidade('');
    } catch (err) {
      setMsg({ ok: false, texto: err.message });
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
            {produto && (
              <p className="muted">
                Estoque atual: <b>{produto.quantidade}</b> → após:{' '}
                <b style={{ color: apos < 0 ? 'var(--red)' : 'var(--green)' }}>{apos}</b>
              </p>
            )}
            {msg && <p className={msg.ok ? 'form-success' : 'form-error'}>{msg.texto}</p>}
            <Button type="submit" full>Registrar movimentação</Button>
          </form>
        </Card>

        <Card title="Histórico de movimentações">
          <Table
            columns={[
              { key: 'data', label: 'Data', render: (m) => dataHora(m.data) },
              { key: 'produto', label: 'Produto', render: (m) => nomeProduto(m.produto_id) },
              { key: 'tipo', label: 'Tipo', render: (m) => <TipoMovimentacao tipo={m.tipo} /> },
              { key: 'quantidade', label: 'Qtd' },
            ]}
            rows={movimentacoes}
          />
        </Card>
      </div>
    </>
  );
}
