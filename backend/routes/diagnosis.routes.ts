import { Router } from "express";
import {
  createDiagnosis,
  getPetHistory,
} from "../controllers/diagnosis.controller";
import { verifyToken, isAdmin } from "../middlewares/verifyToken";

const router = Router();

// Crear diagnóstico
router.post("/", verifyToken, isAdmin, createDiagnosis);

// Ver historial
router.get("/history/:petId", verifyToken, getPetHistory);

export default router;
