import { Request, Response } from "express";
import Weight from "../models/weight.model";

// Agregar un registro de peso
export const addWeight = async (req: Request, res: Response) => {
  try {
    const { petId, weight, date } = req.body;

    if (!petId || !weight) {
      return res.status(400).json({ message: "Faltan datos: mascota o peso" });
    }

    const newWeight = new Weight({
      pet: petId,
      weight,
      date: date || new Date(),
    });

    await newWeight.save();
    res.status(201).json(newWeight);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al registrar peso" });
  }
};

// Obtener historial de peso de una mascota
export const getWeightsByPet = async (req: Request, res: Response) => {
  try {
    const { petId } = req.params;

    // Buscamos y ordenamos por fecha ascendente (para que el gráfico se vea bien)
    const weights = await Weight.find({ pet: petId }).sort({ date: 1 });

    res.json(weights);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener historial de peso" });
  }
};
