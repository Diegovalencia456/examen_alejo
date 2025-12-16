import { pool } from "../config/db";
import { Room } from "../models/room.model";

export const getAllRooms = async (): Promise<Room[]> => {
  const [rows] = await pool.query("SELECT * FROM rooms");
  return rows as Room[];
};

export const getRoomById = async (id: number): Promise<Room | undefined> => {
  const [rows]: any = await pool.query("SELECT * FROM rooms WHERE id = ?", [id]);
  return rows[0];
};

// Crear room, chequeo si name existe
export const createRoom = async (name: string, capacity: number) => {
  const [exists]: any = await pool.query("SELECT * FROM rooms WHERE name = ?", [name]);
  if (exists.length > 0) {
    throw new Error("Sala ya existe");
  }
  await pool.query("INSERT INTO rooms (name, capacity) VALUES (?, ?)", [name, capacity]);
};

export const updateRoom = async (id: number, name: string, capacity: number) => {
  await pool.query("UPDATE rooms SET name = ?, capacity = ? WHERE id = ?", [name, capacity, id]);
};

export const deleteRoom = async (id: number) => {
  await pool.query("DELETE FROM rooms WHERE id = ?", [id]);
};