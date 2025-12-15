"use client";
import React, { useState, useRef, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";

// Interfaces para TypeScript
interface Message {
  role: "user" | "model";
  text: string;
}

interface HistoryPayloadItem {
  role: "user" | "model";
  parts: [{ text: string }];
}

// 👇 IMPORTANTE: Esta función DEBE tener "export default"
export default function EvaluarPage() {
  const router = useRouter();

  // Estado inicial con saludo
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "¡Hola! Soy VetCare AI 🐾. ¿En qué puedo ayudarte con tu mascota hoy?",
    },
  ]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Referencia para el auto-scroll
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll automático al final
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Enviar mensaje
  const sendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Debes iniciar sesión para usar el chat AI.");
      router.push("/login");
      return;
    }

    // 1. Mostrar mensaje del usuario
    const newMessage: Message = { role: "user", text: inputMessage.trim() };
    const newMessages = [...messages, newMessage];

    setMessages(newMessages);
    setInputMessage("");
    setIsLoading(true);

    try {
      // 2. Preparar historial para el Backend
      const historyPayload: HistoryPayloadItem[] = newMessages.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }],
      }));

      // 3. Petición al Backend
      const res = await fetch("http://localhost:4000/api/ia/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: newMessage.text,
          history: historyPayload.slice(0, -1), // Enviamos historial previo
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const aiResponse: Message = { role: "model", text: data.response };
        setMessages((prev) => [...prev, aiResponse]);
      } else {
        const errorData = await res.json();
        throw new Error(errorData.message || "Error del servidor");
      }
    } catch (error) {
      console.error("Error al enviar mensaje:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "⚠️ Lo siento, tuve un problema de conexión. Intenta de nuevo.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 flex justify-center items-center font-sans">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col h-[85vh] border border-gray-200">
        {/* HEADER DEL CHAT */}
        <div className="bg-teal-600 p-4 flex items-center gap-4 text-white shadow-md z-10">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-2xl shadow">
            🤖
          </div>
          <div>
            <h1 className="font-bold text-lg">Asistente VetCare AI</h1>
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  isLoading ? "bg-yellow-400 animate-pulse" : "bg-green-400"
                }`}
              ></span>
              <p className="text-xs text-teal-100">
                {isLoading ? "Escribiendo..." : "En línea"}
              </p>
            </div>
          </div>
        </div>

        {/* ÁREA DE MENSAJES */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-teal-600 text-white rounded-br-none"
                    : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-4 rounded-2xl rounded-bl-none border border-gray-200 shadow-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* INPUT AREA */}
        <div className="p-4 bg-white border-t border-gray-200">
          <form onSubmit={sendMessage} className="flex gap-3">
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition shadow-inner"
              placeholder="Pregunta sobre síntomas, razas, cuidados..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className={`px-6 py-3 rounded-xl font-bold text-white transition shadow-lg flex items-center gap-2 ${
                isLoading || !inputMessage.trim()
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-teal-600 hover:bg-teal-700 hover:scale-105 active:scale-95"
              }`}
            >
              <span>Enviar</span>
              <span>🚀</span>
            </button>
          </form>
          <p className="text-center text-xs text-gray-400 mt-2">
            La IA puede cometer errores. Ante una emergencia, acude a un
            veterinario real.
          </p>
        </div>
      </div>
    </div>
  );
}
