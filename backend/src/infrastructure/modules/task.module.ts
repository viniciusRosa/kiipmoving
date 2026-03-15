import { Module } from '@nestjs/common';
import { DatabaseModule } from '../modules/database.module';
import { CreateTaskUseCase } from '../../domain/use-cases/create-task.use-case';
import { ListTasksUseCase } from '../../domain/use-cases/list-tasks.use-case';
import { UpdateTaskStatusUseCase } from '../../domain/use-cases/update-task-status.use-case';
import { UpdateTaskUseCase } from '../../domain/use-cases/update-task.use-case';
import { DeleteTaskUseCase } from '../../domain/use-cases/delete-task.use-case';
import { TaskController } from '../http/task.controller';

@Module({
  imports: [DatabaseModule],
  controllers: [TaskController],
  providers: [
    CreateTaskUseCase,
    ListTasksUseCase,
    UpdateTaskStatusUseCase,
    UpdateTaskUseCase,
    DeleteTaskUseCase,
  ],
  exports: [
    CreateTaskUseCase,
    ListTasksUseCase,
    UpdateTaskStatusUseCase,
    UpdateTaskUseCase,
    DeleteTaskUseCase,
  ],
})
export class TaskModule {}
