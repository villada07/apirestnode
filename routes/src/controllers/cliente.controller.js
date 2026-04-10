// src/controllers/cliente.controller.js

export const getClientes = (req, res) => {
    res.json({ mensaje: "Lista de clientes" });
};

export const getCliente = (req, res) => {
    const { id } = req.params;
    res.json({ mensaje: `Cliente con id ${id}` });
};

export const createCliente = (req, res) => {
    res.json({ mensaje: "Cliente creado" });
};

export const updateCliente = (req, res) => {
    const { id } = req.params;
    res.json({ mensaje: `Cliente ${id} actualizado` });
};

export const deleteCliente = (req, res) => {
    const { id } = req.params;
    res.json({ mensaje: `Cliente ${id} eliminado` });
};