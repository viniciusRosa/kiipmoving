import { IsString, IsOptional, MaxLength, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTaskDto {
  @ApiProperty({
    description: 'Título da tarefa',
    maxLength: 255,
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  title?: string;

  @ApiProperty({
    description: 'Descrição detalhada da tarefa',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Nome do responsável pela tarefa',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  assignee?: string;

  @ApiProperty({
    description: 'Status da tarefa',
    enum: ['pending', 'in_progress', 'done'],
    required: false,
  })
  @IsEnum(['pending', 'in_progress', 'done'])
  @IsOptional()
  status?: 'pending' | 'in_progress' | 'done';
}
