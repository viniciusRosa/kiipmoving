import { IsEnum, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TaskStatus } from '../../domain/entities/task.entity';

export class UpdateTaskStatusDto {
  @ApiProperty({
    description: 'Novo status da tarefa',
    enum: ['pending', 'in_progress', 'done'],
    example: 'in_progress',
  })
  @IsNotEmpty()
  @IsEnum(['pending', 'in_progress', 'done'], {
    message: 'Status deve ser: pending, in_progress ou done',
  })
  status: TaskStatus;
}
