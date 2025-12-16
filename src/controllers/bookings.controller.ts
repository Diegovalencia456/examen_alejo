import { Request, Response } from "express";
import * as BookingsService from "../services/bookings.service";

export const getAll = async (_req: Request, res: Response) => {
  const bookings = await BookingsService.getAllBookings();
  res.json(bookings);
};

export const getById = async (req: Request, res: Response) => {
  const booking = await BookingsService.getBookingById(Number(req.params.id));
  if (!booking) return res.status(404).json({ message: "No encontrada" });
  res.json(booking);
};

export const getByRoom = async (req: Request, res: Response) => {
  const bookings = await BookingsService.getBookingsByRoom(Number(req.params.id));
  res.json(bookings);
};

export const create = async (req: Request, res: Response) => {
  const { userId, roomId, date, startTime, endTime } = req.body;
  try {
    await BookingsService.createBooking(userId, roomId, date, startTime, endTime);
    res.status(201).json({ message: "Creada" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const remove = async (req: Request, res: Response) => {
  await BookingsService.deleteBooking(Number(req.params.id));
  res.json({ message: "Eliminada" });
};