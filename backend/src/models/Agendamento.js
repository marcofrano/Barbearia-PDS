import { STATUS_AGENDAMENTO } from './statusAgendamento.js';

export default class Agendamento {
  constructor({
    id = null,
    clienteId,
    barbeiroId,
    servicoId,
    inicio,
    fim,
    status = STATUS_AGENDAMENTO.AGENDADO,
  }) {
    this.id = id;
    this.clienteId = clienteId;
    this.barbeiroId = barbeiroId;
    this.servicoId = servicoId;
    this.inicio = inicio;
    this.fim = fim;
    this.status = status;
  }
}
