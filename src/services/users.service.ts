import { pool } from "../config/db";
import { User } from "../models/user.models";

export const getAllUsers = async (): Promise<User[]> => {
  const [rows] = await pool.query("SELECT * FROM users");
  return rows as User[];
};

export const getUserById = async (id: number): Promise<User | undefined> => {
  const [rows]: any = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};

// Crear user, chequeo si email existe
export const createUser = async (name: string, email: string) => {
  const [exists]: any = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  if (exists.length > 0) {
    throw new Error("Email ya existe");
  }
  await pool.query("INSERT INTO users (name, email) VALUES (?, ?)", [name, email]);
};

export const updateUser = async (id: number, name: string, email: string) => {
  await pool.query("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, id]);
};

export const deleteUser = async (id: number) => {
  await pool.query("DELETE FROM users WHERE id = ?", [id]);
};