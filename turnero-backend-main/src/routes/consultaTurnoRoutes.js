const express = require('express');
const router = express.Router();
const consultaTurnoController = require('../controllers/consultaTurnoController');

/**
 * @swagger
 * /api/consulta-turnos:
 *   get:
 *     summary: Consultar todos los turnos (sin filtros, público)
 *     tags:
 *       - ConsultaTurnos
 *     responses:
 *       200:
 *         description: Lista completa de turnos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Turno'
 *       500:
 *         description: Error al consultar todos los turnos
 */
router.get('/', consultaTurnoController.consultarTodosTurnos);
/**
 * @swagger
 * /api/consulta-turnos/usuario/{usuarioId}:
 *   get:
 *     summary: Consultar los turnos por id de usuario
 *     tags:
 *       - ConsultaTurnos
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Lista de turnos del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Turno'
 *       500:
 *         description: Error al consultar los turnos por usuario
 */
router.get('/usuario/:usuarioId', consultaTurnoController.consultarTurnosPorUsuarioId);

module.exports = router;
