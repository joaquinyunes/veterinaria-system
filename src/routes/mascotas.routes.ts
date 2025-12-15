import { Router } from "express";
import {
  registerMascota,
  getMascotasByUser,
  getMascotaById,
  updateMascota,
  deleteMascota,
} from "../controllers/mascotaController";
import { verifyToken } from "../middlewares/verifyToken";

const router = Router();

router.post("/", verifyToken, registerMascota);
router.get("/", verifyToken, getMascotasByUser);
router.get("/:id", verifyToken, getMascotaById);
router.put("/:id", verifyToken, updateMascota);
router.delete("/:id", verifyToken, deleteMascota);

export default router;
