import { createContext, useContext, useEffect, useState } from 'react';
import * as api from '../services/api';

const StockContext = createContext(null);

export function StockProvider({ children }) {
  const [produtos, setProdutos] = useState([]);
  const [movimentacoes, setMovimentacoes] = useState([]);

  useEffect(() => {
    api.listarProdutos().then(setProdutos);
    api.listarMovimentacoes().then(setMovimentacoes);
  }, []);

  const proximoId = (lista) => Math.max(0, ...lista.map((i) => i.id)) + 1;

  function salvarProduto(dados) {
    if (dados.id) {
      setProdutos((ps) => ps.map((p) => (p.id === dados.id ? { ...p, ...dados } : p)));
    } else {
      const novo = { ...dados, id: proximoId(produtos), data_cadastro: new Date().toISOString().slice(0, 10) };
      setProdutos((ps) => [...ps, novo]);
    }
  }

  function excluirProduto(id) {
    setProdutos((ps) => ps.filter((p) => p.id !== id));
    setMovimentacoes((ms) => ms.filter((m) => m.produto_id !== id));
  }

  // Registra entrada/saída e atualiza a quantidade do produto
  function registrarMovimentacao({ produto_id, tipo, quantidade, data }) {
    const produto = produtos.find((p) => p.id === produto_id);
    if (!produto) throw new Error('Produto não encontrado.');
    if (tipo === 'SAIDA' && quantidade > produto.quantidade) {
      throw new Error(`Estoque insuficiente. Disponível: ${produto.quantidade}.`);
    }
    const delta = tipo === 'ENTRADA' ? quantidade : -quantidade;
    setProdutos((ps) => ps.map((p) => (p.id === produto_id ? { ...p, quantidade: p.quantidade + delta } : p)));
    setMovimentacoes((ms) => [{ id: proximoId(ms), produto_id, tipo, quantidade, data }, ...ms]);
  }

  const nomeProduto = (id) => produtos.find((p) => p.id === id)?.nome ?? '—';

  return (
    <StockContext.Provider
      value={{ produtos, movimentacoes, salvarProduto, excluirProduto, registrarMovimentacao, nomeProduto }}
    >
      {children}
    </StockContext.Provider>
  );
}

export const useStock = () => useContext(StockContext);
