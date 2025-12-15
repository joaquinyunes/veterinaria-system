import { Router } from "express";
import { getAllMascotas } from "../controllers/mascotaController";
import {
  registerMascota,
  getMascotasByUser,
  getMascotaById,
  updateMascota,
  deleteMascota,
} from "../controllers/mascotaController";
import { isVeterinarian, verifyToken } from "../middlewares/verifyToken";

const router = Router();
router.get("/admin/all", verifyToken, isVeterinarian, getAllMascotas);
router.post("/", verifyToken, registerMascota);
router.get("/", verifyToken, getMascotasByUser);
router.get("/:id", verifyToken, getMascotaById);
router.put("/:id", verifyToken, updateMascota);
router.delete("/:id", verifyToken, deleteMascota);

export default router;
