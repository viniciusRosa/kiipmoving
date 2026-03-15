import { CreateTaskUseCase } from './create-task.use-case';
import { InMemoryTaskRepository } from '../../infrastructure/database/in-memory/in-memory-task.repository';
import { CreateTaskDto } from '../../application/dtos/create-task.dto';

describe('CreateTaskUseCase (BDD)', () => {
  let useCase: CreateTaskUseCase;
  let repository: InMemoryTaskRepository;

  beforeEach(() => {
    repository = new InMemoryTaskRepository();
    useCase = new CreateTaskUseCase(repository);
  });

  describe('Cenário: Criação de uma nova tarefa válida', () => {
    it('Deve criar uma tarefa com sucesso e persistir no repositório', async () => {
      // Given (Dado que)
      const dto: CreateTaskDto = {
        title: 'Estudar Clean Architecture',
        description: 'Ler o livro do Uncle Bob',
        assignee: 'Vinícius',
      };

      // When (Quando)
      const result = await useCase.execute(dto);

      // Then (Então)
      expect(result.id).toBeDefined();
      expect(result.title).toBe(dto.title);
      expect(result.status).toBe('pending');
      expect(result.assignee).toBe(dto.assignee);
      expect(result.createdAt).toBeInstanceOf(Date);

      const savedTask = await repository.findById(result.id);
      expect(savedTask).toEqual(result);
    });
  });

  describe('Cenário: Criação de tarefa com status default', () => {
    it('Deve garantir que toda nova tarefa comece com status "pending"', async () => {
      const dto: CreateTaskDto = {
        title: 'Tarefa Teste',
        assignee: 'Admin',
      };

      const result = await useCase.execute(dto);

      expect(result.status).toBe('pending');
    });
  });

  describe('Cenário: Falha na criação por dados inválidos', () => {
    it('Deve lançar erro se o título for vazio (Regra de Negócio da Entidade)', async () => {
      const dto: CreateTaskDto = {
        title: '',
        assignee: 'Vinícius',
      };

      await expect(useCase.execute(dto)).rejects.toThrow(
        'Task title cannot be empty',
      );
    });

    it('Deve lançar erro se o responsável for vazio', async () => {
      const dto: CreateTaskDto = {
        title: 'Título Válido',
        assignee: '  ',
      };

      await expect(useCase.execute(dto)).rejects.toThrow(
        'Task assignee cannot be empty',
      );
    });
  });
});
