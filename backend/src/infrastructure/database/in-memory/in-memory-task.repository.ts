import { ITaskRepository } from '../../../domain/repositories/task.repository.interface';
import { Task, TaskStatus } from '../../../domain/entities/task.entity';

export class InMemoryTaskRepository implements ITaskRepository {
  public tasks: Task[] = [];

  async findAll(filterStatus?: TaskStatus): Promise<Task[]> {
    if (!filterStatus) return [...this.tasks];
    return this.tasks.filter((t) => t.status === filterStatus);
  }

  async findById(id: string): Promise<Task | null> {
    const task = this.tasks.find((t) => t.id === id);
    return task || null;
  }

  async save(task: Task): Promise<Task> {
    this.tasks.push(task);
    return task;
  }

  async update(task: Task): Promise<Task> {
    const index = this.tasks.findIndex((t) => t.id === task.id);
    if (index !== -1) {
      this.tasks[index] = task;
    }
    return task;
  }

  async delete(id: string): Promise<void> {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }
}
