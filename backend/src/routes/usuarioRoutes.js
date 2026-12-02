import { Router } from 'express';
import UsuarioController from '../controllers/UsuarioController.js';

const router = Router();
const controller = new UsuarioController();

router.post('/usuarios', controller.cadastrar);
router.post('/login', controller.login);
router.get('/barbeiros', controller.listarBarbeiros);

export default router;
