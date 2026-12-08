import db from "#db/client";
import bcrypt from "bcrypt";

export async function createUser(username, password) {
  const hash = await bcrypt.hash(password, 10);
  const { rows } = await db.query(
    "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *",
    [username, hash]
  );
  return rows[0];
}

export async function getUserByUsername(username) {
  const { rows } = await db.query("SELECT * FROM users WHERE username = $1", [username]);
  return rows[0];
}

export async function getUserById(id) {
  const { rows } = await db.query("SELECT id, username FROM users WHERE id = $1", [id]);
  return rows[0];
}
