import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { cancelarAgendamento, listarMeusAgendamentos } from '../services/api.js';

function formatarPeriodoBR(inicio, fim) {
  if (!inicio || !inicio.includes('T')) return inicio;
  const [dataInicio, horaInicio] = inicio.split('T');
  const [ano, mes, dia] = dataInicio.split('-');
  const horaFim = fim && fim.includes('T') ? fim.split('T')[1] : '';
  return horaFim ? `${dia}/${mes}/${ano} ${horaInicio} às ${horaFim}` : `${dia}/${mes}/${ano} ${horaInicio}`;
}

export default function MeusAgendamentos() {
  const { usuario } = useAuth();
  const [agendamentos, setAgendamentos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [cancelandoId, setCancelandoId] = useState(null);
  const [mensagem, setMensagem] = useState('');
  const [erroCancelar, setErroCancelar] = useState('');

  function carregar() {
    return listarMeusAgendamentos(usuario.id)
      .then((dados) => setAgendamentos(dados))
      .catch((e) => setErro(e.message || 'Não foi possível carregar os agendamentos.'))
      .finally(() => setCarregando(false));
  }

  useEffect(() => {
    carregar();
  }, [usuario.id]);

  async function cancelar(id) {
    if (!window.confirm('Deseja realmente cancelar este agendamento?')) return;

    setMensagem('');
    setErroCancelar('');
    setCancelandoId(id);
    try {
      await cancelarAgendamento(id, usuario.id);
      await carregar();
      setMensagem('Agendamento cancelado.');
    } catch (e) {
      setErroCancelar(e.message);
    } finally {
      setCancelandoId(null);
    }
  }

  return (
    <section>
      <h1>Meus agendamentos</h1>

      {carregando && <p>Carregando...</p>}
      {erro && <p className="erro">{erro}</p>}
      {mensagem && <p className="sucesso">{mensagem}</p>}
      {erroCancelar && <p className="erro">{erroCancelar}</p>}

      {!carregando && !erro && agendamentos.length === 0 && (
        <p>
          Você ainda não tem agendamentos. <Link to="/agendar">Agendar horário</Link>
        </p>
      )}

      {!carregando && !erro && agendamentos.length > 0 && (
        <table className="tabela">
          <thead>
            <tr>
              <th>Serviço</th>
              <th>Barbeiro</th>
              <th>Data e horário</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {agendamentos.map((agendamento) => (
              <tr key={agendamento.id}>
                <td>{agendamento.servico}</td>
                <td>{agendamento.barbeiro}</td>
                <td>{formatarPeriodoBR(agendamento.inicio, agendamento.fim)}</td>
                <td>{agendamento.status}</td>
                <td>
                  {agendamento.status === 'agendado' && (
                    <button
                      onClick={() => cancelar(agendamento.id)}
                      disabled={cancelandoId === agendamento.id}
                    >
                      {cancelandoId === agendamento.id ? 'Cancelando...' : 'Cancelar'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
