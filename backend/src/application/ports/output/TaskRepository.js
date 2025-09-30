/**
 * Interfaz para el repositorio de tareas
 * Define los métodos que deben implementar los adaptadores
 */
class TaskRepository {
  async findAll() {
    throw new Error('Método findAll no implementado');
  }

  async findById(id) {
    throw new Error('Método findById no implementado');
  }

  async save(task) {
    throw new Error('Método save no implementado');
  }

  async update(task) {
    throw new Error('Método update no implementado');
  }

  async delete(id) {
    throw new Error('Método delete no implementado');
  }
}

module.exports = TaskRepository;