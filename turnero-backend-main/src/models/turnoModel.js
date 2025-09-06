
  const pool = require('../config/db');

const TurnoModel = {
  async findAll(filters = {}) {
    let sql = 'SELECT * FROM turnos';
    const conditions = [];
    const values = [];
    if (filters.estado) {
      conditions.push('estado = ?');
      values.push(filters.estado);
    }
    if (filters.fecha_atencion) {
      conditions.push('DATE(fecha_atencion) = ?');
      values.push(filters.fecha_atencion);
    }
    if (conditions.length) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }
    const [rows] = await pool.query(sql, values);
    return rows;
  },

    // Buscar el siguiente turno en estado 'esperando' para un doctor
    async findNextEsperando(idDoctor) {
      const sql = `SELECT * FROM turnos WHERE id_doctor = ? AND estado = 'esperando' ORDER BY fecha_creacion ASC, id_turno ASC LIMIT 1`;
      const [rows] = await pool.query(sql, [idDoctor]);
      return rows[0] || null;
    },

    // Actualizar solo el estado de un turno
    async updateEstado(id, estado) {
      const sql = `UPDATE turnos SET estado = ? WHERE id_turno = ?`;
      await pool.query(sql, [estado, id]);
      return await this.findByPk(id);
    },
  async findByPk(id) {
    const sql = 'SELECT * FROM turnos WHERE id_turno = ? LIMIT 1';
    const [rows] = await pool.query(sql, [id]);
    return rows[0] || null;
  },

  async update(id, data) {
    const fields = [];
    const values = [];
    for (const key in data) {
      fields.push(`${key} = ?`);
      values.push(data[key]);
    }
    const sql = `UPDATE turnos SET ${fields.join(', ')} WHERE id_turno = ?`;
    values.push(id);
    await pool.query(sql, values);
    return await this.findByPk(id);
  },

  async create(turno) {
    const sql = `INSERT INTO turnos (
      paciente_nombre,
      paciente_documento,
      id_doctor,
      id_recepcionista,
      id_consultorio,
      fecha_atencion,
      estado,
      fecha_creacion,
      turno_previo_id,
      orden_paciente
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [
      turno.paciente_nombre,
      turno.paciente_documento,
      turno.id_doctor,
      turno.id_recepcionista,
      turno.id_consultorio,
      turno.fecha_atencion || null,
      turno.estado,
      turno.fecha_creacion,
      turno.turno_previo_id || null,
      turno.orden_paciente
    ];
    const [result] = await pool.query(sql, values);
    // Retornar el turno insertado con id_turno y todos los datos
    return {
      id_turno: result.insertId,
      ...turno
    };
  },

  // Buscar el siguiente turno pendiente por turno_previo_id
  findPendientePorPrevio: async function(turno_previo_id) {
    const sql = `SELECT * FROM turnos WHERE turno_previo_id = ? AND estado = 'pendiente' ORDER BY orden_paciente ASC LIMIT 1`;
    const [rows] = await pool.query(sql, [turno_previo_id]);
    return rows[0] || null;
  },

  // Buscar el último turno de un paciente por documento
  async findUltimoPorPaciente(paciente_documento) {
    const sql = `SELECT * FROM turnos WHERE paciente_documento = ? ORDER BY orden_paciente DESC LIMIT 1`;
    const [rows] = await pool.query(sql, [paciente_documento]);
    return rows[0] || null;
  },

  // Buscar el siguiente turno pendiente por turno_previo_id
  findPendientePorPrevio: async function(turno_previo_id) {
    const sql = `SELECT * FROM turnos WHERE turno_previo_id = ? AND estado = 'pendiente' ORDER BY orden_paciente ASC LIMIT 1`;
    const [rows] = await pool.query(sql, [turno_previo_id]);
    return rows[0] || null;
  },
};

module.exports = TurnoModel;
