
import { pool } from './mariadb.js'
import { v4 as uuidv4 } from 'uuid'

// Retrieve all todos from the database
export const getAllTodos = async () => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT * FROM todoitems'
        )

        return rows
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Retrieve a specific todo by ID
export const getTodoById = async (id) => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [id]
        )

        return rows.length > 0 ? rows[0] : null
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}


export const addTodo = async (newTodo) => {
    let conn

    try {
        conn = await pool.getConnection()

        const newId = uuidv4()

        const newTodoData = {
            id: newId,
            title: newTodo.title,
            description: newTodo.description ?? null,
            state: newTodo.state ?? 'todo',
            dueDate: newTodo.dueDate ?? null
        }

        const result = await conn.query(
            `INSERT INTO todoitems
            (id, title, description, state, dueDate, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
            [
                newTodoData.id,
                newTodoData.title,
                newTodoData.description,
                newTodoData.state,
                newTodoData.dueDate
            ]
        )

        if (result.affectedRows !== 1) {
            throw new Error('Todo insertion failed')
        }

        await conn.commit()

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [newId]
        )

        return rows[0]

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Update an existing todo
export const updateTodo = async (id, updatedTodo) => {
    let conn

    try {
        conn = await pool.getConnection()

        const result = await conn.query(
            `UPDATE todoitems
            SET title = ?,
                description = ?,
                state = ?,
                dueDate = ?,
                updatedAt = CURRENT_TIMESTAMP
            WHERE id = ?`,
            [
                updatedTodo.title,
                updatedTodo.description ?? null,
                updatedTodo.state,
                updatedTodo.dueDate ?? null,
                id
            ]
        )

        if (result.affectedRows === 0) {
            return null
        }

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [id]
        )

        return rows[0] ?? null

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Delete a todo
export const deleteTodo = async (id) => {
    let conn

    try {
        conn = await pool.getConnection()

        const result = await conn.query(
            'DELETE FROM todoitems WHERE id = ?',
            [id]
        )

        return result.affectedRows === 1

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}
