import express from 'express';
import statusRoutes from './routes/statusRoutes.js';
import usuarioRoutes from './routes/usuarioRoutes.js';
import servicoRoutes from './routes/servicoRoutes.js';
import agendamentoRoutes from './routes/agendamentoRoutes.js';
import ErroDeNegocio from './ErroDeNegocio.js';

const app = express();

app.use(express.json());

app.use('/api', statusRoutes);
app.use('/api', usuarioRoutes);
app.use('/api', servicoRoutes);
app.use('/api', agendamentoRoutes);

// Todo erro da API sai no formato { erro: "mensagem" }
app.use((erro, req, res, next) => {
  if (erro instanceof ErroDeNegocio) {
    return res.status(erro.status).json({ erro: erro.message });
  }
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido.' });
  }
  console.error(erro);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
});

export default app;
