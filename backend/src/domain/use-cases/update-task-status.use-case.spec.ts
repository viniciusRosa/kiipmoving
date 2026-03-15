import { UpdateTaskStatusUseCase } from './update-task-status.use-case';
import { InMemoryTaskRepository } from '../../infrastructure/database/in-memory/in-memory-task.repository';
import { Task } from '../entities/task.entity';

describe('UpdateTaskStatusUseCase (BDD)', () => {
  let useCase: UpdateTaskStatusUseCase;
  let repository: InMemoryTaskRepository;

  beforeEach(() => {
    repository = new InMemoryTaskRepository();
    useCase = new UpdateTaskStatusUseCase(repository);
  });

  describe('Cenário: Atualização de status com sucesso', () => {
    it('Deve atualizar o status de uma tarefa de "pending" para "in_progress"', async () => {
      // Given
      const task = new Task('1', 'T1', null, 'A1', 'pending', new Date());
      repository.tasks = [task];

      // When
      const result = await useCase.execute('1', 'in_progress');

      // Then
      expect(result.status).toBe('in_progress');
      const updated = await repository.findById('1');
      expect(updated?.status).toBe('in_progress');
    });
  });

  describe('Cenário: Falha ao atualizar tarefa inexistente', () => {
    it('Deve lançar erro quando o ID da tarefa não for encontrado', async () => {
      // When & Then
      await expect(useCase.execute('invalid-id', 'done')).rejects.toThrow(
        'Task not found',
      );
    });
  });

  describe('Cenário: Falha por regra de negócio da entidade', () => {
    it('Deve lançar erro ao tentar atualizar uma tarefa que já está "done"', async () => {
      // Given
      const task = new Task('1', 'T1', null, 'A1', 'done', new Date());
      repository.tasks = [task];

      // When & Then
      await expect(useCase.execute('1', 'in_progress')).rejects.toThrow(
        'Cannot update a completed task',
      );
    });
  });
});
