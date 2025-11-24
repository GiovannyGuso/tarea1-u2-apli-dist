const express = require('express');
const router = express.Router();

const pool = require("../database/database.js");

// GET: listar todos los mantenimientos con datos de la moto
router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                man.id,
                man.fecha,
                man.descripcion,
                man.costo,
                m.marca,
                m.modelo,
                m.placa
            FROM mantenimiento man
            INNER JOIN moto m ON man.moto_id = m.id
        `);

        res.status(200).json(rows);
    } catch (error) {
        console.log("Error:", error);
        res.status(500).json({ error: "Error al obtener mantenimientos" });
    }
});

// GET: obtener mantenimientos de una moto específica
router.get("/moto/:idMoto", async (req, res) => {
    try {
        const { idMoto } = req.params;

        const [rows] = await pool.query(`
            SELECT 
                man.id,
                man.fecha,
                man.descripcion,
                man.costo
            FROM mantenimiento man
            WHERE man.moto_id = ?
        `, [idMoto]);

        res.status(200).json(rows);
    } catch (error) {
        console.log("Error:", error);
        res.status(500).json({ error: "Error al obtener mantenimientos por moto" });
    }
});

// POST: agregar un mantenimiento
router.post("/", async (req, res) => {
    try {
        const { moto_id, fecha, descripcion, costo } = req.body;

        const [result] = await pool.query(`
            INSERT INTO mantenimiento (moto_id, fecha, descripcion, costo)
            VALUES (?, ?, ?, ?)
        `, [moto_id, fecha, descripcion, costo]);

        res.status(201).json({
            mensaje: "Mantenimiento agregado correctamente",
            id: result.insertId
        });

    } catch (error) {
        console.log("Error:", error);
        res.status(500).json({ error: "Error al registrar mantenimiento" });
    }
});

module.exports = router;
