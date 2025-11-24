const express = require('express');
const router = express.Router();

const pool = require("../database/database.js");

// GET /concesionario -> listar todos los concesionarios
router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM concesionario");
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener concesionarios" });
        console.log("Error: " + error);
    }
});

// GET /concesionario/:id -> obtener un concesionario por id
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query("SELECT * FROM concesionario WHERE id = ?", [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: "Concesionario no encontrado" });
        }

        res.status(200).json(rows[0]);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al obtener concesionario" });
    }
});

// POST /concesionario -> crear un concesionario
router.post("/", async (req, res) => {
    try {
        const { nombre, direccion, descripcion } = req.body;
        const [result] = await pool.query(
            "INSERT INTO concesionario (nombre, direccion, descripcion) VALUES (?, ?, ?)",
            [nombre, direccion, descripcion]
        );

        res.status(201).json({
            mensaje: "Concesionario creado correctamente",
            id: result.insertId
        });
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al crear concesionario" });
    }
});

// PUT /concesionario/:id -> actualizar un concesionario
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, direccion, descripcion } = req.body;

        await pool.query(
            "UPDATE concesionario SET nombre = ?, direccion = ?, descripcion = ? WHERE id = ?",
            [nombre, direccion, descripcion, id]
        );

        res.status(200).json({ mensaje: "Concesionario actualizado correctamente" });
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al actualizar concesionario" });
    }
});

// DELETE /concesionario/:id -> eliminar un concesionario
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM concesionario WHERE id = ?", [id]);
        res.status(200).json({ mensaje: "Se ha eliminado el concesionario" });
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ error: "Error al eliminar concesionario" });
    }
});

module.exports = router;
