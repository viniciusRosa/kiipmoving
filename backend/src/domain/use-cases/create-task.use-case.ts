import { Inject, Injectable } from '@nestjs/common';
import { Task } from '../entities/task.entity';
import {
  ITaskRepository,
  TASK_REPOSITORY,
} from '../repositories/task.repository.interface';
import { CreateTaskDto } from '../../application/dtos/create-task.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class CreateTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(dto: CreateTaskDto): Promise<Task> {
    const task = new Task(
      randomUUID(),
      dto.title,
      dto.description ?? null,
      dto.assignee,
      'pending',
      new Date(),
    );

    return this.taskRepository.save(task);
  }
}
