import { Router } from "express";

import {
    getCitas,
    createCita,
    updateCita,
    deleteCita,
    getCita
} from "./src/controllers/cita.controller.js";

const router = Router();

router.get('/cita', getCitas);
router.get('/cita/:id', getCita);
router.post('/cita', createCita);
router.patch('/cita/:id', updateCita);
router.delete('/cita/:id', deleteCita);

export default router;