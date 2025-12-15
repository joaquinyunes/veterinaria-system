import express, { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path"; // <--- Importa esto
// Configuración
dotenv.config();
import { connectDB } from "./config/db";

// --- IMPORTS (Asegúrate de que los archivos estén en estas rutas dentro de src) ---
import clientRoutes from "./routes/client.routes";
import mascotaRoutes from "./routes/mascotas.routes";
import appointmentRoutes from "./routes/appointment.routes";
import notificationRoutes from "./routes/notification.routes";

import { verifyToken } from "./middlewares/verifyToken";
import weightRoutes from "./routes/weight.routes";
import medicationRoutes from "./routes/medication.routes";
import diagnosisRoutes from "./routes/diagnosis.routes";
import adminRoutes from "./routes/admin.routes";

import iaChatRoutes from "./routes/iaChatRoutes";
const PORT = 4000;
const hostname = "localhost";

const app = express();

// Middlewares
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000", // Permite al Frontend conectarse
    credentials: true,
  })
);

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
// --- RUTAS ---

// Auth y Clientes
app.use("/client", clientRoutes);

// Tus Módulos
app.use("/client/appointments", appointmentRoutes);
app.use("/client/notifications", notificationRoutes);

// Mascotas
app.use("/mascotas", verifyToken, mascotaRoutes);
app.use("/client/medications", medicationRoutes);
app.use("/client/weights", weightRoutes);
app.use("/client/notifications", notificationRoutes);
app.use("/mascotas", mascotaRoutes);

app.use("/api/diagnosis", diagnosisRoutes);

// Rutas de Admin
app.use("/client/appointments", appointmentRoutes);
app.use("/client/notifications", notificationRoutes);
app.use("/admin", adminRoutes);
app.use("/api/ia", iaChatRoutes);

// Test

app.get("/", (req: Request, res: Response) => {
  res.send("¡Backend VetCare Funcionando! 🚀");
});

// Iniciar
app.listen(PORT, hostname, () => {
  connectDB();
  console.log(`✅ Server running at http://${hostname}:${PORT}/`);
});

app.use("/client/notifications", notificationRoutes);
app.use(
  cors({
    origin: ["http://localhost:3000", "http://192.168.1.15:3000"],
    credentials: true,
  })
);
