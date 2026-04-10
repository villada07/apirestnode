import { pool } from '../db.js'

export const getCitas = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM cita')
        res.json(rows)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getCita = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM cita WHERE id_cita = ?', [req.params.id])
        if (rows.length <= 0) return res.status(404).json({ message: 'cita no encontrada' })
        res.json(rows[0])
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const createCita = async (req, res) => {
    try {
        const { fecha, hora, motivo, id_vehiculo } = req.body
        const [rows] = await pool.query(
            'INSERT INTO cita (fecha, hora, motivo, id_vehiculo) VALUES (?, ?, ?, ?)',
            [fecha, hora, motivo, id_vehiculo]
        )
        res.json({ id: rows.insertId, fecha, hora, motivo, id_vehiculo })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const updateCita = async (req, res) => {
    try {
        const { id } = req.params
        const { fecha, hora, motivo, id_vehiculo } = req.body
        const [result] = await pool.query(
            'UPDATE cita SET fecha = IFNULL(?, fecha), hora = IFNULL(?, hora), motivo = IFNULL(?, motivo), id_vehiculo = IFNULL(?, id_vehiculo) WHERE id_cita = ?',
            [fecha, hora, motivo, id_vehiculo, id]
        )
        
        if (result.affectedRows === 0) return res.status(404).json({ message: 'cita no encontrada' })
        
        const [rows] = await pool.query('SELECT * FROM cita WHERE id_cita = ?', [id])
        res.json(rows[0])
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const deleteCita = async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM cita WHERE id_cita = ?', [req.params.id])
        if (result.affectedRows <= 0) return res.status(404).json({ message: 'cita no encontrada' })
        res.sendStatus(204)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}