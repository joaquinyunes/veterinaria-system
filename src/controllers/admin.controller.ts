import { Request, Response } from "express";
import Appointment from "../models/appointment.model";
import Medication from "../models/medication.model";
import Mascota from "../models/mascotaDelUsuario.model";
import Diagnosis from "../models/diagnosis.model";

// eSTADiSTICAS
export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const now = new Date();
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const endOfDay = new Date(now.setHours(23, 59, 59, 999));

    // pacientes Hoy
    const pacientesHoy = await Appointment.countDocuments({
      date: { $gte: startOfDay, $lte: endOfDay },
      status: { $ne: "cancelled" },
    });

    // turnos pendientes
    const turnosPendientes = await Appointment.countDocuments({
      status: "pending",
    });

    // tratamientos activos
    const tratamientos = await Medication.countDocuments({
      active: true,
    });

    // alertas
    const alertas = await Appointment.countDocuments({
      date: { $gte: startOfDay, $lte: endOfDay },
      status: "pending",
    });

    res.json({
      pacientesHoy,
      turnosPendientes,
      tratamientos,
      alertas,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error calculando estadísticas" });
  }
};

//  DATOS PARA EL GRÁFICO
export const getWeeklyChart = async (req: Request, res: Response) => {
  try {
    const today = new Date();
    const chartData = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);

      const start = new Date(d.setHours(0, 0, 0, 0));
      const end = new Date(d.setHours(23, 59, 59, 999));

      const count = await Appointment.countDocuments({
        date: { $gte: start, $lte: end },
        status: { $ne: "cancelled" },
      });

      const dayName = start.toLocaleDateString("es-ES", { weekday: "short" });
      const dayNumber = start.getDate();

      chartData.push({
        name: `${
          dayName.charAt(0).toUpperCase() + dayName.slice(1)
        } ${dayNumber}`,
        consultas: count,
      });
    }

    res.json(chartData);
  } catch (error) {
    console.error("Error gráfico:", error);
    res.status(500).json({ message: "Error calculando gráfico" });
  }
};

//  SALA DE ESPERA
export const getWaitingRoom = async (req: Request, res: Response) => {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const turnosHoy = await Appointment.find({
      date: { $gte: startOfDay, $lte: endOfDay },
      status: { $in: ["confirmed", "pending"] },
    })
      .populate("Mascota", "nombre especie")
      .populate("client", "name")
      .sort({ date: 1 })
      .limit(10);

    res.json(turnosHoy);
  } catch (error) {
    console.error("Error sala espera:", error);
    res.status(500).json({ message: "Error cargando sala de espera" });
  }
};

// LISTA DE PACIENTES
export const getPetsByClient = async (req: Request, res: Response) => {
  try {
    const mascotas = await Mascota.find().populate("duenio", "name email");
    res.json(mascotas);
  } catch (error) {
    res.status(500).json({ message: "Error cargando pacientes" });
  }
};

//  ACTIVIDAD RECIENTE
export const getRecentActivity = async (req: Request, res: Response) => {
  try {
    const recent = await Diagnosis.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate({
        path: "pet",
        select: "nombre especie",
        populate: { path: "duenio", select: "name" },
      });

    res.json(recent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error cargando actividad reciente" });
  }
};

// HISTORIAL CLÍNICO GLOBAL
export const getAllClinicalHistory = async (req: Request, res: Response) => {
  try {
    const history = await Diagnosis.find()
      .populate({
        path: "pet",
        select: "nombre especie raza",
        populate: { path: "duenio", select: "name email" },
      })
      .sort({ date: -1 });

    res.json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error cargando historial clínico" });
  }
};
