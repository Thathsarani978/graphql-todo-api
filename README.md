# GraphQL Todo API

## 1. Project Description

This project is a GraphQL API developed using **Apollo Server 5**, **Node.js**, and **MariaDB**.

The API allows users to manage Todo items through GraphQL queries and mutations. It uses JWT-based authentication to protect Todo operations.

The project connects to the provided MariaDB `RestApi` database and uses the existing `todoitems` table.

## 2. Technologies Used

- Node.js
- Apollo Server 5
- GraphQL
- MariaDB
- JSON Web Token (JWT)
- dotenv
- Supertest
- Node.js Test Runner

## 3. Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project folder:

```bash
cd YOUR_PROJECT_FOLDER
```

Install dependencies:

```bash
npm install
```

## 4. Environment Configuration

Create a `.env` file in the project root directory.

Configure the following environment variables:

```env
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=RestApi
```

Use the database credentials provided for the assignment.

## 5. Running the Server

Start the development server:

```bash
npm run dev
```

The GraphQL API runs at:

`http://localhost:4000/`

Open this address in a browser to access Apollo Sandbox and explore the GraphQL API.

## 6. Authentication

The API uses JWT authentication.

Users must first log in using the `login` mutation. The API returns an access token.

The access token must be included in the HTTP request headers when accessing protected Todo operations.

Header format:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Login Mutation

```graphql
mutation {
  login(username: "jk", password: "YOUR_PASSWORD") {
    username
    access_token
    token_type
    expires_in
  }
}
```

## 7. GraphQL Queries

### Get All Todos

Returns all Todo items.

```graphql
query {
  getAllTodos {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
```

### Get Todo by ID

Returns a Todo item using its ID.

```graphql
query {
  getTodoById(id: "YOUR_TODO_ID") {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
```

## 8. GraphQL Mutations

### Add Todo

Creates a new Todo item.

```graphql
mutation {
  addTodo(input: {
    title: "Learn GraphQL"
    description: "Practice GraphQL operations"
    state: todo
    dueDate: "2027-01-20"
  }) {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
```

### Update Todo

Updates an existing Todo item.

```graphql
mutation {
  updateTodo(
    id: "YOUR_TODO_ID"
    input: {
      title: "Learn GraphQL - Updated"
      description: "Practice GraphQL mutations"
      state: doing
      dueDate: "2027-02-20"
    }
  ) {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
```

### Delete Todo

Deletes a Todo item using its ID.

```graphql
mutation {
  deleteTodo(id: "YOUR_TODO_ID")
}
```

The mutation returns `true` when the Todo item is successfully deleted.

## 9. Todo State

The Todo state is defined using a GraphQL enum:

- `todo`
- `doing`
- `done`

## 10. Database

The API uses the existing `todoitems` table in the provided MariaDB `RestApi` database.

The table contains:

| Column | Description |
|---|---|
| id | Unique Todo ID (UUID) |
| title | Todo title |
| description | Optional description |
| state | Todo status |
| dueDate | Due date |
| createdAt | Creation date and time |
| updatedAt | Last update date and time |


## 11. Project Requirements

- Apollo Server 5 without WebSockets or Subscriptions.
- MariaDB integration using the provided `RestApi` database.
- JWT authentication for protected Todo operations.
- GraphQL queries and mutations for Todo management.
- Environment variables configured using `.env`.
