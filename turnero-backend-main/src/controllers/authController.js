const UsuarioModel = require('../models/usuarioModel');
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

exports.login = async (req, res) => {
  const { usuario, password } = req.body;
  const user = await UsuarioModel.findByUsuario(usuario);
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }
  // Guardar datos en la sesión
  req.session.usuario = user.usuario;
  req.session.rol = user.rol;
  req.session.id_usuario = user.id_usuario;
  res.json({ message: 'Login exitoso', usuario: user.usuario, nombre: user.nombre, rol: user.rol });
};

exports.logout = async (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Sesión cerrada' });
  });
};
