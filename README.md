
# Student Management System API

API para cadastro e gerenciamento de alunos, desenvolvida em Node.js, Express e PostgreSQL.

## 🚀 Funcionalidades

- Criar aluno
- Listar alunos
- Buscar aluno por ID
- Editar aluno (exceto RA e CPF)
- Excluir aluno
- Autenticação JWT

## 💻 Tecnologias

- Node.js
- Express
- Sequelize
- PostgreSQL
- JWT

## ⚙️ Instalação

```sh
npm install
npm run dev
```

## 🌐 Acesso à Aplicação

Após iniciar o projeto, acesse a API em:  
http://localhost:3000

## 📝 Endpoints

| Método | Rota                  | Descrição                        | curl exemplo                                      |
|--------|-----------------------|----------------------------------|---------------------------------------------------|
| POST   | /auth/login           | Login e geração de token JWT     | curl -X POST http://localhost:3000/auth/login     |
| POST   | /api/students         | Criar novo aluno                 | curl -X POST http://localhost:3000/api/students   |
| GET    | /api/students         | Listar todos os alunos           | curl http://localhost:3000/api/students           |
| GET    | /api/students/:id     | Buscar aluno por ID              | curl http://localhost:3000/api/students/1         |
| PUT    | /api/students/:id     | Editar aluno (exceto RA/CPF)     | curl -X PUT http://localhost:3000/api/students/1  |
| DELETE | /api/students/:id     | Excluir aluno                    | curl -X DELETE http://localhost:3000/api/students/1 |

> Todas as rotas de alunos exigem o header Authorization: Bearer TOKEN

## 📹 Vídeo Demonstrativo

https://youtu.be/4Wp_9cKqXKs
