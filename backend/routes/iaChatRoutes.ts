import express, { Response } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { verifyToken, AuthenticatedRequest } from "../middlewares/verifyToken";
import MedicalEntry from "../models/medicalEntry.model"; // Importamos el historial
import Mascota from "../models/mascotaDelUsuario.model"; // Importamos la mascota

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

router.post(
  "/query",
  verifyToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const { message, history, petId } = req.body; // Ahora recibimos petId

      if (!message) {
        res.status(400).json({ message: "El mensaje es obligatorio." });
        return;
      }

      // 1. CONTEXTO MÉDICO (RAG)
      let medicalContext = "No hay historial médico disponible.";
      let petInfo = "Mascota no especificada.";

      if (petId) {
        // Buscamos datos básicos de la mascota
        const pet = await Mascota.findById(petId);
        if (pet) {
          // ✅ CORREGIDO: Usamos las propiedades en ESPAÑOL (nombre, especie, raza...)
          petInfo = `PACIENTE: ${pet.nombre} (${pet.especie} - ${pet.raza}), Edad: ${pet.edad} años, Peso: ${pet.peso}kg.`;
        }

        // Buscamos las últimas 5 entradas médicas (para no saturar a la IA)
        const entries = await MedicalEntry.find({ petId })
          .sort({ date: -1 })
          .limit(5);

        if (entries.length > 0) {
          medicalContext = entries
            .map(
              (e) =>
                `- [${new Date(e.date).toLocaleDateString()}] ${e.type}: ${
                  e.diagnosis
                }. Tratamiento: ${e.treatment}.`
            )
            .join("\n");
        }
      }

      // 2. INSTRUCCIÓN DEL SISTEMA (PROMPT ENGINEERING)
      const systemInstruction = `
      ACTÚA COMO: VetCare AI, un asistente veterinario de élite.
      
      CONTEXTO DEL PACIENTE ACTUAL:
      ${petInfo}
      
      HISTORIA CLÍNICA RECIENTE (ÚSALO PARA TUS RESPUESTAS):
      ${medicalContext}

      REGLAS:
      1. Usa la historia clínica para dar respuestas personalizadas (ej: "Como tuvo cirugía ayer...").
      2. Si el síntoma parece grave o no tienes info, recomienda IR AL VETERINARIO PRESENCIAL.
      3. Sé empático y profesional. No inventes tratamientos médicos si no están en el historial.
    `;

      // 3. LIMPIEZA DE HISTORIAL (Lo que ya hicimos antes)
      let cleanHistory = history || [];
      if (cleanHistory.length > 0 && cleanHistory[0].role === "model") {
        cleanHistory = cleanHistory.slice(1);
      }

      // 4. CONSULTA A GEMINI
      const chat = model.startChat({ history: cleanHistory });

      // Le mandamos el contexto + la pregunta del usuario
      const fullPrompt = `${systemInstruction}\n\nPREGUNTA DEL USUARIO: ${message}`;

      const result = await chat.sendMessage(fullPrompt);
      const responseText = result.response.text();

      res.json({ response: responseText });
    } catch (error: any) {
      console.error("🔥 ERROR IA:", error);
      res.status(500).json({ message: "Error al procesar la IA." });
    }
  }
);

export default router;
