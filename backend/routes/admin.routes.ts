import { Router } from "express";
import {
  getDashboardStats,
  getPetsByClient,
  getWeeklyChart,
  getWaitingRoom,
  getAllClinicalHistory,
} from "../controllers/admin.controller";
import { verifyToken, isAdmin } from "../middlewares/verifyToken";

const router = Router();

router.get("/stats", verifyToken, isAdmin, getDashboardStats);
router.get("/patients-grouped", verifyToken, isAdmin, getPetsByClient);
router.get("/chart-data", verifyToken, isAdmin, getWeeklyChart);
router.get("/waiting-room", verifyToken, isAdmin, getWaitingRoom);
router.get("/clinical-history", verifyToken, isAdmin, getAllClinicalHistory);

export default router;
