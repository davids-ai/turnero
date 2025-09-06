const express = require('express');
const cors = require('cors');
const session = require('express-session');
const usuarioRoutes = require('./routes/usuarioRoutes');
const turnoRoutes = require('./routes/turnoRoutes');
const authRoutes = require('./routes/authRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const reporteRoutes = require('./routes/reporteRoutes');
const notificacionRoutes = require('./routes/notificacionRoutes');
const monitorRoutes = require('./routes/monitorRoutes');
const consultaTurnoRoutes = require('./routes/consultaTurnoRoutes');


const app = express();
app.use(cors({
	origin: 'http://localhost:4200',
	credentials: true
}));
app.use(express.json());
app.use(session({
	secret: process.env.SESSION_SECRET || 'supersecret',
	resave: false,
	saveUninitialized: false,
	cookie: { secure: false, httpOnly: true, maxAge: 24 * 60 * 60 * 1000 }
}));



module.exports = app;
