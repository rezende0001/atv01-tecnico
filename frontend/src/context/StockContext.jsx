import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as api from '../services/api';
import { useAuth } from './AuthContext';

const StockContext = createContext(null);

export function StockProvider({ children }) {
  const { usuario } = useAuth();
  const [produtos, setProdutos] = useState([]);
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  // Busca produtos e movimentações na API
  const recarregar = useCallback(async () => {
    setCarregando(true);
    try {
      const [ps, ms] = await Promise.all([api.listarProdutos(), api.listarMovimentacoes()]);
      setProdutos(ps);
      setMovimentacoes(ms);
      setErro('');
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    if (usuario) recarregar();
  }, [usuario, recarregar]);

  async function salvarProduto(dados) {
    const { id, ...produto } = dados;
    if (id) await api.atualizarProduto(id, produto);
    else await api.criarProduto(produto);
    await recarregar();
  }

  async function excluirProduto(id) {
    await api.excluirProduto(id);
    await recarregar();
  }

  // A API registra a movimentação e atualiza o estoque no banco
  async function registrarMovimentacao(mov) {
    const resultado = await api.registrarMovimentacao(mov);
    await recarregar();
    return resultado;
  }

  return (
    <StockContext.Provider
      value={{ produtos, movimentacoes, carregando, erro, recarregar, salvarProduto, excluirProduto, registrarMovimentacao }}
    >
      {children}
    </StockContext.Provider>
  );
}

export const useStock = () => useContext(StockContext);
