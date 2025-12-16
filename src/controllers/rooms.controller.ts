import { Request, Response } from "express";
import * as RoomsService from "../services/rooms.service";

export const getAll = async (_req: Request, res: Response) => {
  const rooms = await RoomsService.getAllRooms();
  res.json(rooms);
};

export const getById = async (req: Request, res: Response) => {
  const room = await RoomsService.getRoomById(Number(req.params.id));
  if (!room) return res.status(404).json({ message: "No encontrado" });
  res.json(room);
};

export const create = async (req: Request, res: Response) => {
  const { name, capacity } = req.body;
  try {
    await RoomsService.createRoom(name, capacity);
    res.status(201).json({ message: "Creada" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const update = async (req: Request, res: Response) => {
  const { name, capacity } = req.body;
  await RoomsService.updateRoom(Number(req.params.id), name, capacity);
  res.json({ message: "Actualizada" });
};

export const remove = async (req: Request, res: Response) => {
  await RoomsService.deleteRoom(Number(req.params.id));
  res.json({ message: "Eliminada" });
};