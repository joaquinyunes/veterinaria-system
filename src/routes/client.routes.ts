import { Router } from "express";
import {
  registerClient,
  loginClient,
  getClientProfile,
  getAllClients,
} from "../controllers/userController";
import { verifyToken } from "../middlewares/verifyToken";

const router = Router();

// Rutas Públicas
router.post("/register", registerClient);
router.post("/login", loginClient);

// Rutas Protegidas
router.get("/me", verifyToken, getClientProfile);
router.get("/all", verifyToken, getAllClients);

export default router;
