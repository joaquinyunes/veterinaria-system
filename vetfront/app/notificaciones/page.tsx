"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function NotificacionesPage() {
  const router = useRouter();
  const [notificaciones, setNotificaciones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Cargar Notificaciones
  const fetchNotificaciones = async () => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");

    try {
      const res = await fetch("http://localhost:4000/client/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setNotificaciones(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotificaciones();
  }, []);

  // 2. Marcar como leída
  const handleMarkRead = async (id: string, currentStatus: boolean) => {
    if (currentStatus) return; // Si ya está leída, no hacemos nada

    const token = localStorage.getItem("token");
    try {
      await fetch(`http://localhost:4000/client/notifications/${id}/read`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      // Actualizamos la lista localmente para que sea rápido
      setNotificaciones((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
      // Forzamos actualización del Header (para que baje el contador rojo)
      window.dispatchEvent(new Event("storage"));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← Volver
          </button>
          <h1 className="text-3xl font-bold text-gray-800">
            Mis Notificaciones 🔔
          </h1>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Cargando avisos...</p>
        ) : notificaciones.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl shadow-sm text-center border border-dashed border-gray-300">
            <p className="text-gray-500">No tienes notificaciones nuevas.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notificaciones.map((notif) => (
              <div
                key={notif._id}
                onClick={() => handleMarkRead(notif._id, notif.isRead)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex gap-4 items-start
                  ${
                    notif.isRead
                      ? "bg-white border-gray-100 opacity-70"
                      : "bg-blue-50 border-blue-200 shadow-sm"
                  }`}
              >
                <div
                  className={`mt-1 w-3 h-3 rounded-full shrink-0 ${
                    notif.isRead ? "bg-gray-300" : "bg-blue-500"
                  }`}
                ></div>
                <div>
                  <h3
                    className={`font-bold text-lg ${
                      notif.isRead ? "text-gray-600" : "text-blue-900"
                    }`}
                  >
                    {notif.title}
                  </h3>
                  <p className="text-gray-600 mt-1">{notif.message}</p>
                  <p className="text-xs text-gray-400 mt-3">
                    {/* Fecha simulada o real si el backend la manda */}
                    Recibido hace un momento
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
