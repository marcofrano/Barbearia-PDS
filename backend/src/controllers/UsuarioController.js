import UsuarioService from '../services/UsuarioService.js';

export default class UsuarioController {
  constructor(service = new UsuarioService()) {
    this.service = service;
  }

  cadastrar = (req, res, next) => {
    try {
      const usuario = this.service.cadastrar(req.body);
      res.status(201).json(usuario);
    } catch (erro) {
      next(erro);
    }
  };

  login = (req, res, next) => {
    try {
      res.json(this.service.autenticar(req.body));
    } catch (erro) {
      next(erro);
    }
  };

  listarBarbeiros = (req, res, next) => {
    try {
      res.json(this.service.listarBarbeiros());
    } catch (erro) {
      next(erro);
    }
  };
}
