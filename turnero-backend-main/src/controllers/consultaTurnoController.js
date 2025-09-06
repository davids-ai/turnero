const TurnoModel = require('../models/turnoModel');

// Consultar todos los turnos (sin filtros, público)
exports.consultarTodosTurnos = async (req, res) => {
  try {
    const turnos = await TurnoModel.findAll();
    res.json(turnos);
  } catch (err) {
    res.status(500).json({ error: 'Error al consultar todos los turnos' });
  }
};
// Consultar turnos por id de usuario
exports.consultarTurnosPorUsuarioId = async (req, res) => {
  const usuarioId = req.params.usuarioId;
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    // Solo el primer turno creado (por fecha y id ascendente)
    const turnos = await TurnoModel.findAll({
      where: {
        estado: 'esperando',
        usuarioId,
        fecha: {
          $gte: today,
          $lt: tomorrow
        }
      },
      order: [['fecha', 'ASC'], ['id', 'ASC']],
      limit: 1
    });
    const primerTurno = turnos && turnos.length ? turnos[0] : null;
    // Emitir por websocket si existe io
    if (req.io && primerTurno) {
      req.io.emit('nuevoTurnoUsuario', primerTurno);
    }
    res.json(primerTurno ? [primerTurno] : []);
  } catch (err) {
    res.status(500).json({ error: 'Error al consultar los turnos por usuario' });
  }
};
