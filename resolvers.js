import {
    getAllTodos,
    getTodoById,
    addTodo,
    updateTodo,
    deleteTodo
} from './databases/todosdb.js'

import { login } from './services/authServices.js'

export const resolvers = {
    Todo: {
        dueDate: (todo) => {
            if (!todo.dueDate) return null
            return new Date(Number(todo.dueDate)).toISOString()
        },

        createdAt: (todo) =>
            new Date(Number(todo.createdAt)).toISOString(),

        updatedAt: (todo) =>
            new Date(Number(todo.updatedAt)).toISOString()
    },
    Query: {
        getAllTodos: (parent, args, context) => {
            if (!context.user) {
                throw new Error('Not authenticated')
            }

            return getAllTodos()
        },

        getTodoById: (parent, args, context) => {
            if (!context.user) {
                throw new Error('Not authenticated')
            }

            return getTodoById(args.id)
        }
    },

    Mutation: {
        login: (_, { username, password }) =>
            login(username, password),

        addTodo: (parent, args, context) => {
            if (!context.user) {
                throw new Error('Not authenticated')
            }

            return addTodo(args.input)
        },

        updateTodo: (parent, args, context) => {
            if (!context.user) {
                throw new Error('Not authenticated')
            }

            return updateTodo(args.id, args.input)
        },

        deleteTodo: (parent, args, context) => {
            if (!context.user) {
                throw new Error('Not authenticated')
            }

            return deleteTodo(args.id)
        }
    }
}