const express = require('express');
const router = express.Router();
const monitorController = require('../controllers/monitorController');



/**
 * @swagger
 * /api/monitor/turnos:
 *   get:
 *     summary: Obtener los turnos en estado 'esperando' y 'en atencion' del día actual, agrupados por consultorio
 *     tags: [Monitor]
 *     responses:
 *       200:
 *         description: Lista de turnos agrupados por consultorio y estado
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   consultorio:
 *                     type: string
 *                   esperando:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         id_turno:
 *                           type: integer
 *                         usuario:
 *                           type: string
 *                   en_atencion:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         id_turno:
 *                           type: integer
 *                         usuario:
 *                           type: string
 */
router.get('/turnos', monitorController.obtenerTurnosMonitor);

module.exports = router;
