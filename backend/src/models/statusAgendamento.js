export const STATUS_AGENDAMENTO = {
  AGENDADO: 'agendado',
  EM_ATENDIMENTO: 'em atendimento',
  CONCLUIDO: 'concluído',
  CANCELADO: 'cancelado',
};

// Próximo status que o barbeiro pode aplicar a partir do status atual (concluído e cancelado são finais)
export const TRANSICOES_BARBEIRO = {
  [STATUS_AGENDAMENTO.AGENDADO]: STATUS_AGENDAMENTO.EM_ATENDIMENTO,
  [STATUS_AGENDAMENTO.EM_ATENDIMENTO]: STATUS_AGENDAMENTO.CONCLUIDO,
};
