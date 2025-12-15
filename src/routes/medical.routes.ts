import { Router } from "express";
import { verifyToken, isVeterinarian } from "../middlewares/verifyToken";
import {
  createMedicalEntry,
  getPetHistory,
} from "../controllers/medical.controller";
import { upload } from "../middlewares/upload"; // <--- IMPORTAR

const router = Router();

// Agregamos el middleware 'upload.single("file")'
// Esto significa que esperamos un campo llamado "file" con el archivo
router.post(
  "/",
  verifyToken,
  isVeterinarian,
  upload.single("file"),
  createMedicalEntry
);

router.get("/:petId", verifyToken, getPetHistory);

export default router;
