import { pool } from "../config/db";
import { Booking } from "../models/booking.model";
import { getUserById } from "./users.service";
import { getRoomById } from "./rooms.service";

export const getAllBookings = async (): Promise<Booking[]> => {
  const [rows] = await pool.query("SELECT * FROM bookings");
  return rows as Booking[];
};

export const getBookingById = async (id: number): Promise<Booking | undefined> => {
  const [rows]: any = await pool.query("SELECT * FROM bookings WHERE id = ?", [id]);
  return rows[0];
};

export const getBookingsByRoom = async (roomId: number): Promise<Booking[]> => {
  const [rows] = await pool.query("SELECT * FROM bookings WHERE room_id = ?", [roomId]);
  return rows as Booking[];
};

// Crear booking con reglas simples
export const createBooking = async (
  userId: number,
  roomId: number,
  date: string,
  startTime: string,
  endTime: string
) => {
  // Regla 3: Chequea si user y room existen
  const user = await getUserById(userId);
  if (!user) throw new Error("Usuario no existe");

  const room = await getRoomById(roomId);
  if (!room) throw new Error("Sala no existe");

  // Regla 4: No fechas pasadas
  const bookingDate = new Date(date);
  bookingDate.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

if (bookingDate < today) {
    throw new Error("Fecha pasada no permitida");
}

  // Regla 5: Max 2 por user por día
  const [userCount]: any = await pool.query(
    "SELECT COUNT(*) as count FROM bookings WHERE user_id = ? AND date = ?",
    [userId, date]
  );
  if (userCount[0].count >= 2) {
    throw new Error("Máximo 2 reservas por día");
  }

  // Regla 1: No solapamientos
  const [overlaps]: any = await pool.query(
    "SELECT * FROM bookings WHERE room_id = ? AND date = ? AND " +
    "((start_time < ? AND end_time > ?) OR (start_time < ? AND end_time > ?) OR " +
    "(start_time >= ? AND end_time <= ?))",
    [roomId, date, endTime, startTime, endTime, startTime, startTime, endTime]
  );
  if (overlaps.length > 0) {
    throw new Error("Horario solapado");
  }

  // Inserta si todo ok (regla 2 ya en DB y Zod)
  await pool.query(
    "INSERT INTO bookings (user_id, room_id, date, start_time, end_time) VALUES (?, ?, ?, ?, ?)",
    [userId, roomId, date, startTime, endTime]
  );
};

export const deleteBooking = async (id: number) => {
  await pool.query("DELETE FROM bookings WHERE id = ?", [id]);
};