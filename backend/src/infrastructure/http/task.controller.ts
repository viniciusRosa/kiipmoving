import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { CreateTaskUseCase } from '../../domain/use-cases/create-task.use-case';
import { ListTasksUseCase } from '../../domain/use-cases/list-tasks.use-case';
import { UpdateTaskStatusUseCase } from '../../domain/use-cases/update-task-status.use-case';
import { UpdateTaskUseCase } from '../../domain/use-cases/update-task.use-case';
import { DeleteTaskUseCase } from '../../domain/use-cases/delete-task.use-case';
import { CreateTaskDto } from '../../application/dtos/create-task.dto';
import { UpdateTaskStatusDto } from '../../application/dtos/update-task-status.dto';
import { UpdateTaskDto } from '../../application/dtos/update-task.dto';
import { Task, TaskStatus } from '../../domain/entities/task.entity';

@ApiTags('tasks')
@Controller('tasks')
export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly listTasksUseCase: ListTasksUseCase,
    private readonly updateTaskStatusUseCase: UpdateTaskStatusUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma nova tarefa' })
  @ApiResponse({
    status: 201,
    description: 'Tarefa criada com sucesso.',
    type: Task,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  async create(@Body() createTaskDto: CreateTaskDto) {
    return this.createTaskUseCase.execute(createTaskDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as tarefas' })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: ['pending', 'in_progress', 'done'],
    description: 'Filtrar tarefas por status',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de tarefas retornada.',
    type: [Task],
  })
  async findAll(@Query('status') status?: TaskStatus) {
    return this.listTasksUseCase.execute(status);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Atualizar o status de uma tarefa' })
  @ApiParam({ name: 'id', description: 'ID da tarefa' })
  @ApiResponse({
    status: 200,
    description: 'Status atualizado com sucesso.',
    type: Task,
  })
  @ApiResponse({ status: 404, description: 'Tarefa não encontrada.' })
  @ApiResponse({ status: 400, description: 'Transição de status inválida.' })
  async updateStatus(
    @Param('id') id: string,
    @Body() updateTaskStatusDto: UpdateTaskStatusDto,
  ) {
    try {
      return await this.updateTaskStatusUseCase.execute(
        id,
        updateTaskStatusDto.status,
      );
    } catch (error) {
      if (error.message === 'Task not found') {
        throw new NotFoundException(error.message);
      }
      throw new BadRequestException(error.message);
    }
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar uma tarefa' })
  @ApiParam({ name: 'id', description: 'ID da tarefa' })
  @ApiResponse({
    status: 200,
    description: 'Tarefa atualizada com sucesso.',
    type: Task,
  })
  @ApiResponse({ status: 404, description: 'Tarefa não encontrada.' })
  async update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    try {
      return await this.updateTaskUseCase.execute(id, updateTaskDto);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      if (message === 'Task not found') {
        throw new NotFoundException(message);
      }
      throw new BadRequestException(message);
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Deletar uma tarefa' })
  @ApiParam({ name: 'id', description: 'ID da tarefa' })
  @ApiResponse({ status: 204, description: 'Tarefa deletada com sucesso.' })
  @ApiResponse({ status: 404, description: 'Tarefa não encontrada.' })
  async remove(@Param('id') id: string) {
    try {
      await this.deleteTaskUseCase.execute(id);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      if (message === 'Task not found') {
        throw new NotFoundException(message);
      }
      throw error;
    }
  }
}
