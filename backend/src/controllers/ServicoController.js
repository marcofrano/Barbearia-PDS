import ServicoService from '../services/ServicoService.js';

export default class ServicoController {
  constructor(service = new ServicoService()) {
    this.service = service;
  }

  listar = (req, res, next) => {
    try {
      res.json(this.service.listar());
    } catch (erro) {
      next(erro);
    }
  };
}
