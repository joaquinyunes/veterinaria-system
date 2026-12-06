"use client";
import { useEffect, useState } from "react";
import { AgendaCalendar } from "@/components/AgendaCalendar";
import { Button } from "@/components/ui/button";

export default function AdminTurnosPage() {
  const [turnos, setTurnos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"calendar" | "table">("calendar");

  const fetchAgenda = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        "http://localhost:4000/client/appointments/admin/all",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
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

  useEffect(() => {
    fetchAgenda();
  }, []);

  // ... (Tus funciones handleStatusChange y getStatusBadge se mantienen igual) ...
  // Para ahorrar espacio aquí asumo que las tienes, si no avísame y las pego completas.
  const getStatusBadge = (status: string) => {
    /* Tu código aquí */ return <span>{status}</span>;
  };
  const handleStatusChange = async (id: string, status: string) => {
    /* Tu código aquí */
  };

  if (loading)
    return (
      <div className="p-10 text-center animate-pulse text-teal-600">
        Cargando agenda...
      </div>
    );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* HEADER LIMPIO */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            📅 Agenda Veterinaria
          </h1>
          <p className="text-sm text-gray-500">
            Gestiona las citas de la semana
          </p>
        </div>

        {/* TOGGLE VISTA */}
        <div className="bg-gray-100 p-1 rounded-lg flex gap-1">
          <button
            onClick={() => setView("calendar")}
            className={`px-4 py-2 rounded-md text-sm font-bold transition ${
              view === "calendar"
                ? "bg-white text-teal-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Calendario
          </button>
          <button
            onClick={() => setView("table")}
            className={`px-4 py-2 rounded-md text-sm font-bold transition ${
              view === "table"
                ? "bg-white text-teal-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Lista
          </button>
        </div>
      </div>

      {/* VISTAS */}
      <div className="bg-white p-1 rounded-xl shadow-sm border overflow-hidden">
        {view === "calendar" && <AgendaCalendar appointments={turnos} />}

        {view === "table" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-gray-600 uppercase text-xs font-bold border-b">
                <tr>
                  <th className="p-4">Fecha</th>
                  <th className="p-4">Paciente</th>
                  <th className="p-4">Cliente</th>
                  <th className="p-4">Estado</th>
                  <th className="p-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {turnos.map((turno) => (
                  <tr key={turno._id} className="hover:bg-gray-50 transition">
                    <td className="p-4 text-sm">
                      <div className="font-bold text-gray-800">
                        {new Date(turno.date).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(turno.date).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-teal-700">
                        {turno.Mascota?.nombre}
                      </div>
                      <div className="text-xs text-gray-500">
                        {turno.Mascota?.especie}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-gray-600">
                      {turno.client?.name}
                    </td>
                    <td className="p-4">{getStatusBadge(turno.status)}</td>
                    <td className="p-4 text-center">
                      {/* Tus botones de acción aquí */}
                      <div className="flex justify-center gap-2">
                        {/* ... copia tus botones de la versión anterior ... */}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
