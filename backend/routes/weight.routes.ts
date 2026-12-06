import { Router } from "express";
import { addWeight, getWeightsByPet } from "../controllers/weight.controller";
import { verifyToken } from "../middlewares/verifyToken";

const router = Router();

//  Historial de peso de una mascota
router.get("/:petId", verifyToken, getWeightsByPet);

//  Agregar nuevo peso
router.post("/", verifyToken, addWeight);

export default router;
