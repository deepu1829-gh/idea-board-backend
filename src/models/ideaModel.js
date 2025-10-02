// src/models/ideaModel.js
import pool from '../db.js';

export async function ensureTable() {
  await pool.query(`CREATE TABLE IF NOT EXISTS ideas (
    id SERIAL PRIMARY KEY,
    text VARCHAR(280) NOT NULL,
    upvotes INTEGER DEFAULT 0
  );`);
}

export async function getAllIdeas() {
  const result = await pool.query('SELECT * FROM ideas ORDER BY id DESC');
  return result.rows;
}

export async function createIdea(text) {
  const result = await pool.query('INSERT INTO ideas (text) VALUES ($1) RETURNING *', [text]);
  return result.rows[0];
}

export async function upvoteIdea(id) {
  const result = await pool.query('UPDATE ideas SET upvotes = upvotes + 1 WHERE id = $1 RETURNING *', [id]);
  return result.rowCount === 0 ? null : result.rows[0];
}
