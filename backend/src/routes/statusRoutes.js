import { Router } from 'express';

const router = Router();

// Rota de teste: confirma que a API está no ar
router.get('/status', (req, res) => {
  res.json({ mensagem: 'API da Barbearia funcionando' });
});

export default router;
