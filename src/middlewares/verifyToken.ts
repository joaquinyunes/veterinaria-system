import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

const JWT_SECRET = "nznznz123";
export interface AuthenticatedRequest extends Request {
  user?: any;
}

export const verifyToken = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Token not provided" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET!);
    req.user = decoded as any;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ... (código existente de verifyToken) ...

// Nuevo Middleware: Solo deja pasar si es 'admin'
export const isAdmin = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  // Verificamos si el usuario del token tiene el rol 'admin'
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      message: "⛔ Acceso denegado: Se requiere rol de Veterinario/Admin",
    });
  }
  // Si es admin, pase usted
  next();
};
