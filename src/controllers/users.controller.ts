import { Request, Response } from "express";
import * as UsersService from "../services/users.service";

export const getAll = async (_req: Request, res: Response) => {
  const users = await UsersService.getAllUsers();
  res.json(users);
};

export const getById = async (req: Request, res: Response) => {
  const user = await UsersService.getUserById(Number(req.params.id));
  if (!user) return res.status(404).json({ message: "No encontrado" });
  res.json(user);
};

export const create = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  try {
    await UsersService.createUser(name, email);
    res.status(201).json({ message: "Creado" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const update = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  await UsersService.updateUser(Number(req.params.id), name, email);
  res.json({ message: "Actualizado" });
};

export const remove = async (req: Request, res: Response) => {
  await UsersService.deleteUser(Number(req.params.id));
  res.json({ message: "Eliminado" });
};