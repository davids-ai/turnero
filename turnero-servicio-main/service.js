
require('dotenv').config();
const { API_URL } = process.env;
const notifier = require('node-notifier');
const path = require('path');
const io = require('socket.io-client');

// Conexión al WebSocket
const socket = io(API_URL.replace('/api/consulta-turnos/usuario/2', ''));

socket.on('connect', () => {
  console.log('Conectado al WebSocket');
  socket.emit('subscribe', { usuarioId: 2 });
});

socket.on('nuevo_turno', (turnos) => {
  console.log('Turnos recibidos:', turnos);
  if (Array.isArray(turnos)) {
    turnos.filter(t => t.estado === 'esperando').forEach(turno => {
      showCustomNotification(turno);
    });
  }
});

function showCustomNotification(turno) {
  notifier.notify({
    title: 'Turno esperando',
    message: `Paciente: ${turno.paciente_nombre}\nDocumento: ${turno.paciente_documento}`,
    icon: path.join(__dirname, 'assets', 'logo.png'),
    sound: path.join(__dirname, 'assets', 'notify.mp3'),
    wait: true,
    actions: ['Aceptar']
  }, (err, response, metadata) => {
    if (metadata.activationValue === 'Aceptar') {
      try {
        console.log('Turno aceptado:', turno.id_turno);
      } catch (error) {
        console.error('Error al cambiar estado a "atendido":', error);
      }
    }
  });
}
