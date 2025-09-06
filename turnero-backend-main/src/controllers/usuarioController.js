const UsuarioModel = require('../models/usuarioModel');
const bcrypt = require('bcryptjs');

// Función login eliminada, ahora está en authController
exports.listarUsuarios = async (req, res) => {
  // Solo admin: verifica por ejemplo req.session.rol si usas sesiones
  if (!req.session || req.session.rol !== 'admin') return res.status(403).json({ error: 'Sin permisos' });
  const usuarios = await UsuarioModel.findAll();
  res.json(usuarios);
};

exports.obtenerUsuario = async (req, res) => {
  const usuario = await UsuarioModel.findById(req.params.id);
  if (!usuario) return res.status(404).json({ error: 'No encontrado' });
  res.json(usuario);
};

exports.crearUsuario = async (req, res) => {
  const { nombre, usuario, password, rol } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const nuevo = await UsuarioModel.create({ nombre, usuario, password: hash, rol });
  res.status(201).json(nuevo);
};

exports.modificarUsuario = async (req, res) => {
  const { nombre, usuario, rol, activo } = req.body;
  const actualizado = await UsuarioModel.update(req.params.id, { nombre, usuario, rol, activo });
  res.json(actualizado);
};

exports.eliminarUsuario = async (req, res) => {
  await UsuarioModel.delete(req.params.id);
  res.json({ message: 'Usuario eliminado' });
};

exports.activarUsuario = async (req, res) => {
  const { activo } = req.body;
  const actualizado = await UsuarioModel.update(req.params.id, { activo });
  res.json(actualizado);
};
// Otros métodos: CRUD, activar/desactivar, etc.

const dotenv = require('dotenv');
dotenv.config();

exports.actualizarPassword = async (req, res) => {
  const { usuario, nuevaPassword, secretkey } = req.body;
  if (!usuario || !nuevaPassword || !secretkey) {
    return res.status(400).json({ error: 'Faltan datos requeridos' });
  }
  if (secretkey !== process.env.SECRETKEY) {
    return res.status(403).json({ error: 'Secretkey inválida' });
  }
  const user = await UsuarioModel.findByUsuario(usuario);
  if (!user) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  const hash = await bcrypt.hash(nuevaPassword, 10);
  await UsuarioModel.update(user.id, { password: hash });
  res.json({ message: 'Contraseña actualizada' });
};
