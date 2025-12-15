import { Request, Response } from "express";
import notificationModel from "../models/notification.model";
import { AuthenticatedRequest } from "../middlewares/verifyToken";
import User from "../models/usuario.model";
import { sendEmailNotification } from "../services/email.services";

//  OBTENER MIS NOTIFICACIONES
export const getMyNotifications = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(400).json({ message: "Usuario no identificado" });
    }

    const notifications = await notificationModel
      .find({ client: userId })
      .sort({ createdAt: -1 });

    res.json(notifications);
  } catch (error) {
    console.error("Error obteniendo notificaciones:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// MARCAR COMO LEÍDA
export const markAsRead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const notificationUpdated = await notificationModel.findByIdAndUpdate(
      id,
      { isRead: true },
      { new: true }
    );

    res.json(notificationUpdated);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar la notificación" });
  }
};

// ENVIAR NOTIFICACIÓN MANUAL
export const sendNotificationToClient = async (req: Request, res: Response) => {
  try {
    const { clientId, title, message } = req.body;

    if (!clientId || !title || !message) {
      return res.status(400).json({ message: "Faltan datos" });
    }

    const newNotification = new notificationModel({
      client: clientId,
      title,
      message,
      type: "info",
      isRead: false,
    });
    await newNotification.save();

    try {
      const client = await User.findById(clientId);
      if (client && client.email) {
        sendEmailNotification(client.email, title, message).catch(() => {});
      }
    } catch (e) {}

    res.status(201).json(newNotification);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al enviar notificación" });
  }
};
