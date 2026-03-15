import { Task, TaskStatus } from '../types';
import { apiFetch } from './api';

export class TaskService {
  private static instance: TaskService;

  private constructor() {}

  public static getInstance(): TaskService {
    if (!TaskService.instance) {
      TaskService.instance = new TaskService();
    }
    return TaskService.instance;
  }

  async getAllTasks(): Promise<Task[]> {
    return apiFetch<Task[]>('/tasks');
  }

  async createTask(payload: { title: string; description: string | null; assignee: string }): Promise<Task> {
    return apiFetch<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
    return apiFetch<Task>(`/tasks/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  async updateTask(id: string, payload: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task> {
    return apiFetch<Task>(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  }

  async deleteTask(id: string): Promise<void> {
    return apiFetch<void>(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }
}

export const taskService = TaskService.getInstance();
