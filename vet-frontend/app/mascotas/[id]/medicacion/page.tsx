"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function MedicacionPage() {
  const { id } = useParams();
  const router = useRouter();
  const [meds, setMeds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. CARGAR MEDICACIONES (Solo lectura)
  const fetchMeds = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        `http://localhost:4000/client/medications/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.ok) {
        const data = await res.json();
        setMeds(data);
      }
    } catch (error) {
      console.error("Error de conexión", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchMeds();
  }, [id]);

  // 2. MARCAR COMO TOMADA (Esto sí lo dejamos para que el cliente cumpla)
  const handleTake = async (medId: string) => {
    const token = localStorage.getItem("token");
    if (!confirm("¿Confirmas que ya le diste la medicación?")) return;

    try {
      const res = await fetch(
        `http://localhost:4000/client/medications/${medId}/take`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.ok) {
        fetchMeds();
        alert("👍 ¡Excelente! Dosis registrada.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="text-gray-500 mb-6 hover:text-blue-600 transition flex items-center gap-2"
        >
          ← Volver a mis mascotas
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Farmacia y Tratamientos 💊
        </h1>
        <p className="text-gray-500 mb-8">
          Aquí aparecen los remedios recetados por tu veterinario.
        </p>

        {loading ? (
          <p className="text-center text-gray-500 mt-10">Cargando receta...</p>
        ) : meds.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border-2 border-dashed border-blue-200 text-center">
            <span className="text-4xl">✅</span>
            <h3 className="text-xl font-bold text-gray-700 mt-4">
              Todo en orden
            </h3>
            <p className="text-gray-500">
              No hay tratamientos activos para esta mascota.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {meds.map((med) => (
              <div
                key={med._id}
                className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-blue-500 flex flex-col md:flex-row justify-between items-center gap-4 hover:shadow-md transition"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-2xl font-bold text-gray-800">
                      {med.name}
                    </h3>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                      Activo
                    </span>
                  </div>

                  <p className="text-lg text-gray-600">
                    Dosis: <span className="font-bold">{med.dosage}</span>
                  </p>

                  <p className="text-sm text-gray-400 mt-2 flex items-center gap-2">
                    ⏰ Frecuencia: Cada {med.frequency} horas
                  </p>
                </div>

                {/* SECCIÓN DE PRÓXIMA DOSIS */}
                <div className="text-center bg-gray-50 px-6 py-3 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-1">
                    Próxima toma
                  </p>
                  <p className="text-xl font-bold text-blue-900">
                    {new Date(med.nextDose).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    hs
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(med.nextDose).toLocaleDateString()}
                  </p>
                </div>

                <button
                  onClick={() => handleTake(med._id)}
                  className="bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition shadow-md flex items-center gap-2"
                >
                  <span>💊</span>
                  Ya se la di
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
