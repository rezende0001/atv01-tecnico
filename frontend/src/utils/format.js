export const moeda = (v) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const numero = (v) => v.toLocaleString('pt-BR');

export const dataHora = (iso) => {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) +
    ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
};

export const estoqueBaixo = (p) => p.quantidade <= p.estoque_minimo;

export const iniciais = (nome) =>
  nome.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join('');
