import { Injectable } from '@nestjs/common';
import { Task, TaskStatus } from '../../../../domain/entities/task.entity';
import { ITaskRepository } from '../../../../domain/repositories/task.repository.interface';
import { PrismaService } from '../prisma.service';
import { PrismaTaskMapper } from '../mappers/prisma-task.mapper';

@Injectable()
export class PrismaTaskRepository implements ITaskRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filterStatus?: TaskStatus): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany({
      where: filterStatus ? { status: filterStatus } : {},
    });

    return tasks.map(PrismaTaskMapper.toDomain);
  }

  async findById(id: string): Promise<Task | null> {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) return null;

    return PrismaTaskMapper.toDomain(task);
  }

  async save(task: Task): Promise<Task> {
    const data = PrismaTaskMapper.toPrisma(task);

    const createdTask = await this.prisma.task.create({
      data,
    });

    return PrismaTaskMapper.toDomain(createdTask);
  }

  async update(task: Task): Promise<Task> {
    const data = PrismaTaskMapper.toPrisma(task);

    const updatedTask = await this.prisma.task.update({
      where: { id: task.id },
      data,
    });

    return PrismaTaskMapper.toDomain(updatedTask);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.task.delete({
      where: { id },
    });
  }
}
