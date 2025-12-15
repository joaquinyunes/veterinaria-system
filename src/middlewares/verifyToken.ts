import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Definimos la interfaz para que TS sepa qué trae el token
export interface AuthenticatedRequest extends Request {
  user?: any;
}

export const verifyToken = (
  req: AuthenticatedRequest | any,
  res: Response,
  next: NextFunction
) => {
  const token = req.header("Authorization")?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Acceso denegado. No hay token." });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET || "secretKey");
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ message: "Token inválido." });
  }
};

// 👇 ESTA ES LA FUNCIÓN QUE TE FALTABA
export const isVeterinarian = (
  req: AuthenticatedRequest | any,
  res: Response,
  next: NextFunction
) => {
  // Verificamos si existe el usuario y si su rol es admin o veterinario
  if (
    req.user &&
    (req.user.role === "veterinarian" || req.user.role === "admin")
  ) {
    next(); // Tiene permiso, puede pasar
  } else {
    return res
      .status(403)
      .json({ message: "Acceso denegado. Se requiere ser Veterinario." });
  }
};
