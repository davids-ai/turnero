// =======================
// Dependencias principales
// =======================
const http = require('http');
const cors = require('cors');
const socketIO = require('socket.io');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

// =======================
// Importar rutas
// =======================
const usuarioRoutes = require('./src/routes/usuarioRoutes');
const turnoRoutes = require('./src/routes/turnoRoutes');
const authRoutes = require('./src/routes/authRoutes');
const doctorRoutes = require('./src/routes/doctorRoutes');
const reporteRoutes = require('./src/routes/reporteRoutes');
const notificacionRoutes = require('./src/routes/notificacionRoutes');
const monitorRoutes = require('./src/routes/monitorRoutes');
const consultaTurnoRoutes = require('./src/routes/consultaTurnoRoutes');

// =======================
// Inicializar app y servidor HTTP
// =======================
const app = require('./src/app');
const server = http.createServer(app);

// =======================
// Configuración de Socket.IO
// =======================
const io = socketIO(server, {
  cors: { origin: '*' }
});


// Importar sockets
const turnoSocket = require('./src/sockets/turnoSocket');
turnoSocket.configurarTurnoSocket(io);
const monitorSocket = require('./src/sockets/monitorSocket');
const TurnoModel = require('./src/models/turnoModel');

// Función para obtener todos los turnos actuales (pendientes, en atención y finalizados)
async function getTurnosActuales() {
  // Solo turnos del día actual
  const hoy = new Date().toISOString().slice(0, 10); // 'YYYY-MM-DD'
  const sql = `SELECT id_turno, paciente_nombre, estado, id_doctor, id_consultorio FROM turnos WHERE DATE(fecha_creacion) = ?`;
  const pool = require('./src/config/db');
  const [rows] = await pool.query(sql, [hoy]);
  return rows;
}

// Inicializar socket del monitor
monitorSocket.setupMonitorSocket(io, getTurnosActuales);

// Middleware para inyectar io en req antes de las rutas
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Definir rutas después de inyectar io
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/turnos', turnoRoutes);
app.use('/api/doctores', doctorRoutes);
app.use('/api/reportes', reporteRoutes);
app.use('/api/notificaciones', notificacionRoutes);
app.use('/api/monitor', monitorRoutes);
app.use('/api/consulta-turnos', consultaTurnoRoutes);

// =======================
// Swagger configuración
// =======================
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Turnero',
      version: '1.0.0',
      description: 'Documentación del API para el sistema de turnos'
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor local'
      }
    ]
  },
  apis: ['./routes/*.js', './src/routes/*.js'], // Documentación en comentarios de rutas
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// =======================
// Rutas
// =======================
app.use('/api/turnos', turnoRoutes);

// =======================

// =======================
// Iniciar servidor
// =======================
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
  console.log(`Documentación API en http://localhost:${PORT}/api-docs`);
});
