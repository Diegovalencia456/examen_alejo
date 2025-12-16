import { Router } from "express";
import { z } from "zod";
import { validate } from "../middlewares/validate.middleware";
import * as RoomsController from "../controllers/rooms.controller";

// Esquema Zod para rooms
const roomSchema = z.object({
  name: z.string().min(2, "Nombre muy corto"),
  capacity: z.number().positive("Capacidad debe ser positiva"),
});

const router = Router();

router.get("/", RoomsController.getAll);
router.get("/:id", RoomsController.getById);
router.post("/", validate(roomSchema), RoomsController.create);
router.put("/:id", validate(roomSchema), RoomsController.update);
router.delete("/:id", RoomsController.remove);

export default router;