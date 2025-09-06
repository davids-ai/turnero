exports.listarNotificaciones = async (req, res) => {
  // Lógica para listar notificaciones pendientes
  res.json({ message: 'Listar notificaciones pendientes' });
};

exports.marcarLeida = async (req, res) => {
  // Lógica para marcar notificación como leída
  res.json({ message: 'Notificación ' + req.params.id + ' marcada como leída' });
};
