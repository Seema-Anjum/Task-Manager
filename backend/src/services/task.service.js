const dbPromise = require('../db/connection');

// function to  get all tasks
const getAllTasks = async (filters = {}) => {
  const db = await dbPromise;
  let query = 'SELECT * FROM tasks WHERE 1=1';
  const params = [];

  if (filters.status) {
    query += ' AND status = ?';
    params.push(filters.status);
  }

  if (filters.priority) {
    query += ' AND priority = ?';
    params.push(filters.priority);
  }

  return db.all(query, params);
};

// Create a new task
const createNewTask = async (task) => {
  const db = await dbPromise;
  const { title, description, priority, due_date, status } = task;

  if (!title || !due_date) {
    throw new Error('Title and due_date are required');
  }

  const result = await db.run(
    `INSERT INTO tasks (title, description, priority, due_date, status)
    VALUES (?, ?, ?, ?, ?)`,
    [title, description || "", priority || "Medium", due_date, status || "Open"]
  );
    return {
  success: true,
  message: 'Task created successfully',
  data: { id: result.lastID }
};

}

// Patch task by ID
const patchTaskById = async(taskId, updates) => {
    const db = await dbPromise;
    
    const fields = [];
    const values = [];
    const allowedFields = ['title', 'description', 'priority', 'due_date', 'status'];
    const keys = Object.keys(updates);
    keys.forEach((key) => {
        if (allowedFields.includes(key)) {
            fields.push(`${key} = ?`);
            values.push(updates[key]);
        }
    });

    if (fields.length === 0) {
        throw new Error('No valid fields to update');
    }
    const sql = `UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`;
    await db.run(sql, [...values, taskId]);
    return { Message: 'Task updated successfully' };
}


module.exports = { getAllTasks, createNewTask, patchTaskById };

