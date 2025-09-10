const { pool } = require('../db');

class Task {
  static async findAll(filters = {}, { page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;
    const where = [];
    const values = [];

    Object.entries(filters).forEach(([key, val], idx) => {
      where.push(`${key} = $${idx + 1}`);
      values.push(val);
    });

    const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const query = `
      SELECT * FROM tasks
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT $${values.length + 1} OFFSET $${values.length + 2}
    `;
    values.push(limit, offset);

    const res = await pool.query(query, values);
    return res.rows;
  }

  static async findById(id) {
    const res = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    return res.rows[0];
  }

  static async create({ title, description, priority, due_date }) {
    const query = `
      INSERT INTO tasks (title, description, priority, due_date)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const res = await pool.query(query, [title, description, priority, due_date]);
    return res.rows[0];
  }

  static async update(id, { title, description, completed, priority, due_date }) {
    const fields = [];
    const values = [];
    let idx = 1;

    if (title !== undefined) {
      fields.push(`title = $${idx++}`);
      values.push(title);
    }
    if (description !== undefined) {
      fields.push(`description = $${idx++}`);
      values.push(description);
    }
    if (completed !== undefined) {
      fields.push(`completed = $${idx++}`);
      values.push(completed);
    }
    if (priority !== undefined) {
      fields.push(`priority = $${idx++}`);
      values.push(priority);
    }
    if (due_date !== undefined) {
      fields.push(`due_date = $${idx++}`);
      values.push(due_date);
    }

    if (fields.length === 0) return null;

    fields.push(`updated_at = NOW()`);
    const query = `
      UPDATE tasks
      SET ${fields.join(', ')}
      WHERE id = $${idx}
      RETURNING *
    `;
    values.push(id);

    const res = await pool.query(query, values);
    return res.rows[0];
  }

  static async remove(id) {
    const res = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
    return res.rowCount > 0;
  }
}

module.exports = Task;