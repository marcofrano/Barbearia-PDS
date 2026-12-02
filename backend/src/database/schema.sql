-- Criação das tabelas (executado toda vez que o backend inicia; IF NOT EXISTS evita recriar)

CREATE TABLE IF NOT EXISTS usuarios (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  nome  TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  senha TEXT NOT NULL, -- hash gerado com bcryptjs, nunca a senha pura
  papel TEXT NOT NULL CHECK (papel IN ('cliente', 'barbeiro'))
);

CREATE TABLE IF NOT EXISTS servicos (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  nome            TEXT NOT NULL,
  duracao_minutos INTEGER NOT NULL,
  valor           REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS agendamentos (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  cliente_id  INTEGER NOT NULL REFERENCES usuarios(id),
  barbeiro_id INTEGER NOT NULL REFERENCES usuarios(id),
  servico_id  INTEGER NOT NULL REFERENCES servicos(id),
  inicio      TEXT NOT NULL, -- data e hora no formato ISO, ex.: 2026-11-10T14:30
  fim         TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'agendado'
              CHECK (status IN ('agendado', 'em atendimento', 'concluído', 'cancelado'))
);
