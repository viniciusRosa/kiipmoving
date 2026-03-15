import { Module } from '@nestjs/common';
import { PrismaService } from '../database/prisma/prisma.service';
import { TASK_REPOSITORY } from '../../domain/repositories/task.repository.interface';
import { PrismaTaskRepository } from '../database/prisma/repositories/prisma-task.repository';

@Module({
  providers: [
    PrismaService,
    {
      provide: TASK_REPOSITORY,
      useClass: PrismaTaskRepository,
    },
  ],
  exports: [PrismaService, TASK_REPOSITORY],
})
export class DatabaseModule {}
