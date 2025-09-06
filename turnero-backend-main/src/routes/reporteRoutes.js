const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');

/**
 * @swagger
 * /api/reportes/turnos:
 *   get:
 *     summary: Obtener turnos del día, semana o mes, o por doctor y fecha
 *     parameters:
 *       - in: query
 *         name: doctorId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: fecha
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Lista de turnos
 */
router.get('/turnos', reporteController.listarTurnos);

/**
 * @swagger
 * /api/reportes/estadisticas:
 *   get:
 *     summary: Obtener estadísticas de turnos
 *     responses:
 *       200:
 *         description: Estadísticas generales
 */
router.get('/estadisticas', reporteController.estadisticas);

module.exports = router;
