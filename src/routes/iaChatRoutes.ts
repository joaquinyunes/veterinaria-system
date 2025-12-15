import express, { Response } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { verifyToken, AuthenticatedRequest } from "../middlewares/verifyToken";

const router = express.Router();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// Usamos el modelo que vimos que sí tienes disponible
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

router.post(
  "/query",
  verifyToken,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { message, history } = req.body;

      if (!message) {
        return res.status(400).json({ message: "El mensaje es obligatorio." });
      }

      // 👇 AQUÍ ESTÁ EL ARREGLO MÁGICO 👇
      // Gemini exige que el historial empiece con "user".
      // Si el frontend mandó el saludo inicial ("model"), lo borramos de la lista.
      let cleanHistory = history || [];
      if (cleanHistory.length > 0 && cleanHistory[0].role === "model") {
        console.log(
          "🧹 Eliminando mensaje de bienvenida del historial para evitar error de Gemini."
        );
        cleanHistory = cleanHistory.slice(1);
      }
      // ------------------------------------

      const systemInstruction = `
      ACTÚA COMO: VetCare AI, un asistente veterinario experto.
      OBJETIVO: Responder dudas sobre mascotas con precisión y calidez.
      REGLA: Si detectas síntomas graves (sangre, dolor extremo, asfixia), recomienda IR AL VETERINARIO DE INMEDIATO.
      
      PREGUNTA DEL USUARIO:
    `;

      // Iniciamos el chat con el historial limpio
      const chat = model.startChat({
        history: cleanHistory,
      });

      console.log("⏳ Consultando a Gemini...");

      // Enviamos el mensaje
      const result = await chat.sendMessage(`${systemInstruction} ${message}`);
      const responseText = result.response.text();

      console.log("✅ Respuesta recibida.");
      res.json({ response: responseText });
    } catch (error: any) {
      console.error("🔥 ERROR IA:", error);
      res.status(500).json({
        message: "Error al procesar la IA.",
        details: error.message,
      });
    }
  }
);

export default router;
