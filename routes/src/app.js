import express from "express";
import { pool } from './db.js'
import clienteRoutes from './cliente.routes.js'
import vehiculoRoutes from './vehiculo.routes.js' // Asegúrate que el archivo se llame así
import citaRoutes from './cita.routes.js'
import indexRoutes from './index.routes.js'
import './config.js'

const app = express()

app.use(express.json())

app.get('/ping', async (req, res) => {
    const result = await pool.query('SELECT "pong" AS result')
    res.json(result[0])
})

app.use(indexRoutes)
app.use('/api/', clienteRoutes)
app.use('/api/', vehiculoRoutes)
app.use('/api/', citaRoutes)

// Ruta no encontrada
app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' })
})

export default app