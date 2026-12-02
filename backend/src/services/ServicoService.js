import ServicoRepository from '../repositories/ServicoRepository.js';

export default class ServicoService {
  constructor(repository = new ServicoRepository()) {
    this.repository = repository;
  }

  listar() {
    return this.repository.listar();
  }
}
