require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initializeDatabase } = require('./src/infrastructure/config/database');

// Importar rutas
const taskRoutes = require('./src/interfaces/api/routes/taskRoutes');

// Inicializar la aplicación
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Inicializar la base de datos y luego configurar las rutas
async function startServer() {
  try {
    // Inicializar la base de datos primero
    await initializeDatabase();
    
    // Rutas
    app.use('/api/tasks', taskRoutes);

    // Ruta de prueba
    app.get('/', (req, res) => {
      res.json({ message: 'API de Arquitectura Hexagonal funcionando correctamente' });
    });

    // Iniciar el servidor
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;