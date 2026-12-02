import { Navigate } from 'react-router-dom';
import { telaInicial, useAuth } from '../AuthContext.jsx';

// Sem login vai para /login; com papel diferente do permitido vai para a tela do próprio papel.
// É só experiência de uso: a permissão de verdade é conferida no backend.
export default function RotaProtegida({ papel, children }) {
  const { usuario } = useAuth();

  if (!usuario) return <Navigate to="/login" replace />;
  if (papel && usuario.papel !== papel) {
    return <Navigate to={telaInicial(usuario.papel)} replace />;
  }
  return children;
}
