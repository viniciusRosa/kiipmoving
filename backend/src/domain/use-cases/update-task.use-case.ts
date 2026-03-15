import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Task } from '../entities/task.entity';
import {
  ITaskRepository,
  TASK_REPOSITORY,
} from '../repositories/task.repository.interface';
import { UpdateTaskDto } from '../../application/dtos/update-task.dto';

@Injectable()
export class UpdateTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(id: string, dto: UpdateTaskDto): Promise<Task> {
    const task = await this.taskRepository.findById(id);

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    if (dto.title !== undefined) task.title = dto.title;
    if (dto.description !== undefined)
      task.description = dto.description ?? null;
    if (dto.assignee !== undefined) task.assignee = dto.assignee;
    if (dto.status !== undefined) {
      task.status = dto.status;
    }

    return this.taskRepository.update(task);
  }
}
