import { Task, TaskStatus } from '../types';

export class TaskService {
  private static instance: TaskService;
  private tasks: Task[] = [
    {
      id: '1',
      title: 'Configurar ambiente de desenvolvimento',
      description: 'Instalar dependências e configurar o Next.js com Tailwind CSS.',
      status: 'completed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deadline: new Date(Date.now() + 86400000).toISOString(),
    },
    {
      id: '2',
      title: 'Implementar Design System Base',
      description: 'Criar componentes de Button, Input e Textarea.',
      status: 'in-progress',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deadline: new Date(Date.now() + 172800000).toISOString(),
    },
    {
      id: '3',
      title: 'Desenvolver listagem de tarefas',
      description: 'Criar a página principal com filtros e busca.',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deadline: new Date(Date.now() + 259200000).toISOString(),
    },
  ];

  private constructor() {}

  public static getInstance(): TaskService {
    if (!TaskService.instance) {
      TaskService.instance = new TaskService();
    }
    return TaskService.instance;
  }

  async getAllTasks(): Promise<Task[]> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return [...this.tasks];
  }

  async createTask(payload: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const newTask: Task = {
      ...payload,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.tasks.push(newTask);
    return newTask;
  }

  async updateTask(id: string, payload: Partial<Task>): Promise<Task> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) throw new Error('Task not found');

    const updatedTask = {
      ...this.tasks[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    this.tasks[index] = updatedTask;
    return updatedTask;
  }

  async deleteTask(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }
}

export const taskService = TaskService.getInstance();
