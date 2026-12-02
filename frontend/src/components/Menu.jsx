import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

// Cada papel só vê os links das telas que pode acessar
export default function Menu() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();

  function aoSair() {
    sair();
    navigate('/login');
  }

  return (
    <nav className="menu">
      <strong>Barbearia</strong>
      {usuario?.papel === 'cliente' && (
        <>
          <NavLink to="/cliente">Início</NavLink>
          <NavLink to="/servicos">Serviços</NavLink>
          <NavLink to="/agendar">Agendar horário</NavLink>
          <NavLink to="/meus-agendamentos">Meus agendamentos</NavLink>
        </>
      )}
      {usuario?.papel === 'barbeiro' && <NavLink to="/barbeiro">Painel do barbeiro</NavLink>}
      {usuario && (
        <button type="button" className="menu-sair" onClick={aoSair}>
          Sair
        </button>
      )}
    </nav>
  );
}
