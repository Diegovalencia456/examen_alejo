import { Router } from "express";
import { z } from "zod";
import { validate } from "../middlewares/validate.middleware";
import * as UsersController from "../controllers/users.controller";

// Esquema Zod para users (simple, solo para POST/PUT)
const userSchema = z.object({
  name: z.string().min(2, "Nombre muy corto"),
  email: z.string().email("Email inválido"),
});

const router = Router();

router.get("/", UsersController.getAll);
router.get("/:id", UsersController.getById);
router.post("/", validate(userSchema), UsersController.create);
router.put("/:id", validate(userSchema), UsersController.update);
router.delete("/:id", UsersController.remove);

export default router;