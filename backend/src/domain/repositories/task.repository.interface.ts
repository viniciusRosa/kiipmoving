import { Task, TaskStatus } from '../entities/task.entity';

export interface ITaskRepository {
  findAll(filterStatus?: TaskStatus): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  save(task: Task): Promise<Task>;
  update(task: Task): Promise<Task>;
  delete(id: string): Promise<void>;
}

export const TASK_REPOSITORY = Symbol('ITaskRepository');
