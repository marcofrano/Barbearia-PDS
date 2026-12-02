import db from '../database/connection.js';
import Cliente from '../models/Cliente.js';
import Barbeiro from '../models/Barbeiro.js';

// Converte uma linha do banco na classe certa, conforme o papel
function linhaParaUsuario(linha) {
  if (!linha) return null;
  const dados = { id: linha.id, nome: linha.nome, email: linha.email, senhaHash: linha.senha };
  return linha.papel === 'barbeiro' ? new Barbeiro(dados) : new Cliente(dados);
}

export default class UsuarioRepository {
  criar(usuario) {
    const resultado = db
      .prepare('INSERT INTO usuarios (nome, email, senha, papel) VALUES (?, ?, ?, ?)')
      .run(usuario.nome, usuario.email, usuario.senhaHash, usuario.papel);
    usuario.id = Number(resultado.lastInsertRowid);
    return usuario;
  }

  buscarPorEmail(email) {
    const linha = db.prepare('SELECT * FROM usuarios WHERE email = ?').get(email);
    return linhaParaUsuario(linha);
  }

  buscarPorId(id) {
    const linha = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(id);
    return linhaParaUsuario(linha);
  }

  listarPorPapel(papel) {
    const linhas = db.prepare('SELECT * FROM usuarios WHERE papel = ? ORDER BY nome').all(papel);
    return linhas.map(linhaParaUsuario);
  }
}
