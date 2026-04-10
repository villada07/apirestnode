import { pool } from '../db.js'


export const getVehiculos = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM vehiculos')
        res.json(rows)
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener vehículos', error: error.message })
    }
}


export const createVehiculo = async (req, res) => {
    try {
        const { placa, marca, modelo, color } = req.body
        
        
        await pool.query(
            'INSERT INTO vehiculos (placa, marca, modelo, color) VALUES (?, ?, ?, ?)', 
            [placa, marca, modelo, color]
        )
        
        const [rows] = await pool.query('SELECT LAST_INSERT_ID() as id')
        
        res.status(201).json({
            id: rows[0].id,
            placa,
            marca,
            modelo,
            color
        })
    } catch (error) {
        res.status(500).json({ message: 'Error al crear vehículo', error: error.message })
    }
}

export const updateVehiculo = async (req, res) => {
    try {
        const { placa, marca, modelo, color } = req.body
        const { id } = req.params
        
        const [result] = await pool.query(
            'UPDATE vehiculos SET placa = IFNULL(?, placa), marca = IFNULL(?, marca), modelo = IFNULL(?, modelo), color = IFNULL(?, color) WHERE id_vehiculo = ?',
            [placa, marca, modelo, color, id]
        )

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Vehículo no encontrado' })
        }

        res.json({ message: 'Vehículo actualizado correctamente' })
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar vehículo', error: error.message })
    }
}

export const deleteVehiculo = async (req, res) => {
    try {
        const { id } = req.params
        const [result] = await pool.query('DELETE FROM vehiculos WHERE id_vehiculo = ?', [id])

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Vehículo no encontrado para eliminar' })
        }

        res.json({ message: 'Vehículo eliminado con éxito' })
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar vehículo', error: error.message })
    }
}