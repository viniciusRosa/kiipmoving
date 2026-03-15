import { DeleteTaskUseCase } from './delete-task.use-case';
import { InMemoryTaskRepository } from '../../infrastructure/database/in-memory/in-memory-task.repository';
import { Task } from '../entities/task.entity';

describe('DeleteTaskUseCase (BDD)', () => {
  let useCase: DeleteTaskUseCase;
  let repository: InMemoryTaskRepository;

  beforeEach(() => {
    repository = new InMemoryTaskRepository();
    useCase = new DeleteTaskUseCase(repository);
  });

  describe('Cenário: Deleção de tarefa com sucesso', () => {
    it('Deve remover a tarefa do repositório quando o ID for válido', async () => {
      // Given
      const task = new Task('1', 'T1', null, 'A1', 'pending', new Date());
      repository.tasks = [task];

      // When
      await useCase.execute('1');

      // Then
      const deletedTask = await repository.findById('1');
      expect(deletedTask).toBeNull();
      expect(repository.tasks).toHaveLength(0);
    });
  });

  describe('Cenário: Falha ao deletar tarefa inexistente', () => {
    it('Deve lançar erro quando o ID da tarefa não for encontrado', async () => {
      // When & Then
      await expect(useCase.execute('invalid-id')).rejects.toThrow(
        'Task not found',
      );
    });
  });
});
