// Erro com status HTTP, lançado pelos services e convertido em resposta pelo app.js
export default class ErroDeNegocio extends Error {
  constructor(status, mensagem) {
    super(mensagem);
    this.status = status;
  }
}
