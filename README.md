# KiipMoving - Task Manager SaaS

## 🚀 Tecnologias

### Frontend

- **Framework**: Next.js 15+ (React 19)
- **Estilização**: Tailwind CSS
- **Formulários**: React Hook Form + Zod
- **Ícones**: React Icons (Fi)

### Backend

- **Framework**: NestJS
- **ORM**: Prisma
- **Banco de Dados**: PostgreSQL
- **Documentação**: Swagger (OpenAPI)

### Infraestrutura

- **Containerização**: Docker & Docker Compose
- **Servidor**: Node.js 20 (Debian Slim)

## 🐳 Como Executar (Docker)

A maneira mais rápida de rodar o ecossistema completo (Frontend, Backend e Banco) é usando o Docker Compose.

### Pré-requisitos

- Docker instalado
- Docker Compose instalado

### Passo a Passo

1. **Subir o ambiente**:

   ```bash
   docker compose build --no-cache
   docker compose up
   ```

2. **Verificar os containers**:

   ```bash
   docker compose ps
   ```

3. **Links de acesso**:
   - **Frontend**: [http://localhost:3000](http://localhost:3000)
   - **Backend API**: [http://localhost:3001](http://localhost:3001)
   - **Documentação API (Swagger)**: [http://localhost:3001/api](http://localhost:3001/api)

## 🛠️ Desenvolvimento Local

Se preferir rodar os serviços separadamente para desenvolvimento:

### Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 📝 Notas de Implementação

- **Resiliência do Banco**: O backend possui um script de inicialização (`start.sh`) que aguarda a prontidão do PostgreSQL antes de aplicar as migrações e iniciar o servidor.
- **Integração**: O frontend consome a API REST do backend através de um cliente centralizado com tratamento global de erros via `apiFetch`.
- **Modals**: A interface utiliza modais dinâmicos para criação e edição de tarefas, com validação de dados em tempo real.
