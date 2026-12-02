import ErroDeNegocio from '../ErroDeNegocio.js';
import AgendamentoService from '../services/AgendamentoService.js';

// Converte o :id da URL em número; recusa valores como "abc" ou "1.5"
function idDaRota(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ErroDeNegocio(400, 'Agendamento inválido.');
  }
  return id;
}

export default class AgendamentoController {
  constructor(service = new AgendamentoService()) {
    this.service = service;
  }

  criar = (req, res, next) => {
    try {
      const agendamento = this.service.criar(req.body);
      res.status(201).json(agendamento);
    } catch (erro) {
      next(erro);
    }
  };

  listarPorCliente = (req, res, next) => {
    try {
      const agendamentos = this.service.listarPorCliente(req.query.clienteId);
      res.json(agendamentos);
    } catch (erro) {
      next(erro);
    }
  };

  listarAgendaDoBarbeiro = (req, res, next) => {
    try {
      const agenda = this.service.listarAgendaDoBarbeiro(req.query.barbeiroId, req.query.data);
      res.json(agenda);
    } catch (erro) {
      next(erro);
    }
  };

  cancelar = (req, res, next) => {
    try {
      const id = idDaRota(req);
      res.json(this.service.cancelar(id, req.body?.clienteId));
    } catch (erro) {
      next(erro);
    }
  };

  atualizarStatus = (req, res, next) => {
    try {
      const id = idDaRota(req);
      const { barbeiroId, status } = req.body ?? {};
      res.json(this.service.atualizarStatus(id, barbeiroId, status));
    } catch (erro) {
      next(erro);
    }
  };
}
