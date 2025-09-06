
// Instancia de Socket.IO para emitir eventos desde el controlador
let ioInstancia = null;

// Configuración del socket de turnos
function configurarTurnoSocket(io) {
  ioInstancia = io;
  io.on('connection', (socket) => {
    console.log('Cliente conectado:', socket.id);
    // Log de todos los eventos recibidos
    socket.onAny((evento, ...args) => {
      console.log(`[SOCKET] Evento recibido: ${evento}`, args);
    });
    socket.on('disconnect', () => {
      console.log('Cliente desconectado:', socket.id);
    });
    // Log de eventos emitidos desde el servidor
    const originalEmit = socket.emit;
    socket.emit = function(evento, ...args) {
      console.log(`[SOCKET] Evento emitido: ${evento}`, args);
      originalEmit.apply(socket, [evento, ...args]);
    };

    // Suscripción a sala por doctor
    socket.on('subscribe', ({ usuarioId }) => {
      if (usuarioId) {
        const sala = `doctor_${usuarioId}`;
        socket.join(sala);
        console.log(`[SOCKET] Socket ${socket.id} unido a sala ${sala}`);
      }
    });
  });
}


// Emitir cuando un turno pasa a 'esperando' SOLO al doctor dueño
function emitirNuevoTurno(turno) {
  if (ioInstancia && turno.id_doctor) {
    const sala = `doctor_${turno.id_doctor}`;
    ioInstancia.to(sala).emit('nuevo_turno', turno);
    console.log(`[SOCKET] Emitiendo 'nuevo_turno' a sala ${sala}:`, turno);
  }
}

// Emitir cuando un turno pasa a 'en_atencion' SOLO al doctor que atiende
function emitirTurnoEnAtencion(turno) {
  if (ioInstancia && turno.id_doctor) {
    const sala = `doctor_${turno.id_doctor}`;
    ioInstancia.to(sala).emit('turno_en_atencion', turno);
    console.log(`[SOCKET] Emitiendo 'turno_en_atencion' a sala ${sala}:`, turno);
  }
}

// Emitir cuando un turno es atendido SOLO al doctor dueño
function emitirTurnoAtendido(turno) {
  if (ioInstancia && turno.id_doctor) {
    const sala = `doctor_${turno.id_doctor}`;
    ioInstancia.to(sala).emit('turno_atendido', turno);
    console.log(`[SOCKET] Emitiendo 'turno_atendido' a sala ${sala}:`, turno);
  }
}

module.exports = {
  configurarTurnoSocket,
  emitirNuevoTurno,
  emitirTurnoEnAtencion,
  emitirTurnoAtendido
};
