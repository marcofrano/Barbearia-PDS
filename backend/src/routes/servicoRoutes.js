import { Router } from 'express';
import ServicoController from '../controllers/ServicoController.js';

const router = Router();
const controller = new ServicoController();

router.get('/servicos', controller.listar);

export default router;
