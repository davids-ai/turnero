const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'secret';

exports.generateToken = (user) => {
  return jwt.sign({ id: user.id_usuario, rol: user.rol }, SECRET, { expiresIn: '8h' });
};

exports.verifyToken = (token) => {
  return jwt.verify(token, SECRET);
};
