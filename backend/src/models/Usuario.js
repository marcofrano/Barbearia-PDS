export default class Usuario {
  constructor({ id = null, nome, email, senhaHash, papel }) {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.senhaHash = senhaHash;
    this.papel = papel;
  }

  // Versão segura para enviar na API: nunca inclui o hash da senha
  paraJSON() {
    return { id: this.id, nome: this.nome, email: this.email, papel: this.papel };
  }
}
