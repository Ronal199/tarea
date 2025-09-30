const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

let db;
let isInitialized = false;

function initializeDatabase() {
  return new Promise((resolve, reject) => {
    const dbPath = path.join(__dirname, '../../../database.sqlite');
    
    // Crear directorio si no existe
    const dbDir = path.dirname(dbPath);
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }

    db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Error al abrir la base de datos:', err.message);
        reject(err);
        return;
      }
      console.log('Conexión a la base de datos SQLite establecida');
      
      // Crear tabla de tareas si no existe
      db.run(`
        CREATE TABLE IF NOT EXISTS tasks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT,
          status TEXT DEFAULT 'pending',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('Error al crear la tabla:', err.message);
          reject(err);
        } else {
          console.log('Tabla de tareas creada o ya existente');
          isInitialized = true;
          console.log('Base de datos inicializada correctamente');
          resolve(db);
        }
      });
    });
  });
}

function getDatabase() {
  if (!db || !isInitialized) {
    throw new Error('La base de datos no ha sido inicializada');
  }
  return db;
}

module.exports = {
  initializeDatabase,
  getDatabase
};