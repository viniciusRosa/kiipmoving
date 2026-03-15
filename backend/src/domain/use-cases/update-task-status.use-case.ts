import { Inject, Injectable } from '@nestjs/common';
import { Task, TaskStatus } from '../entities/task.entity';
import {
  ITaskRepository,
  TASK_REPOSITORY,
} from '../repositories/task.repository.interface';

@Injectable()
export class UpdateTaskStatusUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(id: string, status: TaskStatus): Promise<Task> {
    const task = await this.taskRepository.findById(id);

    if (!task) {
      throw new Error('Task not found');
    }

    task.updateStatus(status);

    return this.taskRepository.update(task);
  }
}
