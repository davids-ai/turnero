module.exports = (roles = []) => (req, res, next) => {
  // Validar por sesión en vez de token
  if (!req.session || !req.session.rol) {
    return res.status(401).json({ error: 'No autenticado' });
  }
  if (roles.length && !roles.includes(req.session.rol)) {
    return res.status(403).json({ error: 'Sin permisos' });
  }
  next();
};
