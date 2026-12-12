# GraphQL Todo API

## 1. Project Description

This project is a GraphQL API developed using **Apollo Server 5**, **Node.js**, and **MariaDB**.

The API allows users to manage Todo items through GraphQL queries and mutations. It uses JWT-based authentication to protect Todo operations.

The project connects to the provided MariaDB `RestApi` database and uses the existing `todoitems` table from the previous REST API assignment.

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

Clone the GitHub repository:

```bash
git clone https://github.com/Thathsarani978/graphql-todo-api.git
```

Navigate to the project folder:

```bash
cd graphql-todo-api
```

Install the project dependencies:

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

Use the database credentials and JWT secrets provided for the assignment.

**Security:** Never share actual database credentials or JWT secrets publicly. Keep sensitive environment variables secure.

## 5. Running the Server

Start the development server:

```bash
npm run dev
```

The GraphQL API runs at:

```text
http://localhost:4000/
```

Open this address in a web browser to access Apollo Sandbox and explore the GraphQL API.

## 6. Authentication

The API uses JSON Web Token (JWT) authentication to protect Todo operations.

Users must first log in using the `login` mutation. The API returns an access token after successful authentication.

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

Replace `YOUR_PASSWORD` with the appropriate login password.

### Authorization Header

After receiving the access token, open Apollo Sandbox and add the following HTTP header:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

Replace `YOUR_ACCESS_TOKEN` with the access token returned by the login mutation.

The authorization header must be included when accessing protected Todo queries and mutations.

## 7. GraphQL Queries

### Get All Todos

Returns all Todo items from the database.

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

Returns a specific Todo item using its ID.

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

Replace `YOUR_TODO_ID` with an existing Todo item ID.

## 8. GraphQL Mutations

### Add Todo

Creates a new Todo item in the database.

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

Updates an existing Todo item using its ID.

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

The mutation returns `true` when the Todo item is successfully deleted and `false` if the item is not found.

## 9. Todo State

The Todo state is defined using a GraphQL enum called `TodoState`.

The available states are:

- `todo` – Task has not been started.
- `doing` – Task is currently in progress.
- `done` – Task has been completed.

## 10. Date and Time Format

The API returns date and time fields in ISO 8601 format.

For example:

```text
2026-12-11T05:54:13.000Z
```

The following fields use this format:

- `dueDate`
- `createdAt`
- `updatedAt`

## 11. Database

The API uses the existing `todoitems` table in the provided MariaDB `RestApi` database.

The table contains the following columns:

| Column | Description |
|---|---|
| `id` | Unique Todo ID (UUID) |
| `title` | Required Todo title |
| `description` | Optional Todo description |
| `state` | Todo status (`todo`, `doing`, or `done`) |
| `dueDate` | Optional due date |
| `createdAt` | Date and time when the Todo was created |
| `updatedAt` | Date and time when the Todo was last updated |

The API uses parameterized SQL queries to interact with the database.

## 12. Project Requirements

This project fulfils the following technical requirements:

- Uses Apollo Server 5 without WebSockets or Subscriptions.
- Connects to the provided MariaDB `RestApi` database.
- Uses the existing `todoitems` table.
- Implements GraphQL queries and mutations for Todo management.
- Uses JWT authentication to protect Todo operations.
- Uses environment variables for database configuration and JWT secrets.
- Follows the folder structure and function-definition style used in the lessons.