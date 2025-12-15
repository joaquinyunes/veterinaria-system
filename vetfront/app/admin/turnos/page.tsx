"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminTurnosPage() {
  const router = useRouter();
  const [turnos, setTurnos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. CARGAR AGENDA
  const fetchAgenda = async () => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");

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

  // 2. CAMBIAR ESTADO (Confirmar / Cancelar)
  const handleStatusChange = async (id: string, newStatus: string) => {
    const token = localStorage.getItem("token");
    if (!confirm(`¿Estás seguro de cambiar el estado a "${newStatus}"?`))
      return;

    try {
      const res = await fetch(
        `http://localhost:4000/client/appointments/${id}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      if (res.ok) {
        fetchAgenda(); // Recargar lista
      } else {
        alert("Error al actualizar");
      }
    } catch (error) {
      alert("Error de conexión");
    }
  };

  // Función visual de estado
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
            Pendiente
          </span>
        );
      case "confirmed":
        return (
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
            Confirmado
          </span>
        );
      case "completed":
        return (
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
            Atendido
          </span>
        );
      case "cancelled":
        return (
          <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
            Cancelado
          </span>
        );
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="text-gray-400 hover:text-gray-600"
          >
            ← Volver
          </button>
          <h1 className="text-3xl font-bold text-gray-800">
            Agenda Veterinaria
          </h1>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-900 text-white uppercase text-xs font-semibold">
              <tr>
                <th className="p-4">Fecha</th>
                <th className="p-4">Paciente</th>
                <th className="p-4">Cliente</th>
                <th className="p-4">Motivo</th>
                <th className="p-4">Estado</th>
                <th className="p-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {turnos.map((turno) => (
                <tr key={turno._id} className="hover:bg-gray-50">
                  <td className="p-4 text-sm font-bold text-slate-700">
                    {new Date(turno.date).toLocaleDateString()} <br />
                    <span className="text-gray-400 font-normal">
                      {new Date(turno.date).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-slate-800">
                      {turno.Mascota?.nombre}
                    </div>
                    <div className="text-xs text-gray-500">
                      {turno.Mascota?.especie}
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {turno.client?.name}
                  </td>
                  <td className="p-4 text-sm text-gray-600">{turno.reason}</td>
                  <td className="p-4">{getStatusBadge(turno.status)}</td>

                  {/* --- BOTONES RECUPERADOS --- */}
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      {/* 1. SI ESTÁ PENDIENTE: Confirmar o Cancelar */}
                      {turno.status === "pending" && (
                        <>
                          <button
                            onClick={() =>
                              handleStatusChange(turno._id, "confirmed")
                            }
                            className="bg-green-100 text-green-700 p-2 rounded hover:bg-green-200"
                            title="Confirmar"
                          >
                            👍
                          </button>
                          <button
                            onClick={() =>
                              handleStatusChange(turno._id, "cancelled")
                            }
                            className="bg-red-100 text-red-700 p-2 rounded hover:bg-red-200"
                            title="Cancelar"
                          >
                            ❌
                          </button>
                        </>
                      )}

                      {/* 2. SI ESTÁ CONFIRMADO: Atender o Cancelar */}
                      {turno.status === "confirmed" && (
                        <>
                          <button
                            onClick={() =>
                              router.push(
                                `/admin/diagnosticos?petId=${turno.Mascota?._id}&appointmentId=${turno._id}`
                              )
                            }
                            className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold hover:bg-blue-700 shadow-sm"
                          >
                            Atender 🩺
                          </button>
                          <button
                            onClick={() =>
                              handleStatusChange(turno._id, "cancelled")
                            }
                            className="bg-red-100 text-red-700 p-2 rounded hover:bg-red-200"
                            title="Cancelar"
                          >
                            ❌
                          </button>
                        </>
                      )}

                      {/* 3. SI YA ESTÁ COMPLETADO O CANCELADO */}
                      {(turno.status === "completed" ||
                        turno.status === "cancelled") && (
                        <span className="text-gray-300 text-xs">-</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
