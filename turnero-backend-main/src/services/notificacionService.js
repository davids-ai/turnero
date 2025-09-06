// Servicio para manejar notificaciones (WebSocket, DB, etc.)
module.exports = {
  enviarNotificacion: (io, mensaje) => {
    io.emit('notificacion', mensaje);
  }
};
