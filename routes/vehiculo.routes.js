import { Router } from "express";
import {
    getVehiculos,
    createVehiculo,
    updateVehiculo,
    deleteVehiculo
} from "./src/controllers/vehiculo.controller.js";

const router = Router();

router.get('/vehiculo', getVehiculos);
router.post('/vehiculo', createVehiculo);
router.patch('/vehiculo/:id', updateVehiculo);
router.delete('/vehiculo/:id', deleteVehiculo);

export default router;