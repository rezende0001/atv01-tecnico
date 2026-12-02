import { useEffect, useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Field from '../components/Field';
import PageHeader from '../components/PageHeader';
import Table from '../components/Table';
import { StatusEstoque } from '../components/Tag';
import { useStock } from '../context/StockContext';
import { CATEGORIAS } from '../data/categorias';
import { listarProdutos } from '../services/api';
import { moeda } from '../utils/format';

const vazio = { nome: '', categoria: CATEGORIAS[0], descricao: '', quantidade: '', estoque_minimo: '', preco: '' };

export default function Produtos() {
  const { produtos, salvarProduto, excluirProduto } = useStock();
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');
  const [resultado, setResultado] = useState(null); // resultado da pesquisa na API
  const [form, setForm] = useState(null); // null = formulário fechado
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);

  // Pesquisa pela API (GET /api/produtos?busca=...)
  useEffect(() => {
    if (!busca.trim()) { setResultado(null); return; }
    const t = setTimeout(() => {
      listarProdutos(busca.trim()).then(setResultado).catch((e) => setErro(e.message));
    }, 300);
    return () => clearTimeout(t);
  }, [busca, produtos]);

  const lista = (resultado ?? produtos).filter((p) => !categoria || p.categoria === categoria);

  const alterar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  async function handleSalvar(e) {
    e.preventDefault();
    setSalvando(true);
    try {
      await salvarProduto({
        id: form.id,
        nome: form.nome,
        categoria: form.categoria,
        descricao: form.descricao,
        quantidade: Number(form.quantidade),
        estoque_minimo: Number(form.estoque_minimo),
        preco: Number(String(form.preco).replace(',', '.')),
      });
      setForm(null);
      setErro('');
    } catch (err) {
      setErro(err.message);
    } finally {
      setSalvando(false);
    }
  }

  async function handleExcluir(p) {
    if (!window.confirm(`Excluir o produto "${p.nome}"?`)) return;
    try {
      await excluirProduto(p.id);
      setErro('');
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <>
      <PageHeader
        title="Gestão de Produtos"
        subtitle="Cadastre, consulte, edite e exclua produtos"
        action={<Button icon="mais" onClick={() => { setForm(vazio); setErro(''); }}>Novo produto</Button>}
      />

      {erro && <p className="api-error">{erro}</p>}

      {form && (
        <Card title={form.id ? 'Editar produto' : 'Novo produto'}>
          <form className="form-grid" onSubmit={handleSalvar}>
            <Field label="Nome" value={form.nome} onChange={alterar('nome')} required />
            <Field label="Categoria" as="select" options={CATEGORIAS} value={form.categoria} onChange={alterar('categoria')} />
            <Field label="Quantidade" type="number" min="0" value={form.quantidade} onChange={alterar('quantidade')} required />
            <Field label="Estoque mínimo" type="number" min="0" value={form.estoque_minimo} onChange={alterar('estoque_minimo')} required />
            <Field label="Preço (R$)" type="number" min="0" step="0.01" value={form.preco} onChange={alterar('preco')} required />
            <Field label="Descrição" as="textarea" className="field-full" value={form.descricao} onChange={alterar('descricao')} required />
            <div className="form-actions">
              <Button type="submit" disabled={salvando}>{salvando ? 'Salvando...' : 'Salvar'}</Button>
              <Button type="button" variant="secondary" onClick={() => setForm(null)}>Cancelar</Button>
            </div>
          </form>
        </Card>
      )}

      <Card>
        <div className="filters">
          <Field label="Pesquisar" placeholder="Nome, categoria ou descrição..." value={busca} onChange={(e) => setBusca(e.target.value)} />
          <Field label="Categoria" as="select" value={categoria} onChange={(e) => setCategoria(e.target.value)}
            options={[{ value: '', text: 'Todas' }, ...CATEGORIAS]} />
        </div>
        <Table
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'nome', label: 'Nome', render: (p) => <>{p.nome}<span className="cell-sub">{p.descricao}</span></> },
            { key: 'categoria', label: 'Categoria' },
            { key: 'quantidade', label: 'Qtd' },
            { key: 'estoque_minimo', label: 'Est. mínimo' },
            { key: 'preco', label: 'Preço', render: (p) => moeda(p.preco) },
            { key: 'status', label: 'Status', render: (p) => <StatusEstoque produto={p} /> },
            {
              key: 'acoes', label: 'Ações', render: (p) => (
                <div className="row-actions">
                  <button className="link" onClick={() => { setForm({ ...p }); setErro(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Editar</button>
                  <button className="link link-danger" onClick={() => handleExcluir(p)}>Excluir</button>
                </div>
              ),
            },
          ]}
          rows={lista}
        />
      </Card>
    </>
  );
}
