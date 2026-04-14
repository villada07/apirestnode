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

const PORT = process.env.PORT || 3000;
app.listen(PORT);
console.log(`Servidor corriendo en el puerto ${PORT}`);