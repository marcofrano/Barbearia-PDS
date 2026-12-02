// Funções que chamam a API do backend com fetch

export async function cadastrarUsuario(dados) {
  const resposta = await fetch('/api/usuarios', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro || 'Não foi possível cadastrar. Tente novamente.');
  }
  return corpo;
}

export async function login(email, senha) {
  const resposta = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha }),
  });
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro || 'Não foi possível entrar. Tente novamente.');
  }
  return corpo;
}

export async function buscarStatusApi() {
  const resposta = await fetch('/api/status');
  if (!resposta.ok) {
    throw new Error('Não foi possível conectar à API');
  }
  return resposta.json();
}

export async function listarServicos() {
  const resposta = await fetch('/api/servicos');
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro || 'Não foi possível carregar os serviços.');
  }
  return corpo;
}

export async function listarBarbeiros() {
  const resposta = await fetch('/api/barbeiros');
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro || 'Não foi possível carregar os barbeiros.');
  }
  return corpo;
}

export async function criarAgendamento(dados) {
  const resposta = await fetch('/api/agendamentos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro || 'Não foi possível criar o agendamento.');
  }
  return corpo;
}

export async function listarMeusAgendamentos(clienteId) {
  const query = clienteId != null ? `?clienteId=${encodeURIComponent(clienteId)}` : '';
  const resposta = await fetch(`/api/agendamentos${query}`);
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro || 'Não foi possível carregar os agendamentos.');
  }
  return corpo;
}

export async function listarAgendaDoBarbeiro(barbeiroId, data) {
  const parametros = new URLSearchParams({ barbeiroId, data });
  const resposta = await fetch(`/api/barbeiro/agenda?${parametros}`);
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro || 'Não foi possível carregar a agenda.');
  }
  return corpo;
}

export async function atualizarStatusAgendamento(id, barbeiroId, status) {
  const resposta = await fetch(`/api/agendamentos/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ barbeiroId, status }),
  });
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro || 'Não foi possível atualizar o status.');
  }
  return corpo;
}

export async function cancelarAgendamento(id, clienteId) {
  const resposta = await fetch(`/api/agendamentos/${id}/cancelar`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ clienteId }),
  });
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro || 'Não foi possível cancelar o agendamento.');
  }
  return corpo;
}
