import Database from 'better-sqlite3';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const pastaAtual = path.dirname(fileURLToPath(import.meta.url));

// O arquivo do banco fica em backend/barbearia.db (ignorado pelo Git)
const caminhoBanco = path.join(pastaAtual, '..', '..', 'barbearia.db');

const db = new Database(caminhoBanco);
db.pragma('foreign_keys = ON');

// Garante que as tabelas existam
const schema = readFileSync(path.join(pastaAtual, 'schema.sql'), 'utf-8');
db.exec(schema);

export default db;
