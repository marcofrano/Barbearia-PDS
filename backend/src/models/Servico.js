export default class Servico {
  constructor({ id = null, nome, duracaoMinutos, valor }) {
    this.id = id;
    this.nome = nome;
    this.duracaoMinutos = duracaoMinutos;
    this.valor = valor;
  }
}
