import { Request, Response } from "express";
import Diagnosis from "../models/diagnosis.model";
import Medication from "../models/medication.model";
import Notification from "../models/notification.model";
import Mascota from "../models/mascotaDelUsuario.model";
import Appointment from "../models/appointment.model";
import { AuthenticatedRequest } from "../middlewares/verifyToken";

export const createDiagnosis = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const {
      petId,
      weight,
      symptoms,
      diagnosis,
      treatmentNotes,
      medications,
      appointmentId,
    } = req.body;

    const vetName = req.user?.name || "Veterinario";

    //  Guardar Diagnóstico
    const newDiagnosis = new Diagnosis({
      pet: petId,
      appointment: appointmentId || null,
      vetName,
      weight,
      symptoms,
      diagnosis,
      treatmentNotes,
      date: new Date(),
    });
    await newDiagnosis.save();

    // Actualizar Peso
    if (weight) {
      await Mascota.findByIdAndUpdate(petId, { peso: weight });
    }

    // Cerrar Turno
    if (appointmentId) {
      await Appointment.findByIdAndUpdate(appointmentId, {
        status: "completed",
      });
    }

    //  Guardar Medicamentos
    if (medications && Array.isArray(medications) && medications.length > 0) {
      const medsToSave = medications.map((med: any) => ({
        pet: petId,
        name: med.name,
        dosage: med.dosage,
        frequency: Number(med.frequency),
        nextDose: new Date(),
        active: true,
      }));
      await Medication.insertMany(medsToSave);
    }

    // notificacion AL CLIENTE
    const mascota = await Mascota.findById(petId);
    if (mascota) {
      try {
        await Notification.create({
          client: mascota.duenio,
          title: "🩺 Resultados de la Consulta",
          message: `Atención finalizada para ${mascota.nombre}. Diagnóstico: "${diagnosis}". Revisa el tratamiento en la app.`,
          type: "info",
          isRead: false,
        });
      } catch (e) {
        console.log("Error al notificar");
      }
    }

    res.status(201).json({
      message: "Diagnóstico guardado y notificación enviada.",
      diagnosis: newDiagnosis,
    });
  } catch (error) {
    console.error("Error en createDiagnosis:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const getPetHistory = async (req: Request, res: Response) => {
  try {
    const { petId } = req.params;
    const history = await Diagnosis.find({ pet: petId }).sort({ date: -1 });
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener historial" });
  }
};
