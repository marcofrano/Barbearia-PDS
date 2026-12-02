import db from '../database/connection.js';
import ErroDeNegocio from '../ErroDeNegocio.js';
import Agendamento from '../models/Agendamento.js';
import { STATUS_AGENDAMENTO, TRANSICOES_BARBEIRO } from '../models/statusAgendamento.js';
import AgendamentoRepository from '../repositories/AgendamentoRepository.js';
import ServicoRepository from '../repositories/ServicoRepository.js';
import UsuarioRepository from '../repositories/UsuarioRepository.js';
import { agora, formatoValido, hoje, somarMinutos } from '../utils/dataHora.js';

export default class AgendamentoService {
  constructor(
    repository = new AgendamentoRepository(),
    usuarioRepository = new UsuarioRepository(),
    servicoRepository = new ServicoRepository()
  ) {
    this.repository = repository;
    this.usuarioRepository = usuarioRepository;
    this.servicoRepository = servicoRepository;
  }

  criar(dados = {}) {
    const clienteId = dados.clienteId;
    const barbeiroId = dados.barbeiroId;
    const servicoId = dados.servicoId;
    const inicio = typeof dados.inicio === 'string' ? dados.inicio.trim() : '';

    if (!clienteId || !barbeiroId || !servicoId || !inicio) {
      throw new ErroDeNegocio(400, 'Informe cliente, barbeiro, serviço e data e hora de início.');
    }

    if (!formatoValido(inicio)) {
      throw new ErroDeNegocio(400, 'Informe uma data e hora válidas.');
    }

    const cliente = this.usuarioRepository.buscarPorId(Number(clienteId));
    if (!cliente || cliente.papel !== 'cliente') {
      throw new ErroDeNegocio(403, 'Apenas clientes podem agendar.');
    }

    const barbeiro = this.usuarioRepository.buscarPorId(Number(barbeiroId));
    if (!barbeiro || barbeiro.papel !== 'barbeiro') {
      throw new ErroDeNegocio(404, 'Barbeiro não encontrado.');
    }

    const servico = this.servicoRepository.buscarPorId(Number(servicoId));
    if (!servico) {
      throw new ErroDeNegocio(404, 'Serviço não encontrado.');
    }

    if (inicio < agora()) {
      throw new ErroDeNegocio(400, 'Não é possível agendar em data e hora passadas.');
    }

    const fim = somarMinutos(inicio, servico.duracaoMinutos);

    // Verifica conflito e grava dentro da mesma transação para evitar condição de corrida
    const criarEmTransacao = db.transaction(() => {
      const conflitos = this.repository.buscarConflitos(barbeiro.id, inicio, fim);
      if (conflitos.length > 0) {
        throw new ErroDeNegocio(409, 'Horário indisponível para este barbeiro.');
      }

      const agendamento = new Agendamento({
        clienteId: cliente.id,
        barbeiroId: barbeiro.id,
        servicoId: servico.id,
        inicio,
        fim,
        status: STATUS_AGENDAMENTO.AGENDADO,
      });

      return this.repository.criar(agendamento);
    });

    return criarEmTransacao();
  }

  listarPorCliente(clienteId) {
    if (!clienteId) {
      throw new ErroDeNegocio(400, 'Informe o cliente.');
    }

    const cliente = this.usuarioRepository.buscarPorId(Number(clienteId));
    if (!cliente || cliente.papel !== 'cliente') {
      throw new ErroDeNegocio(403, 'Apenas clientes podem consultar seus agendamentos.');
    }

    return this.repository.listarPorCliente(cliente.id);
  }

  listarAgendaDoBarbeiro(barbeiroId, data) {
    if (!barbeiroId) {
      throw new ErroDeNegocio(400, 'Informe o barbeiro.');
    }

    const barbeiro = this.usuarioRepository.buscarPorId(Number(barbeiroId));
    if (!barbeiro || barbeiro.papel !== 'barbeiro') {
      throw new ErroDeNegocio(403, 'Apenas barbeiros podem ver a agenda.');
    }

    // Sem data, mostra a agenda de hoje. Com data, ela precisa existir no calendário (YYYY-MM-DD)
    const dia = data || hoje();
    if (typeof dia !== 'string' || !formatoValido(`${dia}T00:00`)) {
      throw new ErroDeNegocio(400, 'Informe uma data válida.');
    }

    return this.repository.listarPorBarbeiroEDia(barbeiro.id, dia);
  }

  atualizarStatus(agendamentoId, barbeiroId, novoStatus) {
    if (!barbeiroId || !novoStatus) {
      throw new ErroDeNegocio(400, 'Informe o barbeiro e o novo status.');
    }

    if (!Object.values(STATUS_AGENDAMENTO).includes(novoStatus)) {
      throw new ErroDeNegocio(400, 'Status inválido.');
    }

    const barbeiro = this.usuarioRepository.buscarPorId(Number(barbeiroId));
    if (!barbeiro || barbeiro.papel !== 'barbeiro') {
      throw new ErroDeNegocio(403, 'Apenas barbeiros podem atualizar o status.');
    }

    const agendamento = this.repository.buscarPorId(Number(agendamentoId));
    if (!agendamento) {
      throw new ErroDeNegocio(404, 'Agendamento não encontrado.');
    }

    if (agendamento.barbeiroId !== barbeiro.id) {
      throw new ErroDeNegocio(403, 'Apenas o barbeiro responsável pode alterar este atendimento.');
    }

    // Só avança uma etapa: bloqueia pular, voltar, cancelar por aqui e mudar status final
    if (TRANSICOES_BARBEIRO[agendamento.status] !== novoStatus) {
      throw new ErroDeNegocio(
        409,
        `Transição de status inválida: de "${agendamento.status}" para "${novoStatus}".`
      );
    }

    return this.repository.atualizarStatus(agendamento.id, novoStatus);
  }

  cancelar(agendamentoId, clienteId) {
    if (!clienteId) {
      throw new ErroDeNegocio(400, 'Informe o cliente.');
    }

    const cliente = this.usuarioRepository.buscarPorId(Number(clienteId));
    if (!cliente || cliente.papel !== 'cliente') {
      throw new ErroDeNegocio(403, 'Apenas clientes podem cancelar agendamentos.');
    }

    const agendamento = this.repository.buscarPorId(Number(agendamentoId));
    if (!agendamento) {
      throw new ErroDeNegocio(404, 'Agendamento não encontrado.');
    }

    if (agendamento.clienteId !== cliente.id) {
      throw new ErroDeNegocio(403, 'Você não pode cancelar o agendamento de outra pessoa.');
    }

    if (agendamento.status !== STATUS_AGENDAMENTO.AGENDADO) {
      throw new ErroDeNegocio(409, 'Só é possível cancelar agendamentos com status "agendado".');
    }

    // Não precisa liberar o horário: a busca de conflitos já ignora agendamentos cancelados
    return this.repository.atualizarStatus(agendamento.id, STATUS_AGENDAMENTO.CANCELADO);
  }
}
