const TurnoModel = require('../models/turnoModel');
const {
  emitirNuevoTurno,
  emitirTurnoEnAtencion,
  emitirTurnoAtendido
} = require('../sockets/turnoSocket');

// Listar turnos con filtros (estado, fecha, doctor)
exports.listarTurnos = async (req, res) => {
  try {
  const { estado, fecha } = req.query;
  const filters = {};
  if (estado) filters.estado = estado;
  if (fecha) filters.fecha_atencion = fecha;
  const turnos = await TurnoModel.findAll(filters);
    res.json(turnos);
  } catch (err) {
    res.status(500).json({ error: 'Error al listar turnos' });
  }
};

// Obtener turno por ID
exports.obtenerTurnoPorId = async (req, res) => {
  try {
    const turno = await TurnoModel.findByPk(req.params.id);
    if (!turno) return res.status(404).json({ error: 'Turno no encontrado' });
    res.json(turno);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener turno' });
  }
};

// Crear turno (FIFO por paciente_documento)
exports.crearTurno = async (req, res) => {
  try {
    const {
      paciente_nombre,
      paciente_documento,
      id_doctor,
      id_recepcionista,
      id_consultorio
    } = req.body;

    // Buscar el último turno del paciente
    const ultimoTurno = await TurnoModel.findUltimoPorPaciente(paciente_documento);
    let orden_paciente = 1;
    let turno_previo_id = null;
    let estado = 'esperando';

    if (ultimoTurno) {
      orden_paciente = ultimoTurno.orden_paciente + 1;
      turno_previo_id = ultimoTurno.id_turno;
      estado = 'pendiente';
    }

    // Crear el nuevo turno
    const nuevoTurno = await TurnoModel.create({
      paciente_nombre,
      paciente_documento,
      id_doctor,
      id_recepcionista,
      id_consultorio,
      orden_paciente,
      turno_previo_id,
      estado,
      fecha_creacion: new Date()
    });

    // Emitir solo si el turno entra como 'esperando'
    if (estado === 'esperando') {
      emitirNuevoTurno(nuevoTurno);
    }

    res.status(201).json(nuevoTurno);
  } catch (err) {
    console.error('Error al crear turno:', err);
    res.status(500).json({ error: 'Error al crear turno', detalle: err.message });
  }
};

// Modificar datos del turno
exports.modificarTurno = async (req, res) => {
  try {
    const turno = await TurnoModel.findByPk(req.params.id);
    if (!turno) return res.status(404).json({ error: 'Turno no encontrado' });
    await turno.update(req.body);
    res.json(turno);
  } catch (err) {
    res.status(500).json({ error: 'Error al modificar turno' });
  }
};

// Cambiar estado del turno (incluye desbloqueo FIFO)
exports.cambiarEstadoTurno = async (req, res) => {
  try {
    const turno = await TurnoModel.findByPk(req.params.id);
    if (!turno) return res.status(404).json({ error: 'Turno no encontrado' });
    const { estado } = req.body;
    let turnoActualizado;

    if (estado === 'en_atencion') {
      // Marcar turno en atención
      turnoActualizado = await TurnoModel.update(req.params.id, { estado, fecha_atencion: new Date() });
      emitirTurnoEnAtencion(turnoActualizado);
    } else if (estado === 'atendido' || estado === 'cancelado') {
      // Finalizar turno actual
      turnoActualizado = await TurnoModel.update(req.params.id, { estado, fecha_finalizacion: new Date() });
  emitirTurnoAtendido(turnoActualizado);

      // Buscar el siguiente turno dependiente (FIFO por turno_previo_id)
      const siguiente = await TurnoModel.findPendientePorPrevio(turno.id_turno);
      if (siguiente) {
        // Desbloquear el siguiente turno
        await TurnoModel.update(siguiente.id_turno, { estado: 'esperando' });
        // Emitir evento de nuevo turno
        emitirNuevoTurno(siguiente);
      }
    } else {
      // Otros cambios de estado
      turnoActualizado = await TurnoModel.updateEstado(req.params.id, estado);
    }
    res.json(turnoActualizado);
  } catch (err) {
    console.error('Error al cambiar estado del turno:', err);
    res.status(500).json({ error: 'Error al cambiar estado del turno', detalle: err.message });
  }
};

// Eliminar turno (opcional, normalmente se marca cancelado)
exports.eliminarTurno = async (req, res) => {
  try {
    const turno = await TurnoModel.findByPk(req.params.id);
    if (!turno) return res.status(404).json({ error: 'Turno no encontrado' });
    await turno.destroy();
    res.json({ mensaje: 'Turno eliminado' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar turno' });
  }
};
