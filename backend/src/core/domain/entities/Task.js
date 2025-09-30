class Task {
  constructor(id, title, description, status = 'pending', createdAt = new Date()) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status;
    this.createdAt = createdAt;
  }

  static create(title, description) {
    if (!title || title.trim() === '') {
      throw new Error('El título de la tarea es obligatorio');
    }
    return new Task(null, title, description);
  }

  complete() {
    this.status = 'completed';
    return this;
  }

  pending() {
    this.status = 'pending';
    return this;
  }

  inProgress() {
    this.status = 'in_progress';
    return this;
  }

  isCompleted() {
    return this.status === 'completed';
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      status: this.status,
      createdAt: this.createdAt
    };
  }
}

module.exports = Task;