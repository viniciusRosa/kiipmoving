import { ApiProperty } from '@nestjs/swagger';

export type TaskStatus = 'pending' | 'in_progress' | 'done';

export class Task {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  public readonly id: string;

  @ApiProperty({ example: 'Finalizar relatório' })
  public title: string;

  @ApiProperty({
    example: 'Concluir o relatório mensal de vendas',
    nullable: true,
  })
  public description: string | null;

  @ApiProperty({ example: 'João Silva' })
  public assignee: string;

  @ApiProperty({
    example: 'pending',
    enum: ['pending', 'in_progress', 'done'],
  })
  public status: TaskStatus;

  @ApiProperty({ example: '2024-03-15T10:00:00Z' })
  public readonly createdAt: Date;

  constructor(
    id: string,
    title: string,
    description: string | null,
    assignee: string,
    status: TaskStatus,
    createdAt: Date,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.assignee = assignee;
    this.status = status;
    this.createdAt = createdAt;
    if (!title || title.trim() === '') {
      throw new Error('Task title cannot be empty');
    }
    if (!assignee || assignee.trim() === '') {
      throw new Error('Task assignee cannot be empty');
    }
  }

  updateStatus(newStatus: TaskStatus): void {
    if (this.status === 'done') {
      throw new Error('Cannot update a completed task');
    }
    if (!['pending', 'in_progress', 'done'].includes(newStatus)) {
      throw new Error('Invalid task status');
    }
    this.status = newStatus;
  }
}
