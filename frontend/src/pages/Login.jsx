import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Field from '../components/Field';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { usuario, entrar } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  if (usuario) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await entrar(email, senha);
      navigate('/dashboard');
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="login">
      <div className="login-hero">
        <Logo size={40} />
        <p>Plataforma inteligente de gestão de estoque. Controle produtos, movimentações e reposições em um só lugar.</p>
      </div>
      <div className="login-form-area">
        <form className="card login-card" onSubmit={handleSubmit}>
          <div className="only-mobile login-logo"><Logo size={28} /></div>
          <h1>Entrar</h1>
          <p className="muted">Acesse sua conta</p>
          <Field label="E-mail" type="email" placeholder="seu@email.com" value={email}
            onChange={(e) => setEmail(e.target.value)} required />
          <Field label="Senha" type="password" placeholder="••••••••" value={senha}
            onChange={(e) => setSenha(e.target.value)} required />
          {erro && <p className="form-error">{erro}</p>}
          <a href="#" className="link-right" onClick={(e) => e.preventDefault()}>Esqueci minha senha</a>
          <Button type="submit" full>Entrar</Button>
        </form>
      </div>
    </div>
  );
}
