const TaskUseCases = require('../../../core/use-cases/TaskUseCases');
const TaskRepositorySQLite = require('../../../infrastructure/repositories/sqlite/TaskRepositorySQLite');
const { initializeDatabase } = require('../../../infrastructure/config/database');

// Inicialización diferida del repositorio y casos de uso
let taskRepository;
let taskUseCases;

// Función para inicializar las dependencias
const initializeDependencies = async () => {
  await initializeDatabase();
  taskRepository = new TaskRepositorySQLite();
  taskUseCases = new TaskUseCases(taskRepository);
};

// Controlador de tareas
const taskController = {
  // Inicializar las dependencias
  initialize: async () => {
    await initializeDependencies();
  },

  // Obtener todas las tareas
  getAllTasks: async (req, res) => {
    try {
      if (!taskUseCases) await initializeDependencies();
      const tasks = await taskUseCases.getAllTasks();
      res.json(tasks.map(task => task.toJSON()));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Obtener una tarea por ID
  getTaskById: async (req, res) => {
    try {
      if (!taskUseCases) await initializeDependencies();
      const task = await taskUseCases.getTaskById(parseInt(req.params.id));
      if (!task) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
      }
      res.json(task.toJSON());
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Crear una nueva tarea
  createTask: async (req, res) => {
    try {
      if (!taskUseCases) await initializeDependencies();
      const { title, description } = req.body;
      const task = await taskUseCases.createTask({ title, description });
      res.status(201).json(task.toJSON());
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // Actualizar una tarea
  updateTask: async (req, res) => {
    try {
      if (!taskUseCases) await initializeDependencies();
      const id = parseInt(req.params.id);
      const task = await taskUseCases.updateTask(id, req.body);
      res.json(task.toJSON());
    } catch (error) {
      if (error.message.includes('no encontrada')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(400).json({ error: error.message });
    }
  },

  // Eliminar una tarea
  deleteTask: async (req, res) => {
    try {
      if (!taskUseCases) await initializeDependencies();
      const id = parseInt(req.params.id);
      const result = await taskUseCases.deleteTask(id);
      if (!result) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Cambiar el estado de una tarea
  changeTaskStatus: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;
      const task = await taskUseCases.changeTaskStatus(id, status);
      res.json(task.toJSON());
    } catch (error) {
      if (error.message.includes('no encontrada')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(400).json({ error: error.message });
    }
  }
};

module.exports = taskController;