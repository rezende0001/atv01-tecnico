import { useStock } from '../context/StockContext';
import Button from './Button';

// Mostra um aviso quando a API não responde
export default function ApiStatus() {
  const { erro, recarregar } = useStock();
  if (!erro) return null;
  return (
    <div className="api-error">
      <span>{erro}</span>
      <Button variant="secondary" onClick={recarregar}>Tentar de novo</Button>
    </div>
  );
}
