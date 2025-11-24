const express = require('express');
const router = express.Router();

const pool = require("../database/database.js");

// GET /motos -> listar todas las motos con datos del concesionario (JOIN)
router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                m.id,
                m.marca,
                m.modelo,
                m.placa,
                m.cilindraje,
                m.tipo,
                c.id AS concesionario_id,
                c.nombre AS concesionario_nombre
            FROM moto m
            LEFT JOIN concesionario c ON m.concesionario_id = c.id
        `);
        res.status(200).json(rows);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al obtener las motos" });
    }
});

// GET /motos/:id -> obtener una moto por id
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query(`
            SELECT 
                m.id,
                m.marca,
                m.modelo,
                m.placa,
                m.cilindraje,
                m.tipo,
                c.id AS concesionario_id,
                c.nombre AS concesionario_nombre
            FROM moto m
            LEFT JOIN concesionario c ON m.concesionario_id = c.id
            WHERE m.id = ?
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: "Moto no encontrada" });
        }

        res.status(200).json(rows[0]);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al obtener la moto" });
    }
});

// GET /motos/concesionario/:idConcesionario -> motos de un concesionario
router.get("/concesionario/:idConcesionario", async (req, res) => {
    try {
        const { idConcesionario } = req.params;
        const [rows] = await pool.query(`
            SELECT 
                m.id,
                m.marca,
                m.modelo,
                m.placa,
                m.cilindraje,
                m.tipo
            FROM moto m
            WHERE m.concesionario_id = ?
        `, [idConcesionario]);

        res.status(200).json(rows);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al obtener las motos por concesionario" });
    }
});

// POST /motos -> crear una moto
router.post("/", async (req, res) => {
    try {
        const { marca, modelo, placa, cilindraje, tipo, concesionario_id } = req.body;

        const [result] = await pool.query(`
            INSERT INTO moto (marca, modelo, placa, cilindraje, tipo, concesionario_id)
            VALUES (?, ?, ?, ?, ?, ?)
        `, [marca, modelo, placa, cilindraje, tipo, concesionario_id]);

        res.status(201).json({
            mensaje: "Moto registrada correctamente",
            id: result.insertId
        });
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al registrar la moto" });
    }
});

// PUT /motos/:id -> actualizar una moto
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { marca, modelo, placa, cilindraje, tipo, concesionario_id } = req.body;

        await pool.query(`
            UPDATE moto
            SET marca = ?, modelo = ?, placa = ?, cilindraje = ?, tipo = ?, concesionario_id = ?
            WHERE id = ?
        `, [marca, modelo, placa, cilindraje, tipo, concesionario_id, id]);

        res.status(200).json({ mensaje: "Moto actualizada correctamente" });
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al actualizar la moto" });
    }
});

// DELETE /motos/:id -> eliminar una moto
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM moto WHERE id = ?", [id]);
        res.status(200).json({ mensaje: "Moto eliminada correctamente" });
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al eliminar la moto" });
    }
});

module.exports = router;
