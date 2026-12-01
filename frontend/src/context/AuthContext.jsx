import { createContext, useContext, useState } from 'react';
import * as api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const salvo = sessionStorage.getItem('smartstock_usuario');
    return salvo ? JSON.parse(salvo) : null;
  });

  async function entrar(email, senha) {
    const u = await api.login(email, senha);
    sessionStorage.setItem('smartstock_usuario', JSON.stringify(u));
    setUsuario(u);
  }

  function sair() {
    sessionStorage.removeItem('smartstock_usuario');
    setUsuario(null);
  }

  function atualizarPerfil(dados) {
    const u = { ...usuario, ...dados };
    sessionStorage.setItem('smartstock_usuario', JSON.stringify(u));
    setUsuario(u);
  }

  return (
    <AuthContext.Provider value={{ usuario, entrar, sair, atualizarPerfil }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
