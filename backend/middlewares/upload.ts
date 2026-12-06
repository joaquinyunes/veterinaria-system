import multer, { FileFilterCallback } from "multer";
import path from "path";
import { Request } from "express";

// Configuración de almacenamiento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Asegúrate de crear la carpeta 'uploads' en la raíz de tu proyecto manualmente si no existe
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

// Filtro de archivos
const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback
) => {
  if (
    file.mimetype.startsWith("image/") ||
    file.mimetype === "application/pdf"
  ) {
    cb(null, true);
  } else {
    cb(null, false); // Rechazamos el archivo pero no rompemos la app
  }
};

export const upload = multer({ storage: storage, fileFilter: fileFilter });
