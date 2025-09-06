const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');

/**
 * @swagger
 * /api/doctores/{id}/turnos:
 *   get:
 *     summary: Listar turnos pendientes para un doctor
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de turnos pendientes
 */
router.get('/:id/turnos', doctorController.listarTurnosPendientes);

/**
 * @swagger
 * /api/doctores/{id}/turnos/{turnoId}/atender:
 *   patch:
 *     summary: Marcar un turno como "en atención"
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Turno marcado como en atención
 */
router.patch('/:id/turnos/:turnoId/atender', doctorController.marcarEnAtencion);

/**
 * @swagger
 * /api/doctores/{id}/turnos/{turnoId}/finalizar:
 *   patch:
 *     summary: Marcar turno como "atendido"
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Turno marcado como atendido
 */
router.patch('/:id/turnos/:turnoId/finalizar', doctorController.marcarAtendido);

module.exports = router;
