"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ClientTurnosPage() {
  const router = useRouter();
  const [turnos, setTurnos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyTurnos = async () => {
      const token = localStorage.getItem("token");
      if (!token) return router.push("/login");

      try {
        // Llamamos al endpoint BLINDADO (solo devuelve los míos)
        const res = await fetch("http://localhost:4000/client/appointments", {
          headers: {
            Authorization: `Bearer ${token}`, // El token lleva mi ID
          },
        });

        if (res.ok) {
          const data = await res.json();
          setTurnos(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyTurnos();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "confirmed":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusText = (status: string) => {
    const map: any = {
      pending: "⏳ Pendiente",
      confirmed: "👍 Confirmado",
      completed: "✅ Finalizado",
      cancelled: "❌ Cancelado",
    };
    return map[status] || status;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* ENCABEZADO CLIENTE */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Mis Turnos</h1>
            <p className="text-gray-500">
              Historial de visitas y próximas citas.
            </p>
          </div>
          <Link href="/turnos/reservar">
            <button className="bg-teal-600 text-white px-6 py-3 rounded-xl shadow hover:bg-teal-700 transition-all font-semibold flex items-center gap-2">
              <span>+</span> Reservar Turno
            </button>
          </Link>
        </div>

        {/* LISTA DE TARJETAS */}
        {loading ? (
          <p className="text-center text-gray-500 mt-10">
            Cargando tus citas...
          </p>
        ) : turnos.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-lg font-medium text-gray-900">
              No tienes turnos agendados
            </h3>
            <p className="text-gray-500 mb-6">
              ¿Tu mascota necesita una revisión?
            </p>
            <Link
              href="/turnos/reservar"
              className="text-teal-600 font-semibold hover:underline"
            >
              Solicitar mi primer turno &rarr;
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {turnos.map((turno) => (
              <div
                key={turno._id}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition-shadow"
              >
                {/* INFO PRINCIPAL */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center text-2xl shrink-0">
                    {turno.Mascota?.especie === "Gato" ? "🐱" : "🐶"}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-800">
                      {turno.Mascota?.nombre || "Mascota"}
                    </h3>
                    <p className="text-gray-600 font-medium">{turno.reason}</p>
                    <p className="text-sm text-gray-400 mt-1">
                      📅 {new Date(turno.date).toLocaleDateString()} • 🕒{" "}
                      {new Date(turno.date).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>

                {/* ESTADO */}
                <div
                  className={`px-4 py-2 rounded-lg text-sm font-bold border ${getStatusColor(
                    turno.status
                  )}`}
                >
                  {getStatusText(turno.status)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
