import { Module } from '@nestjs/common';
import { DatabaseModule } from '../modules/database.module';
import { CreateTaskUseCase } from '../../domain/use-cases/create-task.use-case';
import { ListTasksUseCase } from '../../domain/use-cases/list-tasks.use-case';
import { UpdateTaskStatusUseCase } from '../../domain/use-cases/update-task-status.use-case';
import { DeleteTaskUseCase } from '../../domain/use-cases/delete-task.use-case';
import { TaskController } from '../http/task.controller';

@Module({
  imports: [DatabaseModule],
  controllers: [TaskController],
  providers: [
    CreateTaskUseCase,
    ListTasksUseCase,
    UpdateTaskStatusUseCase,
    DeleteTaskUseCase,
  ],
  exports: [
    CreateTaskUseCase,
    ListTasksUseCase,
    UpdateTaskStatusUseCase,
    DeleteTaskUseCase,
  ],
})
export class TaskModule {}
