// Socket para el monitor
const monitores = new Set();

function setupMonitorSocket(io, getTurnosActuales) {
  const pool = require('../config/db');
  io.on('connection', (socket) => {
    socket.on('identificacion', async (data) => {
      if (data.rol === 'monitor') {
        monitores.add(socket);
        // Enviar turnos actuales al monitor, agregando consultorio_nombre
        let turnos = await getTurnosActuales();
        turnos = await Promise.all(turnos.map(async turno => {
          const [consultorio] = await pool.query('SELECT nombre FROM consultorios WHERE id_consultorio = ?', [turno.id_consultorio]);
          return {
            ...turno,
            consultorio_nombre: consultorio[0]?.nombre || null
          };
        }));
        socket.emit('turnos_actuales', turnos);
        // Eliminar de la lista al desconectarse
        socket.on('disconnect', () => {
          monitores.delete(socket);
        });
      }
    });
  });
}

// Funciones para emitir eventos a monitores

// Emitir evento de nuevo turno esperando a todos los monitores
function emitirNuevoTurno(turno) {
  const pool = require('../config/db');
  Promise.all(Array.from(monitores).map(async socket => {
    const [consultorio] = await pool.query('SELECT nombre FROM consultorios WHERE id_consultorio = ?', [turno.id_consultorio]);
    socket.emit('nuevo_turno', {
      ...turno,
      consultorio_nombre: consultorio[0]?.nombre || null
    });
  }));
}

// Emitir evento de turno en atención a todos los monitores
function emitirTurnoEnAtencion(turno) {
  const pool = require('../config/db');
  Promise.all(Array.from(monitores).map(async socket => {
    const [consultorio] = await pool.query('SELECT nombre FROM consultorios WHERE id_consultorio = ?', [turno.id_consultorio]);
    socket.emit('turno_en_atencion', {
      ...turno,
      consultorio_nombre: consultorio[0]?.nombre || null
    });
  }));
}

// Emitir evento de turno atendido a todos los monitores
function emitirTurnoAtendido(turno) {
  const pool = require('../config/db');
  Promise.all(Array.from(monitores).map(async socket => {
    const [consultorio] = await pool.query('SELECT nombre FROM consultorios WHERE id_consultorio = ?', [turno.id_consultorio]);
    socket.emit('turno_atendido', {
      ...turno,
      consultorio_nombre: consultorio[0]?.nombre || null
    });
  }));
}

module.exports = {
  setupMonitorSocket,
  emitirNuevoTurno,
  emitirTurnoEnAtencion,
  emitirTurnoAtendido
};
