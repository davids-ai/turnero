const Turno = require('../models/turnoModel');

exports.listarTurnosPendientes = async (req, res) => {
  // Lógica para listar turnos pendientes de un doctor
  res.json({ message: 'Listar turnos pendientes para el doctor ' + req.params.id });
};

exports.marcarEnAtencion = async (req, res) => {
  // Lógica para marcar turno como "en atención"
  res.json({ message: 'Turno ' + req.params.turnoId + ' en atención para el doctor ' + req.params.id });
};

exports.marcarAtendido = async (req, res) => {
  // Lógica para marcar turno como "atendido"
  res.json({ message: 'Turno ' + req.params.turnoId + ' atendido para el doctor ' + req.params.id });
};
