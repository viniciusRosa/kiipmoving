import { Inject, Injectable } from '@nestjs/common';
import { Task, TaskStatus } from '../entities/task.entity';
import {
  ITaskRepository,
  TASK_REPOSITORY,
} from '../repositories/task.repository.interface';

@Injectable()
export class ListTasksUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(status?: TaskStatus): Promise<Task[]> {
    return this.taskRepository.findAll(status);
  }
}
