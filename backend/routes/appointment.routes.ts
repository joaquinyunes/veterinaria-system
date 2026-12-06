import { Router } from "express";
import {
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  updateAppointmentStatus,
} from "../controllers/appointment.controller";

import { verifyToken, isAdmin } from "../middlewares/verifyToken";

const router = Router();

router.patch("/:id", verifyToken, isAdmin, updateAppointmentStatus);

// CLIENTE: Ver MIS turnos
router.get("/", verifyToken, getMyAppointments);

// CLIENTE: Crear turno
router.post("/", verifyToken, createAppointment);

// solo el  ADMIN: Ver TODOS los turnos
router.get("/admin/all", verifyToken, isAdmin, getAllAppointments);

export default router;
