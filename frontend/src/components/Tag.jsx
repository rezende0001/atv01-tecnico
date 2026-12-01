const tipos = {
  normal: 'Normal',
  repor: 'Repor',
  entrada: 'Entrada',
  saida: 'Saída',
  breve: 'Em breve',
};

export default function Tag({ type, children }) {
  return <span className={`tag tag-${type}`}>{children ?? tipos[type]}</span>;
}

export const StatusEstoque = ({ produto }) =>
  produto.quantidade <= produto.estoque_minimo ? <Tag type="repor" /> : <Tag type="normal" />;

export const TipoMovimentacao = ({ tipo }) =>
  tipo === 'ENTRADA' ? <Tag type="entrada" /> : <Tag type="saida" />;
