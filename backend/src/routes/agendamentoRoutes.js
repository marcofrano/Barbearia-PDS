import { Router } from 'express';
import AgendamentoController from '../controllers/AgendamentoController.js';

const router = Router();
const controller = new AgendamentoController();

router.post('/agendamentos', controller.criar);
router.get('/agendamentos', controller.listarPorCliente);
router.get('/barbeiro/agenda', controller.listarAgendaDoBarbeiro);
router.patch('/agendamentos/:id/cancelar', controller.cancelar);
router.patch('/agendamentos/:id/status', controller.atualizarStatus);

export default router;
