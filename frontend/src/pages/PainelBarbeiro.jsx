import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { atualizarStatusAgendamento, listarAgendaDoBarbeiro } from '../services/api.js';

// Botão mostrado para cada status: o barbeiro só avança uma etapa por vez
const PROXIMA_ACAO = {
  agendado: { rotulo: 'Iniciar atendimento', status: 'em atendimento' },
  'em atendimento': { rotulo: 'Concluir atendimento', status: 'concluído' },
};

// Data local de hoje em YYYY-MM-DD (toISOString usaria UTC e erraria o dia à noite)
function hojeLocal() {
  const data = new Date();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${data.getFullYear()}-${mes}-${dia}`;
}

function hora(dataHora) {
  return dataHora.split('T')[1];
}

export default function PainelBarbeiro() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(hojeLocal);
  const [agenda, setAgenda] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [atualizandoId, setAtualizandoId] = useState(null);
  const [erroAcao, setErroAcao] = useState('');

  useEffect(() => {
    // Ignora a resposta de uma data antiga se o barbeiro trocar a data antes de ela chegar
    let atual = true;
    setCarregando(true);
    setErro('');
    setErroAcao('');
    listarAgendaDoBarbeiro(usuario.id, data)
      .then((dados) => atual && setAgenda(dados))
      .catch((e) => atual && setErro(e.message))
      .finally(() => atual && setCarregando(false));
    return () => {
      atual = false;
    };
  }, [usuario.id, data]);

  async function avancarStatus(atendimento) {
    setErroAcao('');
    setAtualizandoId(atendimento.id);
    try {
      const atualizado = await atualizarStatusAgendamento(
        atendimento.id,
        usuario.id,
        PROXIMA_ACAO[atendimento.status].status
      );
      // Troca só o status do item na lista, sem recarregar a fila inteira
      setAgenda((lista) =>
        lista.map((item) => (item.id === atualizado.id ? { ...item, status: atualizado.status } : item))
      );
    } catch (e) {
      setErroAcao(e.message);
    } finally {
      setAtualizandoId(null);
    }
  }

  function aoSair() {
    sair();
    navigate('/login');
  }

  return (
    <section>
      <h1>Olá, {usuario.nome}!</h1>
      <button onClick={aoSair}>Sair</button>

      <h2>Fila do dia</h2>
      <label>
        Data:{' '}
        <input type="date" value={data} onChange={(e) => setData(e.target.value || hojeLocal())} />
      </label>

      {carregando && <p>Carregando...</p>}
      {erro && <p className="erro">{erro}</p>}
      {erroAcao && <p className="erro">{erroAcao}</p>}

      {!carregando && !erro && agenda.length === 0 && <p>Nenhum atendimento para este dia.</p>}

      {!carregando && !erro && agenda.length > 0 && (
        <table className="tabela">
          <thead>
            <tr>
              <th>Horário</th>
              <th>Cliente</th>
              <th>Serviço</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {agenda.map((atendimento) => (
              <tr key={atendimento.id} className={atendimento.status === 'cancelado' ? 'cancelado' : ''}>
                <td>
                  {hora(atendimento.inicio)} a {hora(atendimento.fim)}
                </td>
                <td>{atendimento.cliente}</td>
                <td>{atendimento.servico}</td>
                <td>
                  <span className={`status status-${atendimento.status.replace(' ', '-')}`}>
                    {atendimento.status}
                  </span>
                </td>
                <td>
                  {PROXIMA_ACAO[atendimento.status] && (
                    <button
                      onClick={() => avancarStatus(atendimento)}
                      disabled={atualizandoId === atendimento.id}
                    >
                      {atualizandoId === atendimento.id
                        ? 'Salvando...'
                        : PROXIMA_ACAO[atendimento.status].rotulo}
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
