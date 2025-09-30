const TaskRepository = require('../../../application/ports/output/TaskRepository');
const Task = require('../../../core/domain/entities/Task');
const { getDatabase } = require('../../config/database');

class TaskRepositorySQLite extends TaskRepository {
  constructor() {
    super();
    this.db = getDatabase();
  }

  async findAll() {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM tasks ORDER BY created_at DESC', [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows.map(row => this._mapToTask(row)));
      });
    });
  }

  async findById(id) {
    return new Promise((resolve, reject) => {
      this.db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row ? this._mapToTask(row) : null);
      });
    });
  }

  async save(task) {
    return new Promise((resolve, reject) => {
      this.db.run(
        'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
        [task.title, task.description, task.status],
        function(err) {
          if (err) reject(err);
          else {
            task.id = this.lastID;
            resolve(task);
          }
        }
      );
    });
  }

  async update(task) {
    return new Promise((resolve, reject) => {
      this.db.run(
        'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?',
        [task.title, task.description, task.status, task.id],
        (err) => {
          if (err) reject(err);
          else resolve(task);
        }
      );
    });
  }

  async delete(id) {
    return new Promise((resolve, reject) => {
      this.db.run('DELETE FROM tasks WHERE id = ?', [id], function(err) {
        if (err) reject(err);
        else resolve(this.changes > 0);
      });
    });
  }

  _mapToTask(row) {
    return new Task(
      row.id,
      row.title,
      row.description,
      row.status,
      new Date(row.created_at)
    );
  }
}

module.exports = TaskRepositorySQLite;