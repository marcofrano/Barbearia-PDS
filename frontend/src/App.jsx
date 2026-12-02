import { Routes, Route, Navigate } from 'react-router-dom';
import Menu from './components/Menu.jsx';
import RotaProtegida from './components/RotaProtegida.jsx';
import { telaInicial, useAuth } from './AuthContext.jsx';
import Login from './pages/Login.jsx';
import Cadastro from './pages/Cadastro.jsx';
import Servicos from './pages/Servicos.jsx';
import Agendar from './pages/Agendar.jsx';
import MeusAgendamentos from './pages/MeusAgendamentos.jsx';
import PainelBarbeiro from './pages/PainelBarbeiro.jsx';
import InicioCliente from './pages/InicioCliente.jsx';

export default function App() {
  const { usuario } = useAuth();

  // Quem já está logado não precisa ver login nem cadastro
  const paraLogado = usuario ? <Navigate to={telaInicial(usuario.papel)} replace /> : null;

  return (
    <>
      <Menu />
      <main>
        <Routes>
          <Route path="/" element={paraLogado || <Navigate to="/login" replace />} />
          <Route path="/login" element={paraLogado || <Login />} />
          <Route path="/cadastro" element={paraLogado || <Cadastro />} />

          <Route path="/cliente" element={<RotaProtegida papel="cliente"><InicioCliente /></RotaProtegida>} />
          <Route path="/servicos" element={<RotaProtegida papel="cliente"><Servicos /></RotaProtegida>} />
          <Route path="/agendar" element={<RotaProtegida papel="cliente"><Agendar /></RotaProtegida>} />
          <Route
            path="/meus-agendamentos"
            element={<RotaProtegida papel="cliente"><MeusAgendamentos /></RotaProtegida>}
          />
          <Route path="/barbeiro" element={<RotaProtegida papel="barbeiro"><PainelBarbeiro /></RotaProtegida>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
