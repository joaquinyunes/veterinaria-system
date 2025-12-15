import { Response, Request } from "express";
import Appointment from "../models/appointment.model";
import Notification from "../models/notification.model"; // Importar Notificaciones
import User from "../models/usuario.model"; // Importar Usuario para buscar al admin
import { AuthenticatedRequest } from "../middlewares/verifyToken";
import { sendEmailNotification } from "../services/email.services";

//  CREAR UN TURNO
export const createAppointment = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const clientId = req.user?.id;
    const { Mascota, date, reason, notes, clientEmail } = req.body;

    const fechaTurno = new Date(date);
    const ahora = new Date();

    if (isNaN(fechaTurno.getTime()) || fechaTurno < ahora) {
      return res.status(400).json({ message: "Fecha inválida o pasada." });
    }

    // Crear el Turno
    const newAppointment = new Appointment({
      client: clientId,
      Mascota,
      date,
      reason,
      notes,
    });
    const savedAppointment = await newAppointment.save();

    // NOTIFICACIÓN PARA EL ADMIN
    // buscamos quién es el admin en la base de datos
    const adminUser = await User.findOne({ role: "admin" });

    if (adminUser) {
      //  le creamos la notificación
      await Notification.create({
        client: adminUser._id, // Se la asignamos al Admin
        title: "📅 Nuevo Turno Solicitado",
        message: `Un cliente ha reservado turno para el ${new Date(
          date
        ).toLocaleDateString()} por "${reason}".`,
        type: "info",
        isRead: false,
      });
    }

    //Email al Cliente
    if (clientEmail) {
      sendEmailNotification(
        clientEmail,
        "Turno Solicitado",
        "Tu solicitud fue recibida."
      );
    }

    res.status(201).json(savedAppointment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al reservar el turno" });
  }
};

// LISTAR MIS TURNOS
export const getMyAppointments = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const clientId = req.user?.id;
    const appointments = await Appointment.find({ client: clientId })
      .populate("Mascota", "nombre especie")
      .sort({ date: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener turnos" });
  }
};

// LISTAR TODOS
export const getAllAppointments = async (req: Request, res: Response) => {
  try {
    const appointments = await Appointment.find({})
      .populate("Mascota", "nombre especie raza")
      .populate("client", "name email")
      .sort({ date: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener la agenda" });
  }
};

// ACTUALIZAR ESTADO
export const updateAppointmentStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "confirmed", "cancelled"

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedAppointment) {
      return res.status(404).json({ message: "Turno no encontrado" });
    }

    let notifTitle = "";
    let notifMessage = "";
    let notifType = "info";

    if (status === "confirmed") {
      notifTitle = " Turno Confirmado";
      notifMessage = `El veterinario confirmó tu turno para el ${new Date(
        updatedAppointment.date
      ).toLocaleDateString()}. ¡Te esperamos!`;
      notifType = "success";
    } else if (status === "cancelled") {
      notifTitle = "❌ Turno Cancelado";
      notifMessage =
        "Tu turno ha sido cancelado. Por favor contáctanos o reserva uno nuevo.";
      notifType = "error";
    }

    // Enviar notificación al cliente
    if (notifTitle) {
      await Notification.create({
        client: updatedAppointment.client,
        title: notifTitle,
        message: notifMessage,
        type: notifType as any,
        isRead: false,
      });
    }

    res.json(updatedAppointment);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar el turno" });
  }
};
