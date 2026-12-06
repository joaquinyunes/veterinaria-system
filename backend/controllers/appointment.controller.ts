import { Request, Response } from "express";
import Appointment from "../models/appointment.model";
import { z } from "zod";

// 1. Esquema de validación (Se mantiene igual, esto valida lo que viene del Front)
const AppointmentSchema = z.object({
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "La fecha debe ser válida",
  }),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: "La hora debe tener formato HH:MM",
  }),
  reason: z.string().min(5, "El motivo debe tener al menos 5 caracteres"),
  petId: z.string().min(1, "Debes seleccionar una mascota"),
  veterinarianId: z.string().optional(),
});

export const createAppointment = async (
  req: Request | any,
  res: Response
): Promise<void> => {
  try {
    const validation = AppointmentSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        message: "Datos inválidos",
        errors: validation.error.format(),
      });
      return;
    }

    const { date, time, reason, petId, veterinarianId } = validation.data;
    const userId = req.user.id;

    // Verificamos duplicados
    const existing = await Appointment.findOne({ date, time, veterinarianId });
    if (existing) {
      res.status(409).json({ message: "Ya existe un turno en ese horario." });
      return;
    }

    // ✅ AQUÍ ESTABA EL ERROR: Mapeamos los nombres correctamente
    const newAppointment = new Appointment({
      date,
      time,
      reason,
      client: userId, // En la DB se llama 'client', no 'clientId'
      Mascota: petId, // En la DB se llama 'Mascota', no 'petId'
      veterinarianId, // Ahora sí existe en el modelo
      status: "pending",
    });

    await newAppointment.save();
    res.status(201).json(newAppointment);
  } catch (error) {
    console.error("Error creando turno:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Obtener turnos del cliente
export const getAppointments = async (req: Request | any, res: Response) => {
  try {
    const appointments = await Appointment.find({
      client: req.user.id, // Buscamos por 'client'
    })
      .populate("Mascota", "nombre especie raza") // ✅ Populate correcto (campo 'Mascota')
      .populate("veterinarianId", "name"); // ✅ Populate del médico

    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener turnos" });
  }
};

// ⚠️ AGREGAR ESTO TAMBIÉN: Obtener TODOS los turnos (Para el Admin/Calendario)
export const getAllAppointments = async (req: Request | any, res: Response) => {
  try {
    // El admin necesita ver TODO
    const appointments = await Appointment.find()
      .populate("Mascota", "nombre especie")
      .populate("client", "name email")
      .populate("veterinarianId", "name");

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener agenda completa" });
  }
};
