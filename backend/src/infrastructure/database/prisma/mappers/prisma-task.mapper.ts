import { Task as PrismaTask } from '@prisma/client';
import { Task, TaskStatus } from '../../../../domain/entities/task.entity';

export class PrismaTaskMapper {
  static toDomain(raw: PrismaTask): Task {
    return new Task(
      raw.id,
      raw.title,
      raw.description,
      raw.assignee,
      raw.status as TaskStatus,
      raw.createdAt,
    );
  }

  static toPrisma(domain: Task): PrismaTask {
    return {
      id: domain.id,
      title: domain.title,
      description: domain.description,
      assignee: domain.assignee,
      status: domain.status,
      createdAt: domain.createdAt,
    };
  }
}
