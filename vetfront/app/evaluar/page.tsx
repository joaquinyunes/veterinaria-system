"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function EvaluarPage() {
  const [messages, setMessages] = useState<any[]>([
    {
      role: "model",
      text: "¡Hola! Soy VetCare AI. 🤖 Selecciona una mascota para tener un diagnóstico más preciso.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Estado para mascotas y selección
  const [pets, setPets] = useState<any[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string>("");

  // 1. Cargar mascotas del usuario al iniciar
  useEffect(() => {
    const fetchPets = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const res = await fetch("http://localhost:4000/api/mascotas", {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            const data = await res.json();
            setPets(data);
          }
        } catch (err) {
          console.error("Error cargando mascotas", err);
        }
      }
    };
    fetchPets();
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setInput("");

    try {
      const token = localStorage.getItem("token");

      // Preparamos el historial para enviarlo (formato de Gemini)
      const apiHistory = messages.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const res = await fetch("http://localhost:4000/api/ia/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: input,
          history: apiHistory,
          petId: selectedPetId, // ✅ ENVIAMOS LA MASCOTA SELECCIONADA
        }),
      });

      const data = await res.json();

      const botMsg = { role: "model", text: data.response };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { role: "model", text: "Error de conexión con la IA." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 flex flex-col h-[85vh]">
      <h1 className="text-2xl font-bold mb-4 text-teal-700 flex items-center gap-2">
        🩺 Consulta Veterinaria IA
      </h1>

      {/* 🟢 SELECTOR DE MASCOTA */}
      <div className="mb-4 bg-white p-4 rounded-xl shadow-sm border flex items-center gap-4">
        <span className="font-bold text-gray-700">Analizar a:</span>
        <div className="w-64">
          <Select onValueChange={setSelectedPetId} value={selectedPetId}>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona una mascota..." />
            </SelectTrigger>
            <SelectContent>
              {pets.map((pet) => (
                <SelectItem key={pet._id} value={pet._id}>
                  {pet.name} ({pet.species})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {!selectedPetId && (
          <span className="text-xs text-orange-500 font-medium">
            ⚠ Selecciona una para usar su historial
          </span>
        )}
      </div>

      {/* 💬 CHAT AREA */}
      <Card className="flex-1 overflow-hidden flex flex-col shadow-md border-teal-100">
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl shadow-sm text-sm ${
                  msg.role === "user"
                    ? "bg-teal-600 text-white rounded-br-none"
                    : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
                }`}
              >
                {/* Renderizamos saltos de línea y negritas básicas */}
                <p className="whitespace-pre-wrap leading-relaxed">
                  {msg.text}
                </p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-200 text-gray-500 p-3 rounded-2xl text-xs animate-pulse">
                Analizando historial clínico... 🧠
              </div>
            </div>
          )}
        </CardContent>

        <div className="p-4 bg-white border-t flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              selectedPetId
                ? `Pregunta sobre la salud de tu mascota...`
                : "Selecciona una mascota primero..."
            }
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            disabled={loading}
          />
          <Button
            onClick={sendMessage}
            disabled={loading}
            className="bg-teal-600 hover:bg-teal-700"
          >
            Enviar
          </Button>
        </div>
      </Card>
    </div>
  );
}
