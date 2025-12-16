import { Router } from "express";
import { z } from "zod";
import { validate } from "../middlewares/validate.middleware";
import * as BookingsController from "../controllers/bookings.controller";

// Esquema Zod para bookings (con chequeo básico de formatos y refine para end > start)
const bookingSchema = z.object({
  userId: z.number().positive("userId inválido"),
  roomId: z.number().positive("roomId inválido"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha debe ser YYYY-MM-DD"),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Hora inicio HH:MM"),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, "Hora fin HH:MM"),
}).refine(data => data.startTime < data.endTime, {
  message: "Hora fin debe ser mayor",
  path: ["endTime"],
});

const router = Router();

router.get("/", BookingsController.getAll);
router.get("/:id", BookingsController.getById);  // Nuevo, simple
router.get("/room/:id", BookingsController.getByRoom);
router.post("/", validate(bookingSchema), BookingsController.create);
router.delete("/:id", BookingsController.remove);

export default router;