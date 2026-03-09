
# 📦 Orders API

API REST para gerenciamento de pedidos com autenticação JWT.

Este projeto foi desenvolvido com **Node.js**, **Express** e **MongoDB**, permitindo criar, listar, atualizar, buscar e deletar pedidos. A API também possui **autenticação de usuários utilizando JWT** para proteger rotas.

---

# 🚀 Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS

---

# 📁 Estrutura do projeto

```
src
 ├ controllers
 │   ├ AuthController.js
 │   └ OrderController.js
 │
 ├ models
 │   ├ Order.js
 │   └ User.js
 │
 ├ routes
 │   ├ authRoutes.js
 │   └ orderRoutes.js
 │
 ├ mappers
 │   └ orderMapper.js
 │
 ├ middlewares
 │   └ authMiddleware.js
 │
 ├ config
 │   └ database.js
 │
 └ app.js
```

---

# ⚙️ Instalação

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/orders-api.git
```

Entre na pasta do projeto:

```bash
cd orders-api
```

Instale as dependências:

```bash
npm install
```

---

# ▶️ Executando o projeto

Inicie o servidor:

```bash
npm start
```

Servidor rodando em:

```
http://localhost:3000
```

---

# 🔐 Autenticação

A API utiliza **JWT (JSON Web Token)** para proteger as rotas.

Fluxo de autenticação:

1. Registrar usuário  
2. Fazer login  
3. Receber token JWT  
4. Usar token nas rotas protegidas  

---

# 👤 Registrar usuário

POST `/register`

```json
{
  "email": "admin@email.com",
  "password": "123456"
}
```

---

# 🔑 Login

POST `/login`

```json
{
  "email": "admin@email.com",
  "password": "123456"
}
```

Resposta:

```json
{
  "token": "jwt_token"
}
```

---

# 🔒 Autorização

Para acessar rotas protegidas use o header:

```
Authorization: Bearer TOKEN
```

---

# 📦 Endpoints de pedidos

## Criar pedido

POST `/order`

```json
{
  "numeroPedido": "123",
  "valorTotal": 1000,
  "dataCriacao": "2024-03-10T10:00:00Z",
  "items": [
    {
      "idItem": 1,
      "quantidadeItem": 2,
      "valorItem": 500
    }
  ]
}
```

---

## Listar pedidos

GET `/order/list`

---

## Buscar pedido

GET `/order/:numeroPedido`

---

## Atualizar pedido

PUT `/order/:numeroPedido`

---

## Deletar pedido

DELETE `/order/:numeroPedido`

---

# 🧪 Testes

A API pode ser testada utilizando:

- Postman
- Insomnia
- Thunder Client

---

# Documentação

https://jitterbit.docs.buildwithfern.com/jitterbit/login-user

---

# 📌 Melhorias futuras

- Validação de dados
- Paginação de pedidos
- Logs estruturados
- Deploy em cloud

---

# 📄 Licença

Projeto sob licença MIT.
