import db from '../db.js';

// ─────────────────────────────────────────
// GET /productos  → listar todos (con JOIN)
// ─────────────────────────────────────────
export const getAll = async (req, res) => {
  const [productos] = await db.query(`
    SELECT
      p.id,
      p.nombre,
      p.precio,
      p.categoria_id,
      c.nombre AS categoria
    FROM productos p
    LEFT JOIN categorias c ON c.id = p.categoria_id
    ORDER BY p.id
  `);
  res.json(productos);
};

// ─────────────────────────────────────────
// GET /productos/:id  → obtener uno (con JOIN)
// ─────────────────────────────────────────
export const getOne = async (req, res) => {
  const id = req.params.id;
  const [rows] = await db.query(
    `SELECT
       p.id,
       p.nombre,
       p.precio,
       p.categoria_id,
       c.nombre AS categoria
     FROM productos p
     LEFT JOIN categorias c ON c.id = p.categoria_id
     WHERE p.id = ?`,
    [id]
  );
  const producto = rows.at(0);

  if (!producto) {
    return res.status(404).json({
      error: 'No encontrado'
    });
  }

  res.json(producto);
};

// ─────────────────────────────────────────
// POST /productos  → crear (SIN cambios)
// ─────────────────────────────────────────
export const create = async (req, res) => {
  const { nombre, precio, categoria_id } = req.body;
  const [result] = await db.query(
    'INSERT INTO productos (nombre, precio, categoria_id) VALUES (?, ?, ?)',
    [nombre, precio, categoria_id]
  );
  const [rows] = await db.query(
    'SELECT * FROM productos WHERE id = ?',
    [result.insertId]
  );
  res.status(201).json(rows.at(0));
};

// ─────────────────────────────────────────
// PUT /productos/:id  → actualizar (SIN cambios)
// ─────────────────────────────────────────
export const update = async (req, res) => {
  const { nombre, precio, categoria_id } = req.body;
  await db.query(
    'UPDATE productos SET nombre = ?, precio = ?, categoria_id = ? WHERE id = ?',
    [nombre, precio, categoria_id, req.params.id]
  );
  res.json({
    actualizado: true
  });
};

// ─────────────────────────────────────────
// DELETE /productos/:id  → eliminar (SIN cambios)
// ─────────────────────────────────────────
export const remove = async (req, res) => {
  await db.query(
    'DELETE FROM productos WHERE id = ?',
    [req.params.id]
  );
  res.status(204).end();
};