const Turno = require('../models/turnoModel');

exports.listarTurnos = async (req, res) => {
  // Lógica para listar turnos por día, semana, mes, doctor y fecha
  res.json({ message: 'Listar turnos para reportes', query: req.query });
};

exports.estadisticas = async (req, res) => {
  // Lógica para estadísticas de turnos
  res.json({ message: 'Estadísticas de turnos' });
};
