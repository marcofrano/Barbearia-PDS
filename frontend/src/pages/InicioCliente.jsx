import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

export default function InicioCliente() {
  const { usuario } = useAuth();

  return (
    <section>
      <h1>Olá, {usuario.nome}!</h1>
      <p>Bem-vindo à Barbearia. Escolha uma opção no menu acima ou nos atalhos abaixo:</p>
      <p>
        <Link to="/servicos">Ver catálogo de serviços</Link> |{' '}
        <Link to="/agendar">Agendar horário</Link> |{' '}
        <Link to="/meus-agendamentos">Meus agendamentos</Link>
      </p>
    </section>
  );
}
