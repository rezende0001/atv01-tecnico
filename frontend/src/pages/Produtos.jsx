import { useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Field from '../components/Field';
import PageHeader from '../components/PageHeader';
import Table from '../components/Table';
import { StatusEstoque } from '../components/Tag';
import { useStock } from '../context/StockContext';
import { CATEGORIAS } from '../data/mockData';
import { moeda } from '../utils/format';

const vazio = { nome: '', categoria: CATEGORIAS[0], quantidade: '', estoque_minimo: '', preco: '' };

export default function Produtos() {
  const { produtos, salvarProduto, excluirProduto } = useStock();
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');
  const [form, setForm] = useState(null); // null = formulário fechado

  const filtrados = produtos.filter(
    (p) => p.nome.toLowerCase().includes(busca.toLowerCase()) && (!categoria || p.categoria === categoria)
  );

  const alterar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  function handleSalvar(e) {
    e.preventDefault();
    salvarProduto({
      ...form,
      quantidade: Number(form.quantidade),
      estoque_minimo: Number(form.estoque_minimo),
      preco: Number(String(form.preco).replace(',', '.')),
    });
    setForm(null);
  }

  function handleExcluir(p) {
    if (window.confirm(`Excluir o produto "${p.nome}"?`)) excluirProduto(p.id);
  }

  return (
    <>
      <PageHeader
        title="Gestão de Produtos"
        subtitle="Cadastre, consulte, edite e exclua produtos"
        action={<Button icon="mais" onClick={() => setForm(vazio)}>Novo produto</Button>}
      />

      {form && (
        <Card title={form.id ? 'Editar produto' : 'Novo produto'}>
          <form className="form-grid" onSubmit={handleSalvar}>
            <Field label="Nome" value={form.nome} onChange={alterar('nome')} required />
            <Field label="Categoria" as="select" options={CATEGORIAS} value={form.categoria} onChange={alterar('categoria')} />
            <Field label="Quantidade" type="number" min="0" value={form.quantidade} onChange={alterar('quantidade')} required />
            <Field label="Estoque mínimo" type="number" min="0" value={form.estoque_minimo} onChange={alterar('estoque_minimo')} required />
            <Field label="Preço (R$)" type="number" min="0" step="0.01" value={form.preco} onChange={alterar('preco')} required />
            <div className="form-actions">
              <Button type="submit">Salvar</Button>
              <Button type="button" variant="secondary" onClick={() => setForm(null)}>Cancelar</Button>
            </div>
          </form>
        </Card>
      )}

      <Card>
        <div className="filters">
          <Field label="Buscar" placeholder="Nome do produto..." value={busca} onChange={(e) => setBusca(e.target.value)} />
          <Field label="Categoria" as="select" value={categoria} onChange={(e) => setCategoria(e.target.value)}
            options={[{ value: '', text: 'Todas' }, ...CATEGORIAS]} />
        </div>
        <Table
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'nome', label: 'Nome' },
            { key: 'categoria', label: 'Categoria' },
            { key: 'quantidade', label: 'Qtd' },
            { key: 'estoque_minimo', label: 'Est. mínimo' },
            { key: 'preco', label: 'Preço', render: (p) => moeda(p.preco) },
            { key: 'status', label: 'Status', render: (p) => <StatusEstoque produto={p} /> },
            {
              key: 'acoes', label: 'Ações', render: (p) => (
                <div className="row-actions">
                  <button className="link" onClick={() => { setForm({ ...p }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Editar</button>
                  <button className="link link-danger" onClick={() => handleExcluir(p)}>Excluir</button>
                </div>
              ),
            },
          ]}
          rows={filtrados}
        />
      </Card>
    </>
  );
}
