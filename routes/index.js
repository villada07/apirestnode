import express from 'express';

import vehiculoRoutes from './vehiculo.routes.js'; 
import clienteRoutes from './cliente.routes.js';
import citaRoutes from './cita.routes.js';

const app = express();

app.use(express.json());

// Usamos las rutas
app.use(vehiculoRoutes);
app.use(clienteRoutes);
app.use(citaRoutes);

app.listen(3000);
console.log('Servidor corriendo en el puerto 3000');