import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from './Icon';
import Logo from './Logo';

const menu = [
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { to: '/produtos', label: 'Produtos', icon: 'produtos' },
  { to: '/movimentacoes', label: 'Movimentações', icon: 'movimentacoes' },
  { to: '/relatorios', label: 'Relatórios', icon: 'relatorios' },
  { to: '/configuracoes', label: 'Configurações', icon: 'configuracoes' },
];

export default function Sidebar({ aberto, onFechar }) {
  const { sair } = useAuth();
  const navigate = useNavigate();

  function handleSair() {
    sair();
    navigate('/login');
  }

  return (
    <>
      <div className={`overlay${aberto ? ' show' : ''}`} onClick={onFechar} />
      <aside className={`sidebar${aberto ? ' open' : ''}`}>
        <div className="sidebar-top">
          <Logo />
          <button className="icon-btn only-mobile" onClick={onFechar} aria-label="Fechar menu">
            <Icon name="fechar" />
          </button>
        </div>
        <nav>
          {menu.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={onFechar}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="nav-item nav-sair" onClick={handleSair}>
          <Icon name="sair" />
          Sair
        </button>
      </aside>
    </>
  );
}
