import bcrypt from 'bcryptjs';
import { CODIGO_BARBEARIA } from '../config.js';
import ErroDeNegocio from '../ErroDeNegocio.js';
import Cliente from '../models/Cliente.js';
import Barbeiro from '../models/Barbeiro.js';
import UsuarioRepository from '../repositories/UsuarioRepository.js';

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MENSAGEM_EMAIL_DUPLICADO = 'Este e-mail já está cadastrado.';

// Campos que não vierem como texto são tratados como vazios
const texto = (valor) => (typeof valor === 'string' ? valor : '');

export default class UsuarioService {
  constructor(repository = new UsuarioRepository()) {
    this.repository = repository;
  }

  cadastrar(dados = {}) {
    const nome = texto(dados.nome).trim();
    const email = texto(dados.email).trim().toLowerCase();
    const senha = texto(dados.senha);
    const papel = dados.papel;

    if (!nome) throw new ErroDeNegocio(400, 'Informe o nome.');
    if (!EMAIL_VALIDO.test(email)) throw new ErroDeNegocio(400, 'Informe um e-mail válido.');
    if (senha.length < 6) throw new ErroDeNegocio(400, 'A senha deve ter pelo menos 6 caracteres.');
    if (papel !== 'cliente' && papel !== 'barbeiro') {
      throw new ErroDeNegocio(400, 'Escolha o papel: cliente ou barbeiro.');
    }

    if (papel === 'barbeiro' && dados.codigoBarbearia !== CODIGO_BARBEARIA) {
      throw new ErroDeNegocio(403, 'Código de acesso da barbearia incorreto.');
    }

    if (this.repository.buscarPorEmail(email)) {
      throw new ErroDeNegocio(409, MENSAGEM_EMAIL_DUPLICADO);
    }

    const senhaHash = bcrypt.hashSync(senha, 10);
    const Classe = papel === 'barbeiro' ? Barbeiro : Cliente;
    const usuario = new Classe({ nome, email, senhaHash });

    try {
      this.repository.criar(usuario);
    } catch (erro) {
      // Duas requisições com o mesmo e-mail ao mesmo tempo: o UNIQUE do banco barra a segunda
      if (erro.code === 'SQLITE_CONSTRAINT_UNIQUE') {
        throw new ErroDeNegocio(409, MENSAGEM_EMAIL_DUPLICADO);
      }
      throw erro;
    }

    return usuario.paraJSON();
  }

  autenticar(dados = {}) {
    const email = texto(dados.email).trim().toLowerCase();
    const senha = texto(dados.senha);

    if (!email || !senha) throw new ErroDeNegocio(400, 'Informe e-mail e senha.');

    const usuario = this.repository.buscarPorEmail(email);
    // Mesma mensagem para e-mail inexistente e senha errada, para não revelar quais e-mails existem
    if (!usuario || !bcrypt.compareSync(senha, usuario.senhaHash)) {
      throw new ErroDeNegocio(401, 'E-mail ou senha incorretos.');
    }

    return usuario.paraJSON();
  }

  listarBarbeiros() {
    return this.repository
      .listarPorPapel('barbeiro')
      .map((barbeiro) => ({ id: barbeiro.id, nome: barbeiro.nome }));
  }
}
