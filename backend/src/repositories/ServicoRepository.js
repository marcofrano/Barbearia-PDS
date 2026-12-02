import db from '../database/connection.js';
import Servico from '../models/Servico.js';

// Converte uma linha do banco (snake_case) em instância de Servico (camelCase)
function linhaParaServico(linha) {
  if (!linha) return null;
  return new Servico({
    id: linha.id,
    nome: linha.nome,
    duracaoMinutos: linha.duracao_minutos,
    valor: linha.valor,
  });
}

export default class ServicoRepository {
  listar() {
    const linhas = db.prepare('SELECT * FROM servicos ORDER BY id').all();
    return linhas.map(linhaParaServico);
  }

  buscarPorId(id) {
    const linha = db.prepare('SELECT * FROM servicos WHERE id = ?').get(id);
    return linhaParaServico(linha);
  }
}
