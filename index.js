import express from 'express';
import usuariosRouter from './routes/usuarios.routes.js';
import productosRouter from './routes/productos.routes.js';
import db from './db.js';

const app = express();

app.use(express.json());
app.use(express.static('public'));

app.use(usuariosRouter);
app.use(productosRouter); 

const port = process.env.PORT || 3000;

// Probar conexión antes de levantar
try {
  const conn = await db.getConnection();
  console.log('✅ Conectado a MySQL:', process.env.DB_NAME);
  conn.release();
} catch (err) {
  console.error('❌ Error de conexión a MySQL:', err.message);
  process.exit(1);
}

app.listen(port, () => {
  console.log(`API lista en http://localhost:${port}`);
});
