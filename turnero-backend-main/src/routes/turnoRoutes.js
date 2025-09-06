const express = require('express');
const router = express.Router();
const turnoController = require('../controllers/turnoController');
const auth = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /api/turnos:
 *   get:
 *     summary: Listar turnos con filtros
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: query
 *         name: estado
 *         schema:
 *           type: string
 *       - in: query
 *         name: fecha
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de turnos
 */

/**
 * @swagger
 * /api/turnos/{id}:
 *   get:
 *     summary: Obtener turno por ID
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Turno encontrado
 *       404:
 *         description: No encontrado
 */

/**
 * @swagger
 * /api/turnos:
 *   post:
 *     summary: Crear un nuevo turno
 *     tags:
 *       - Turnos
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               paciente_nombre:
 *                 type: string
 *               paciente_documento:
 *                 type: string
 *               id_doctor:
 *                 type: integer
 *               id_recepcionista:
 *                 type: integer
 *               id_consultorio:
 *                 type: integer
 *               turno_previo_id:
 *                 type: integer
 *                 description: ID del turno previo en la cadena FIFO (opcional, lo asigna el backend)
 *               orden_paciente:
 *                 type: integer
 *                 description: Orden del turno para el paciente (opcional, lo asigna el backend)
 *     responses:
 *       201:
 *         description: Turno creado
 *       500:
 *         description: Error al crear turno
 */

/**
 * @swagger
 * /api/turnos/{id}:
 *   put:
 *     summary: Modificar datos del turno
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               paciente_nombre:
 *                 type: string
 *               paciente_documento:
 *                 type: string
 *               id_doctor:
 *                 type: integer
 *               id_recepcionista:
 *                 type: integer
 *               id_consultorio:
 *                 type: integer
 *               fecha_atencion:
 *                 type: string
 *                 format: date-time
 *               turno_previo_id:
 *                 type: integer
 *                 description: ID del turno previo en la cadena FIFO (opcional, lo asigna el backend)
 *               orden_paciente:
 *                 type: integer
 *                 description: Orden del turno para el paciente (opcional, lo asigna el backend)
 *               estado:
 *                 type: string
 *     responses:
 *       200:
 *         description: Turno modificado
 *       404:
 *         description: No encontrado
 */

/**
 * @swagger
 * /api/turnos/{id}/estado:
 *   patch:
 *     summary: Cambiar estado del turno
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               estado:
 *                 type: string
 *                 enum:
 *                   - esperando
 *                   - en_atencion
 *                   - atendido
 *                   - cancelado
 *     responses:
 *       200:
 *         description: Estado actualizado
 *       404:
 *         description: No encontrado
 */

/**
 * @swagger
 * /api/turnos/{id}:
 *   delete:
 *     summary: Eliminar turno
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Turno eliminado
 *       404:
 *         description: No encontrado
 */

// Listar turnos es público
router.get('/', turnoController.listarTurnos);
// Las demás rutas requieren sesión
router.get('/:id', auth(), turnoController.obtenerTurnoPorId);
router.post('/', turnoController.crearTurno);
router.put('/:id', auth(), turnoController.modificarTurno);
router.patch('/:id/estado', turnoController.cambiarEstadoTurno);
router.delete('/:id', auth(), turnoController.eliminarTurno);

module.exports = router;
