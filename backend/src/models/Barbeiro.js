import Usuario from './Usuario.js';

export default class Barbeiro extends Usuario {
  constructor(dados) {
    super({ ...dados, papel: 'barbeiro' });
  }
}
