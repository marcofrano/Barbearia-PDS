import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { criarAgendamento, listarBarbeiros, listarServicos } from '../services/api.js';

function formatarMoeda(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatarDataHoraBR(isoLocal) {
  if (!isoLocal || !isoLocal.includes('T')) return isoLocal;
  const [data, hora] = isoLocal.split('T');
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano} ${hora}`;
}

export default function Agendar() {
  const { usuario } = useAuth();
  const [servicos, setServicos] = useState([]);
  const [barbeiros, setBarbeiros] = useState([]);
  const [carregandoDados, setCarregandoDados] = useState(true);
  const [erroCarregamento, setErroCarregamento] = useState('');

  const [servicoId, setServicoId] = useState('');
  const [barbeiroId, setBarbeiroId] = useState('');
  const [inicio, setInicio] = useState('');

  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [confirmacao, setConfirmacao] = useState(null);

  useEffect(() => {
    Promise.all([listarServicos(), listarBarbeiros()])
      .then(([listaServicos, listaBarbeiros]) => {
        setServicos(listaServicos);
        setBarbeiros(listaBarbeiros);
      })
      .catch((e) => setErroCarregamento(e.message || 'Não foi possível carregar os dados.'))
      .finally(() => setCarregandoDados(false));
  }, []);

  async function enviar(evento) {
    evento.preventDefault();
    setErro('');
    setConfirmacao(null);

    if (!servicoId || !barbeiroId || !inicio) {
      setErro('Preencha o serviço, o barbeiro e a data e hora de início.');
      return;
    }

    setEnviando(true);
    try {
      const criado = await criarAgendamento({
        clienteId: usuario.id,
        barbeiroId: Number(barbeiroId),
        servicoId: Number(servicoId),
        inicio,
      });

      const servicoEscolhido = servicos.find((s) => s.id === Number(servicoId));
      const barbeiroEscolhido = barbeiros.find((b) => b.id === Number(barbeiroId));

      setConfirmacao({
        ...criado,
        servicoNome: servicoEscolhido?.nome || '',
        barbeiroNome: barbeiroEscolhido?.nome || '',
      });
    } catch (e) {
      // Mantém os valores do formulário para o cliente ajustar o horário
      setErro(e.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section>
      <h1>Agendar horário</h1>

      {carregandoDados && <p>Carregando...</p>}
      {erroCarregamento && <p className="erro">{erroCarregamento}</p>}

      {!carregandoDados && !erroCarregamento && barbeiros.length === 0 && (
        <p className="erro">Não há barbeiros cadastrados no momento.</p>
      )}

      {!carregandoDados && !erroCarregamento && barbeiros.length > 0 && (
        <form className="formulario" onSubmit={enviar}>
          <label>
            Serviço
            <select value={servicoId} onChange={(e) => setServicoId(e.target.value)}>
              <option value="">Selecione um serviço</option>
              {servicos.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nome} ({s.duracaoMinutos} min - {formatarMoeda(s.valor)})
                </option>
              ))}
            </select>
          </label>

          <label>
            Barbeiro
            <select value={barbeiroId} onChange={(e) => setBarbeiroId(e.target.value)}>
              <option value="">Selecione um barbeiro</option>
              {barbeiros.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.nome}
                </option>
              ))}
            </select>
          </label>

          <label>
            Data e hora de início
            <input
              type="datetime-local"
              value={inicio}
              onChange={(e) => setInicio(e.target.value)}
            />
          </label>

          {erro && <p className="erro">{erro}</p>}

          {confirmacao && (
            <div className="confirmacao">
              <p className="sucesso">Agendamento realizado com sucesso!</p>
              <p>
                <strong>Serviço:</strong> {confirmacao.servicoNome}
                <br />
                <strong>Barbeiro:</strong> {confirmacao.barbeiroNome}
                <br />
                <strong>Início:</strong> {formatarDataHoraBR(confirmacao.inicio)}
                <br />
                <strong>Término:</strong> {formatarDataHoraBR(confirmacao.fim)}
              </p>
              <p>
                <Link to="/meus-agendamentos">Ver meus agendamentos</Link>
              </p>
            </div>
          )}

          <button type="submit" disabled={enviando}>
            {enviando ? 'Agendando...' : 'Agendar'}
          </button>
        </form>
      )}
    </section>
  );
}
