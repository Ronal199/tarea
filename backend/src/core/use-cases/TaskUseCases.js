const Task = require('../domain/entities/Task');

class TaskUseCases {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }

  async getAllTasks() {
    return await this.taskRepository.findAll();
  }

  async getTaskById(id) {
    return await this.taskRepository.findById(id);
  }

  async createTask(taskData) {
    const { title, description } = taskData;
    const task = Task.create(title, description);
    return await this.taskRepository.save(task);
  }

  async updateTask(id, taskData) {
    const existingTask = await this.taskRepository.findById(id);
    
    if (!existingTask) {
      throw new Error(`Tarea con id ${id} no encontrada`);
    }

    const updatedTask = new Task(
      existingTask.id,
      taskData.title || existingTask.title,
      taskData.description || existingTask.description,
      taskData.status || existingTask.status,
      existingTask.createdAt
    );

    return await this.taskRepository.update(updatedTask);
  }

  async deleteTask(id) {
    return await this.taskRepository.delete(id);
  }

  async changeTaskStatus(id, status) {
    const task = await this.taskRepository.findById(id);
    
    if (!task) {
      throw new Error(`Tarea con id ${id} no encontrada`);
    }

    switch (status) {
      case 'completed':
        task.complete();
        break;
      case 'pending':
        task.pending();
        break;
      case 'in_progress':
        task.inProgress();
        break;
      default:
        throw new Error(`Estado ${status} no válido`);
    }

    return await this.taskRepository.update(task);
  }
}

module.exports = TaskUseCases;