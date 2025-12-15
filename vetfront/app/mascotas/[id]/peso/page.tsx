"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function PesoPage() {
  const { id } = useParams();
  const router = useRouter();
  const [weights, setWeights] = useState<any[]>([]);
  const [mascota, setMascota] = useState<any>(null); // Para mostrar el peso actual
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      try {
        // 1. Cargar datos de la mascota (para ver el peso actual puesto por el Admin)
        const resMascota = await fetch(`http://localhost:4000/mascotas/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (resMascota.ok) {
          const data = await resMascota.json();
          setMascota(data.mascota);
        }

        // 2. Cargar historial para el gráfico
        const resWeights = await fetch(
          `http://localhost:4000/client/weights/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (resWeights.ok) {
          const data = await resWeights.json();
          const formatted = data.map((w: any) => ({
            ...w,
            fecha: new Date(w.date).toLocaleDateString(),
          }));
          setWeights(formatted);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => router.back()}
            className="text-gray-500 hover:text-teal-600 transition flex items-center gap-2"
          >
            ← Volver a mis mascotas
          </button>

          <button
            onClick={() => router.push(`/mascotas/${id}/medicacion`)}
            className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg font-bold hover:bg-indigo-100 transition shadow-sm"
          >
            💊 Ver Medicación
          </button>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Control de Peso ⚖️
        </h1>
        <p className="text-gray-500 mb-8">
          Seguimiento controlado por tu veterinario.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {/* TARJETA: PESO ACTUAL (Puesto por el Admin) */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-teal-100 flex flex-col items-center justify-center text-center h-fit">
            <h2 className="text-lg font-bold text-teal-800 mb-2">
              Peso Actual
            </h2>
            {loading ? (
              <p>Cargando...</p>
            ) : (
              <>
                <div className="text-6xl font-extrabold text-teal-600 my-4">
                  {mascota?.peso || "--"}{" "}
                  <span className="text-2xl text-teal-400">kg</span>
                </div>
                <p className="text-sm text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                  Actualizado por veterinario
                </p>
              </>
            )}
          </div>

          {/* GRÁFICO HISTÓRICO */}
          <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 min-h-[400px]">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Evolución Histórica
            </h2>

            {loading ? (
              <p className="text-center text-gray-400 mt-20">
                Cargando gráfico...
              </p>
            ) : weights.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400 border-2 border-dashed border-gray-100 rounded-xl">
                <span className="text-4xl mb-2">📉</span>
                <p>Aún no hay historial suficiente para graficar.</p>
              </div>
            ) : (
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weights}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#eee"
                    />
                    <XAxis
                      dataKey="fecha"
                      stroke="#888"
                      fontSize={12}
                      tickMargin={10}
                    />
                    <YAxis
                      stroke="#888"
                      fontSize={12}
                      unit=" kg"
                      domain={["auto", "auto"]}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "none",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="weight"
                      stroke="#0d9488"
                      strokeWidth={4}
                      dot={{
                        r: 6,
                        fill: "#0d9488",
                        strokeWidth: 2,
                        stroke: "#fff",
                      }}
                      activeDot={{ r: 8 }}
                      animationDuration={1500}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
