import express from "express";
import usersRoutes from "./routes/users.routes";
import roomsRoutes from "./routes/rooms.routes";
import bookingsRoutes from "./routes/bookings.routes";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

// Middleware simple para logs (muestra método y URL de cada request)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.use(express.json());

// Rutas
app.use("/users", usersRoutes);
app.use("/rooms", roomsRoutes);
app.use("/bookings", bookingsRoutes);

// Manejo de errores al final
app.use(errorHandler);

export default app;