import { Router } from "express";
import {
  getMyNotifications,
  markAsRead,
  sendNotificationToClient,
} from "../controllers/notification.controller";

import { verifyToken } from "../middlewares/verifyToken";

const router = Router();

//  OBTENER MIS NOTIFICACIONES
router.get("/", verifyToken, getMyNotifications);

// MARCAR COMO LEÍDA
router.patch("/:id/read", verifyToken, markAsRead);

//ENVIAR MANUALMENTE
router.post("/", verifyToken, sendNotificationToClient);

export default router;
