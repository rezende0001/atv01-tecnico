import { useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Field from '../components/Field';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';

export default function Configuracoes() {
  const { usuario, atualizarPerfil } = useAuth();
  const [nome, setNome] = useState(usuario?.nome ?? '');
  const [email, setEmail] = useState(usuario?.email ?? '');
  const [salvo, setSalvo] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    atualizarPerfil({ nome, email });
    setSalvo(true);
  }

  return (
    <>
      <PageHeader title="Configurações" subtitle="Dados da sua conta" />
      <Card title="Perfil" className="card-narrow">
        <form className="stack" onSubmit={handleSubmit}>
          <Field label="Nome" value={nome} onChange={(e) => { setNome(e.target.value); setSalvo(false); }} required />
          <Field label="E-mail" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setSalvo(false); }} required />
          {salvo && <p className="form-success">Dados salvos.</p>}
          <div><Button type="submit">Salvar alterações</Button></div>
        </form>
      </Card>
    </>
  );
}
