const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Inicializar el controlador antes de configurar las rutas
(async () => {
  try {
    await taskController.initialize();
    console.log('Controlador de tareas inicializado correctamente');
  } catch (error) {
    console.error('Error al inicializar el controlador de tareas:', error);
  }
})();

// Rutas para tareas
router.get('/', taskController.getAllTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', taskController.createTask);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;