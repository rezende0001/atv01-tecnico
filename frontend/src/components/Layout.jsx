import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { iniciais } from '../utils/format';
import Icon from './Icon';
import Logo from './Logo';
import Sidebar from './Sidebar';

export default function Layout() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { usuario } = useAuth();

  return (
    <div className="app">
      <Sidebar aberto={menuAberto} onFechar={() => setMenuAberto(false)} />
      <div className="main">
        <header className="topbar">
          <button className="icon-btn only-mobile" onClick={() => setMenuAberto(true)} aria-label="Abrir menu">
            <Icon name="menu" />
          </button>
          <span className="only-mobile"><Logo size={18} /></span>
          <div className="user">
            <div className="avatar">{iniciais(usuario?.nome ?? 'U')}</div>
            <span className="user-name">{usuario?.nome?.split(' ')[0]}</span>
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
