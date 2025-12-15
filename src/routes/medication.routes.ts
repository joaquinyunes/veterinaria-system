import { Router } from "express";
import {
  addMedication,
  getMedications,
  markAsTaken,
} from "../controllers/medication.controller";
import { verifyToken } from "../middlewares/verifyToken";

const router = Router();

// Ver lista
router.get("/:petId", verifyToken, getMedications);

// Crear nueva
router.post("/", verifyToken, addMedication);

router.patch("/:id/take", verifyToken, markAsTaken);

export default router;
