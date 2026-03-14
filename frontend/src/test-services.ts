import { taskService } from './services/taskService';
import { userService } from './services/userService';

async function testServices() {
  console.log('--- Testing UserService ---');
  const users = await userService.getUsers();
  console.log('Users found:', users.length);
  users.forEach(u => console.log(`- ${u.name} (${u.email})`));

  console.log('\n--- Testing TaskService ---');
  const tasks = await taskService.getAllTasks();
  console.log('Tasks found:', tasks.length);
  tasks.forEach(t => console.log(`- [${t.status}] ${t.title}`));

  console.log('\n--- Testing Create Task ---');
  const newTask = await taskService.createTask({
    title: 'Nova Tarefa de Teste',
    description: 'Testando a criação de tarefa via service.',
    status: 'pending',
  });
  console.log('Created task ID:', newTask.id);

  const updatedTasks = await taskService.getAllTasks();
  console.log('Total tasks now:', updatedTasks.length);
}

testServices().catch(console.error);
