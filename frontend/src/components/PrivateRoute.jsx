import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Bloqueia as telas internas para quem não fez login
export default function PrivateRoute({ children }) {
  const { usuario } = useAuth();
  return usuario ? children : <Navigate to="/login" replace />;
}
