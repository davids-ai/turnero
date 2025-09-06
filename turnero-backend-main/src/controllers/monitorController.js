
const pool = require('../config/db');


exports.obtenerTurnosMonitor = async (req, res) => {
  try {
    const hoy = new Date().toISOString().slice(0, 10); // 'YYYY-MM-DD'
    const query = `
      SELECT 
        t.id_turno,
        c.id_consultorio,
        c.nombre AS consultorio,
        u.nombre AS usuario,
        t.estado
      FROM TURNOS t
      JOIN CONSULTORIOS c ON t.id_consultorio = c.id_consultorio
      JOIN USUARIOS u ON t.id_doctor = u.id_usuario
      WHERE (t.estado = 'esperando' OR t.estado = 'en_atencion')
        AND DATE(t.fecha_creacion) = ?
    `;
    const [rows] = await pool.query(query, [hoy]);

    // Agrupar por consultorio y estado
    const consultorios = {};
    rows.forEach(row => {
      if (!consultorios[row.consultorio]) {
        consultorios[row.consultorio] = {
          consultorio: row.consultorio,
          esperando: [],
          en_atencion: []
        };
      }
      if (row.estado === 'esperando') {
        consultorios[row.consultorio].esperando.push({ id_turno: row.id_turno, usuario: row.usuario });
      } else if (row.estado === 'en_atencion') {
        consultorios[row.consultorio].en_atencion.push({ id_turno: row.id_turno, usuario: row.usuario });
      }
    });
  // Filtrar consultorios que tengan al menos un turno activo
  const activos = Object.values(consultorios).filter(c => c.esperando.length > 0 || c.en_atencion.length > 0);
  res.json(activos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los turnos' });
  }
};
