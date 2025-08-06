const pool = require('../db');

// POST - Crear nueva película/serie
exports.create = async (req, res) => {
  const { nombre, sinopsis, actores, duracion, tipo, categoria, anio_lanzamiento } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO peliculas (nombre, sinopsis, actores, duracion, tipo, categoria, anio_lanzamiento) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *',
      [nombre, sinopsis, actores, duracion, tipo, categoria, anio_lanzamiento]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear la película' });
  }
};

// GET ALL
exports.getAll = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM peliculas');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener películas' });
  }
};

// GET BY NAME
exports.getByName = async (req, res) => {
  const { nombre } = req.params;
  try {
    const result = await pool.query('SELECT * FROM peliculas WHERE LOWER(nombre) LIKE LOWER($1)', [`%${nombre}%`]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Película no encontrada' });
    }
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al buscar película' });
  }
};

// PUT - Actualizar
exports.update = async (req, res) => {
  const { id } = req.params;
  const { nombre, sinopsis, actores, duracion, tipo, categoria, anio_lanzamiento } = req.body;
  try {
    const result = await pool.query(
      'UPDATE peliculas SET nombre=$1, sinopsis=$2, actores=$3, duracion=$4, tipo=$5, categoria=$6, anio_lanzamiento=$7 WHERE id=$8 RETURNING *',
      [nombre, sinopsis, actores, duracion, tipo, categoria, anio_lanzamiento, id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Película no encontrada' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar película' });
  }
};

// DELETE
exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM peliculas WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Película no encontrada' });
    res.json({ mensaje: 'Película eliminada correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar película' });
  }
};
