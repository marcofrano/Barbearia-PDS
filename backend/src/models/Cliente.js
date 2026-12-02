import Usuario from './Usuario.js';

export default class Cliente extends Usuario {
  constructor(dados) {
    super({ ...dados, papel: 'cliente' });
  }
}
