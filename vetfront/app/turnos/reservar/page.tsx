"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ReservarPage() {
  const router = useRouter();
  const [mascotas, setMascotas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Estado del formulario
  const [form, setForm] = useState({
    Mascota: "", // ID de la mascota
    reason: "",
    date: "",
    notes: "",
  });

  // 1. Cargar las mascotas del usuario para el selector
  useEffect(() => {
    const fetchMascotas = async () => {
      const token = localStorage.getItem("token");
      if (!token) return router.push("/login");

      try {
        const res = await fetch("http://localhost:4000/mascotas", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setMascotas(data.mascotas || []);
        }
      } catch (error) {
        console.error("Error cargando mascotas", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMascotas();
  }, []);

  // 2. Enviar el formulario (POST)
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:4000/client/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("✅ ¡Turno reservado con éxito!");
        router.push("/turnos"); // Volver a la lista
      } else {
        const err = await res.json();
        alert("❌ Error: " + err.message);
      }
    } catch (error) {
      alert("Error de conexión");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Reservar Nuevo Turno 📅
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* SELECTOR DE MASCOTA */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mascota
            </label>
            <select
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
              value={form.Mascota}
              onChange={(e) => setForm({ ...form, Mascota: e.target.value })}
              required
            >
              <option value="">-- Elige a tu mascota --</option>
              {mascotas.length > 0 ? (
                mascotas.map((m) => (
                  <option key={m._id} value={m._id}>
                    {m.nombre} ({m.especie})
                  </option>
                ))
              ) : (
                <option disabled>No tienes mascotas registradas</option>
              )}
            </select>
            {mascotas.length === 0 && !loading && (
              <p className="text-xs text-red-500 mt-1">
                Primero debes registrar una mascota.
              </p>
            )}
          </div>

          {/* MOTIVO */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Motivo de la visita
            </label>
            <input
              type="text"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
              placeholder="Ej: Vacunación, Consulta general..."
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              required
            />
          </div>

          {/* FECHA */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fecha deseada
            </label>
            <input
              type="datetime-local"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
          </div>

          {/* NOTAS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notas adicionales (Opcional)
            </label>
            <textarea
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none h-24"
              placeholder="¿Algo más que debamos saber?"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            ></textarea>
          </div>

          {/* BOTONES */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="w-1/3 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="w-2/3 bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors shadow-md"
            >
              Solicitar Turno
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
