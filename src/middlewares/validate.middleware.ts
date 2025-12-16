import { ZodSchema } from "zod";
import { Request, Response, NextFunction } from "express";

export const validate = (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse(req.body);  // Esto valida el body con Zod
    next();
  } catch (error: any) {
    res.status(400).json({ message: "Error de validación", errors: error.errors });
  }
};