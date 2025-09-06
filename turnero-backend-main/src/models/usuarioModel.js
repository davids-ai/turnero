const pool = require('../config/db');

const UsuarioModel = {
  async findByUsuario(usuario) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE usuario = ?', [usuario]);
    return rows[0];
  },
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM usuarios');
    return rows;
  },
  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE id_usuario = ?', [id]);
    return rows[0];
  },
  async create(data) {
    const { nombre, usuario, password, rol } = data;
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, usuario, password, rol, activo, fecha_creacion) VALUES (?, ?, ?, ?, 1, NOW())',
      [nombre, usuario, password, rol]
    );
    return { id_usuario: result.insertId, nombre, usuario, rol, activo: 1 };
  },
  async update(id, data) {
    const fields = [];
    const values = [];
    for (const key in data) {
      fields.push(`${key} = ?`);
      values.push(data[key]);
    }
    if (!fields.length) return null;
    await pool.query(`UPDATE usuarios SET ${fields.join(', ')} WHERE id_usuario = ?`, [...values, id]);
    return this.findById(id);
  },
  async delete(id) {
    await pool.query('DELETE FROM usuarios WHERE id_usuario = ?', [id]);
  }
};

module.exports = UsuarioModel;
