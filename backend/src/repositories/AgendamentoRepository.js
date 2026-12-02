import db from '../database/connection.js';
import Agendamento from '../models/Agendamento.js';
import { STATUS_AGENDAMENTO } from '../models/statusAgendamento.js';

function linhaParaAgendamento(linha) {
  if (!linha) return null;
  return new Agendamento({
    id: linha.id,
    clienteId: linha.cliente_id,
    barbeiroId: linha.barbeiro_id,
    servicoId: linha.servico_id,
    inicio: linha.inicio,
    fim: linha.fim,
    status: linha.status,
  });
}

export default class AgendamentoRepository {
  criar(agendamento) {
    const resultado = db
      .prepare(
        `INSERT INTO agendamentos (cliente_id, barbeiro_id, servico_id, inicio, fim, status)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(
        agendamento.clienteId,
        agendamento.barbeiroId,
        agendamento.servicoId,
        agendamento.inicio,
        agendamento.fim,
        agendamento.status
      );
    agendamento.id = Number(resultado.lastInsertRowid);
    return agendamento;
  }

  buscarPorId(id) {
    const linha = db.prepare('SELECT * FROM agendamentos WHERE id = ?').get(id);
    return linhaParaAgendamento(linha);
  }

  atualizarStatus(id, novoStatus) {
    db.prepare('UPDATE agendamentos SET status = ? WHERE id = ?').run(novoStatus, id);
    return this.buscarPorId(id);
  }

  // Dois períodos conflitam quando novo.inicio < existente.fim e novo.fim > existente.inicio
  buscarConflitos(barbeiroId, inicio, fim) {
    const linhas = db
      .prepare(
        `SELECT * FROM agendamentos
         WHERE barbeiro_id = ?
           AND status <> ?
           AND inicio < ?
           AND fim > ?`
      )
      .all(barbeiroId, STATUS_AGENDAMENTO.CANCELADO, fim, inicio);
    return linhas.map(linhaParaAgendamento);
  }

  listarPorCliente(clienteId) {
    return db
      .prepare(
        `SELECT
           a.id,
           s.nome AS servico,
           b.nome AS barbeiro,
           a.inicio,
           a.fim,
           a.status
         FROM agendamentos a
         JOIN servicos s ON s.id = a.servico_id
         JOIN usuarios b ON b.id = a.barbeiro_id
         WHERE a.cliente_id = ?
         ORDER BY a.inicio ASC`
      )
      .all(clienteId);
  }

  // Fila do barbeiro em um dia (data no formato YYYY-MM-DD), com todos os status
  listarPorBarbeiroEDia(barbeiroId, data) {
    return db
      .prepare(
        `SELECT
           a.id,
           c.nome AS cliente,
           s.nome AS servico,
           a.inicio,
           a.fim,
           a.status
         FROM agendamentos a
         JOIN usuarios c ON c.id = a.cliente_id
         JOIN servicos s ON s.id = a.servico_id
         WHERE a.barbeiro_id = ?
           AND substr(a.inicio, 1, 10) = ?
         ORDER BY a.inicio ASC`
      )
      .all(barbeiroId, data);
  }
}
