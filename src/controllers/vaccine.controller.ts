import vaccineModel from "../models/vaccine.model";
import { Request, Response } from "express";

export const createVaccine = async (req: Request, res: Response) => {
  try {
    const { name, manufacturer, dosesRequired, description, pet, date } =
      req.body;

    if (!name || !pet || !date) {
      return res.status(400).json({ message: "faltan datos obligatorios" });
    }
    const newVaccine = new vaccineModel({
      name,
      manufacturer,
      dosesRequired,
      description,
      pet,
      date,
    });

    const savedVaccine = await newVaccine.save();
    res.status(201).json(savedVaccine);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al registrar las vacunas" });
  }
};
