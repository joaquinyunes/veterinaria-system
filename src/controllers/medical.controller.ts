import { Request, Response } from "express";
import MedicalEntry from "../models/medicalEntry.model";
export const createMedicalEntry = async (
  req: Request | any,
  res: Response
): Promise<void> => {
  try {
    // Multer pone el archivo en req.file
    const file = req.file;
    const { petId, diagnosis, treatment, notes, type } = req.body;

    let attachmentUrl = "";

    if (file) {
      // Si subieron un archivo, construimos la URL local
      // OJO: Cambia localhost:4000 si tu puerto es otro
      attachmentUrl = `http://localhost:4000/uploads/${file.filename}`;
    }

    const newEntry = new MedicalEntry({
      petId,
      veterinarianId: req.user.id,
      diagnosis,
      treatment,
      notes,
      type,
      attachments: file ? [attachmentUrl] : [], // Guardamos la URL local
    });

    await newEntry.save();
    res.status(201).json(newEntry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al guardar historia clínica" });
  }
};

export const getPetHistory = async (req: Request, res: Response) => {
  try {
    const history = await MedicalEntry.find({ petId: req.params.petId })
      .sort({ date: -1 })
      .populate("veterinarianId", "name email");
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener historial" });
  }
};
