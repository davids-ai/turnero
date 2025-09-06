const express = require('express');
const router = express.Router();
const notificacionController = require('../controllers/notificacionController');

/**
 * @swagger
 * /api/notificaciones:
 *   get:
 *     summary: Listar notificaciones pendientes
 *     responses:
 *       200:
 *         description: Lista de notificaciones
 */
router.get('/', notificacionController.listarNotificaciones);

/**
 * @swagger
 * /api/notificaciones/{id}/leida:
 *   patch:
 *     summary: Marcar notificación como leída
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Notificación marcada como leída
 */
router.patch('/:id/leida', notificacionController.marcarLeida);

module.exports = router;
