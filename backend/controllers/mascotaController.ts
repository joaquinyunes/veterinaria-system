import { Response } from "express";
import { AuthenticatedRequest } from "../middlewares/verifyToken";
import mascotaDelUsuarioModel from "../models/mascotaDelUsuario.model";

export const registerMascota = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { nombre, edad, raza, peso, especie } = req.body;

    const newMascota = await mascotaDelUsuarioModel.create({
      duenio: req.user?.id,
      nombre,
      edad,
      raza,
      peso,
      especie,
    });

    res.status(201).json({
      message: "Mascota registrada correctamente",
      mascota: newMascota,
    });
  } catch (error) {
    console.error("Error registrando mascota:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const getMascotasByUser = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const mascotas = await mascotaDelUsuarioModel.find({
      duenio: req.user?.id,
    });

    res.status(200).json({ mascotas });
  } catch (error) {
    console.error("Error obteniendo mascotas del usuario:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const getMascotaById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const mascota = await mascotaDelUsuarioModel.findOne({
      _id: req.params.id,
      duenio: req.user?.id,
    });

    if (!mascota) {
      return res.status(404).json({ message: "Mascota no encontrada" });
    }

    res.status(200).json({ mascota });
  } catch (error) {
    console.error("Error obteniendo mascota:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const updateMascota = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const mascota = await mascotaDelUsuarioModel.findOneAndUpdate(
      { _id: req.params.id, duenio: req.user?.id },
      req.body,
      { new: true }
    );

    if (!mascota) {
      return res
        .status(404)
        .json({ message: "Mascota no encontrada o no autorizada" });
    }

    res.status(200).json({
      message: "Mascota actualizada correctamente",
      mascota,
    });
  } catch (error) {
    console.error("Error actualizando mascota:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const deleteMascota = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const deleted = await mascotaDelUsuarioModel.findOneAndDelete({
      _id: req.params.id,
      duenio: req.user?.id,
    });

    if (!deleted) {
      return res
        .status(404)
        .json({ message: "Mascota no encontrada o no autorizada" });
    }

    res.status(200).json({
      message: "Mascota eliminada correctamente",
    });
  } catch (error) {
    console.error("Error eliminando mascota:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Esta función es para el VETERINARIO (busca en TODAS las mascotas)
export const getAllMascotas = async (
  req: AuthenticatedRequest | any,
  res: Response
) => {
  try {
    const { search } = req.query;
    let query: any = {};

    // Si escribe algo en el buscador, filtramos por nombre, raza o especie
    if (search) {
      query = {
        $or: [
          { nombre: { $regex: search, $options: "i" } },
          { especie: { $regex: search, $options: "i" } },
          { raza: { $regex: search, $options: "i" } },
        ],
      };
    }

    // Buscamos y traemos los datos del dueño también (.populate)
    const mascotas = await mascotaDelUsuarioModel
      .find(query)
      .populate("duenio", "name email"); // Asegúrate que 'duenio' coincida con tu modelo User

    res.status(200).json(mascotas); // Devolvemos array directo
  } catch (error) {
    console.error("Error buscando mascotas:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};
