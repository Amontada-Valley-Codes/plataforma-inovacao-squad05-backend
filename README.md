💡 Plataforma de Inovação – Backend (Squad 05)

Este é o backend da Plataforma de Inovação, desenvolvido pelo Squad 05 da equipe Amontada Valley Codes.
Ele fornece a API responsável por gerenciar usuários, ideias/projetos e permissões dentro da plataforma.

---

🧠 Sobre o Projeto

A ideia central do projeto é conectar pessoas que têm ideias inovadoras a mentores e administradores, criando um ambiente colaborativo.
No backend, nós assumimos as seguintes responsabilidades:

Cadastro e autenticação de usuários (com diferentes perfis: comum, avaliador, gestor)

Criação, leitura, atualização e exclusão de ideias/projetos

Controle de acesso com base em papéis de usuário

Validação de dados e tratamento de erros para tornar a API mais confiável

Preparação para integração com um frontend que consumirá essas rotas

---

⚙️ Tecnologias Utilizadas
🧱 Linguagem e Ambiente

- TypeScript → linguagem principal do projeto

- Node.js → ambiente de execução JavaScript no servidor

---

🚀 Framework

- NestJS (v11) → framework principal para construção da API REST (modular, tipado e baseado em decorators)

- @nestjs/common, @nestjs/passport, @nestjs/swagge, @nestjs/passport

- Usa o padrão modular + injeção de dependência, comum em projetos escaláveis

---
🗄️ Banco de Dados e ORM

- Prisma ORM (v6) → ferramenta moderna de acesso ao banco de dados

- Utilizado com PostgreSQL (confirmado por você)

- Arquivos de configuração geralmente ficam em /prisma/schema.prisma

- Seeds automáticos:
  prisma/seed.ts
  prisma/seed_startup.ts

---

🔐 Autenticação e Segurança

Passport → middleware de autenticação

Passport-JWT → autenticação baseada em tokens JWT

@nestjs/jwt e @nestjs/passport → integrações do NestJS com o Passport

bcrypt → criptografia de senhas

---

📋 Validação e Transformação de Dados

class-validator → validação de DTOs (Data Transfer Objects)

class-transformer → transformação de objetos (ex: excluir campos sensíveis no retorno da API)

---

📘 Documentação da API

- Swagger (via @nestjs/swagger) → geração automática de documentação interativa da API

- A documentação provavelmente está disponível em:
👉 http://localhost:3000/api.

---

🧩 Scripts Importantes

- Script	Descrição
- start	Inicia o servidor
- start:dev	Inicia o servidor em modo de desenvolvimento com hot reload
- build	Compila o projeto TypeScript
- seed / seed:startup	Popula o banco de dados com dados iniciais

---

📦 Banco e Ferramentas Externas

- PostgreSQL → banco de dados relacional usado com o Prisma
  Docker → Uso para containerização e deploy

---

🧭 Resumo das Principais Tecnologias

** Categoria	Tecnologia **
- Linguagem	      TypeScript
- Framework   	  NestJS
- ORM         	  Prisma
- Banco de Dados	PostgreSQL
- Autenticação	  JWT + Passport
- Validação	      class-validator
- Documentação	  Swagger

---

##Autores GitHub    Links
- FrankFeitosa      https://github.com/FrankFeitosa
- Luanavitoria20    https://github.com/Luanavitoria20
- marcos02193       https://github.com/marcos02193
- Nneettoo01        https://github.com/Nneettoo01
