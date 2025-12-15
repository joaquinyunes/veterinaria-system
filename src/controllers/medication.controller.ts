import { Request, Response } from "express";
import Medication from "../models/medication.model";

//OBTENER MEDICAMENTOS
export const getMedications = async (req: Request, res: Response) => {
  try {
    const { petId } = req.params;

    const meds = await Medication.find({ pet: petId, active: true }).sort({
      nextDose: 1,
    });

    res.json(meds);
  } catch (error) {
    console.error("Error al obtener medicaciones:", error);
    res.status(500).json({ message: "Error al obtener medicaciones" });
  }
};

// AGREGAR medicación
export const addMedication = async (req: Request, res: Response) => {
  try {
    const { petId, name, dosage, frequency, start } = req.body;
    const nextDose = new Date(start || Date.now());

    const newMed = new Medication({
      pet: petId,
      name,
      dosage,
      frequency,
      nextDose,
    });

    await newMed.save();
    res.status(201).json(newMed);
  } catch (error) {
    res.status(500).json({ message: "Error al guardar medicación" });
  }
};

// 3. MARCAR COMO TOMADA
export const markAsTaken = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const med = await Medication.findById(id);

    if (!med) return res.status(404).json({ message: "No encontrada" });

    const now = new Date();
    med.nextDose = new Date(now.getTime() + med.frequency * 60 * 60 * 1000);

    await med.save();
    res.json(med);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar dosis" });
  }
};
