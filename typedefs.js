
export const typeDefs = `
    """
    Represents the state of a todo item.
    """
    enum TodoState {
        todo
        doing
        done
    }

    """
    Represents a todo item stored in the database.
    """
    type LoginResponse {
        username: String!
        access_token: String!
        token_type: String!
        expires_in: String!
    }
    type Todo {
        id: ID!
        title: String!
        description: String
        state: TodoState!
        dueDate: String
        createdAt: String!
        updatedAt: String!
    }

    """
    Input fields required to create or update a todo.
    """
    input TodoInput {
        title: String!
        description: String
        state: TodoState
        dueDate: String
    }

    """
    Root query type defining read operations.
    """
    type Query {
        """
        Retrieve all todo items.
        """
        getAllTodos: [Todo!]!

        """
        Retrieve a specific todo item by ID.
        """
        getTodoById(id: ID!): Todo
    }

    """
    Root mutation type defining operations that modify data.
    """
    type Mutation {
        """
        Add a new todo item.
        """
        addTodo(input: TodoInput!): Todo!

        """
        Update an existing todo item.
        """
        updateTodo(id: ID!, input: TodoInput!): Todo

        """
        Delete a todo item by ID.
        """
        deleteTodo(id: ID!): Boolean!
        
        login(username: String!, password: String!): LoginResponse!
    }
`
