import db from './connection.js';

// Serviços fixos da barbearia (não há tela de cadastro de serviços)
const servicos = [
  { nome: 'Corte', duracao_minutos: 30, valor: 40 },
  { nome: 'Barba', duracao_minutos: 20, valor: 25 },
  { nome: 'Corte + Barba', duracao_minutos: 50, valor: 60 },
];

const { total } = db.prepare('SELECT COUNT(*) AS total FROM servicos').get();

// Só insere se a tabela estiver vazia, para poder rodar várias vezes sem duplicar
if (total === 0) {
  const inserir = db.prepare(
    'INSERT INTO servicos (nome, duracao_minutos, valor) VALUES (@nome, @duracao_minutos, @valor)'
  );
  for (const servico of servicos) {
    inserir.run(servico);
  }
  console.log(`${servicos.length} serviços de exemplo cadastrados.`);
} else {
  console.log('Serviços já cadastrados, nada a fazer.');
}
