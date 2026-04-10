import { Router } from "express";

import {
    getClientes,
    createCliente,
    updateCliente,
    deleteCliente,
    getCliente
} from "./src/controllers/cliente.controller.js";

const router = Router();

router.get('/cliente', getClientes);
router.get('/cliente/:id', getCliente);
router.post('/cliente', createCliente);
router.patch('/cliente/:id', updateCliente);
router.delete('/cliente/:id', deleteCliente);

export default router;