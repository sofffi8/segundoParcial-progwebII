import 'dotenv/config'; // 1. Siempre primero
import express from 'express'; // ✅ Declarado UNA sola vez acá arriba
import cors from 'cors';
import sequelize from './config/database.js'; // Con .js al final
import routes from './routes/index.js';       // Con .js al final

const app = express();
const PORT = process.env.PORT || 3000;

// 2. Middlewares (Ahora sí, después de que 'app' existe)
app.use(cors());
app.use(express.json());

// 3. Rutas globales
app.use('/api', routes);

// 4. Conexión a la base de datos y encendido del servidor
sequelize
  .authenticate()
  .then(() => {
    console.log('Conexión a la base de datos OK');
    sequelize.sync({ alter: true }); 
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error de conexión:', error.message);
  });