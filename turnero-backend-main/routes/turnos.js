const express = require('express');
const router = express.Router();
const pool = require('../db');

// Obtener todos los turnos
/**
 * @swagger
 * /turnos:
 *   get:
 *     summary: Obtiene todos los turnos
 *     tags: [Turnos]
 *     responses:
 *       200:
 *         description: Lista de turnos
 */
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM turnos');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /turnos:
 *   post:
 *     summary: Crea un nuevo turno
 *     tags: [Turnos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               paciente_nombre:
 *                 type: string
 *               doctor_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Turno creado correctamente
 */
// Crear un nuevo turno y notificar en tiempo real
router.post('/', async (req, res) => {
  const { paciente_nombre, doctor_id } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO turnos (paciente_nombre, doctor_id, estado) VALUES (?, ?, "esperando")',
      [paciente_nombre, doctor_id]
    );

    // Notificar a través de Socket.IO
    req.io.emit('nuevo_turno', {
      id: result.insertId,
      paciente_nombre,
      doctor_id,
      estado: 'esperando'
    });

    res.status(201).json({ message: 'Turno creado', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
