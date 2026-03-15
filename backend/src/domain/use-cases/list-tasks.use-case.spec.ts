import { ListTasksUseCase } from './list-tasks.use-case';
import { InMemoryTaskRepository } from '../../infrastructure/database/in-memory/in-memory-task.repository';
import { Task } from '../entities/task.entity';

describe('ListTasksUseCase (BDD)', () => {
  let useCase: ListTasksUseCase;
  let repository: InMemoryTaskRepository;

  beforeEach(() => {
    repository = new InMemoryTaskRepository();
    useCase = new ListTasksUseCase(repository);
  });

  describe('Cenário: Listagem de todas as tarefas', () => {
    it('Deve retornar todas as tarefas cadastradas quando nenhum filtro é fornecido', async () => {
      // Given
      const task1 = new Task('1', 'T1', null, 'A1', 'pending', new Date());
      const task2 = new Task('2', 'T2', null, 'A1', 'done', new Date());
      repository.tasks = [task1, task2];

      // When
      const result = await useCase.execute();

      // Then
      expect(result).toHaveLength(2);
      expect(result).toContain(task1);
      expect(result).toContain(task2);
    });
  });

  describe('Cenário: Listagem filtrada por status', () => {
    it('Deve retornar apenas tarefas com o status "done"', async () => {
      // Given
      const task1 = new Task('1', 'T1', null, 'A1', 'pending', new Date());
      const task2 = new Task('2', 'T2', null, 'A1', 'done', new Date());
      repository.tasks = [task1, task2];

      // When
      const result = await useCase.execute('done');

      // Then
      expect(result).toHaveLength(1);
      expect(result[0].status).toBe('done');
      expect(result[0].id).toBe('2');
    });

    it('Deve retornar uma lista vazia se nenhuma tarefa corresponder ao filtro', async () => {
      // Given
      const task1 = new Task('1', 'T1', null, 'A1', 'pending', new Date());
      repository.tasks = [task1];

      // When
      const result = await useCase.execute('done');

      // Then
      expect(result).toHaveLength(0);
    });
  });

  describe('Cenário: Lista vazia', () => {
    it('Deve retornar um array vazio quando não houver tarefas cadastradas', async () => {
      // When
      const result = await useCase.execute();

      // Then
      expect(result).toEqual([]);
    });
  });
});
