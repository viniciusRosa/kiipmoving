import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({
    description: 'Título da tarefa',
    maxLength: 255,
    example: 'Comprar leite',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiProperty({
    description: 'Descrição detalhada da tarefa',
    required: false,
    example: 'Ir ao mercado e comprar leite integral',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Nome do responsável pela tarefa',
    example: 'Vinícius',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  assignee: string;
}
