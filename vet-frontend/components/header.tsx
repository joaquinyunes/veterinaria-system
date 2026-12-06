"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  // Estados de Notificación
  const [openNotif, setOpenNotif] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Menú de usuario
  const [openMenu, setOpenMenu] = useState(false);

  // 1. Cargar Usuario y Notificaciones al iniciar
  useEffect(() => {
    const userData = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (userData && token) {
      setUser(JSON.parse(userData));
      fetchNotifications(token);
    }
  }, []);

  // 2. Función para buscar notificaciones
  const fetchNotifications = async (token: string) => {
    try {
      const res = await fetch("http://localhost:4000/client/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
        setUnreadCount(data.filter((n: any) => !n.isRead).length);
      } else {
        console.error("Error fetching notifications:", res.status);
      }
    } catch (err) {
      console.error("Error de conexión con notificaciones:", err);
    }
  };

  // 3. Marcar como leída
  const handleMarkRead = async (id: string) => {
    const token = localStorage.getItem("token");
    try {
      await fetch(`http://localhost:4000/client/notifications/${id}/read`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      const updated = notifications.map((n) =>
        n._id === id ? { ...n, isRead: true } : n
      );
      setNotifications(updated);
      setUnreadCount(updated.filter((n) => !n.isRead).length);
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ LOGOUT CORREGIDO (Fuerza recarga)
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <header className="w-full bg-white shadow-sm py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      {/* LOGO */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() =>
          router.push(user?.role === "admin" ? "/admin/dashboard" : "/")
        }
      >
        <span className="text-2xl">🐾</span>
        <h1 className="text-2xl font-bold text-teal-600">VetCare</h1>
      </div>

      {/* NAVBAR CENTRO */}
      <nav className="hidden md:flex gap-8 text-gray-700 font-medium items-center">
        <Link href="/" className="hover:text-teal-600 transition">
          Inicio
        </Link>

        {/* ✅ BOTÓN IA */}
        <Link
          href="/evaluar"
          className="flex items-center gap-1 text-teal-600 font-bold hover:scale-105 transition"
        >
          Evalucion ia
        </Link>

        <Link href="/razas" className="hover:text-teal-600 transition">
          Razas
        </Link>
        <Link href="/vacunas" className="hover:text-teal-600 transition">
          Vacunas
        </Link>
        <Link href="/articulos" className="hover:text-teal-600 transition">
          Artículos
        </Link>
      </nav>

      {/* DERECHA */}
      {!user ? (
        // ✅ AQUÍ AGREGAMOS EL BOTÓN DE REGISTRO
        <div className="flex gap-4 items-center">
          <button
            onClick={() => router.push("/login")}
            className="text-teal-600 font-bold hover:text-teal-800 transition"
          >
            Ingresar
          </button>

          <button
            onClick={() => router.push("/register")}
            className="bg-teal-600 text-white px-5 py-2 rounded-full font-bold hover:bg-teal-700 transition shadow-sm hover:shadow-md"
          >
            Registrarse
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-6">
          {/* 🔔 CAMPANITA */}
          <div className="relative">
            <button
              onClick={() => setOpenNotif(!openNotif)}
              className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition"
            >
              <span className="text-2xl">🔔</span>
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>

            {openNotif && (
              <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl border border-gray-100 shadow-2xl z-50 overflow-hidden">
                <div className="p-3 bg-gray-50 border-b text-sm font-bold text-gray-700 flex justify-between">
                  <span>Notificaciones</span>
                  <span
                    className="text-xs text-gray-400 cursor-pointer"
                    onClick={() =>
                      fetchNotifications(localStorage.getItem("token")!)
                    }
                  >
                    ↻ Actualizar
                  </span>
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-gray-400 flex flex-col items-center">
                      <span className="text-2xl mb-2">🔕</span>
                      <p className="text-sm">Nada por aquí aún</p>
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif._id}
                        onClick={() => handleMarkRead(notif._id)}
                        className={`p-4 border-b hover:bg-gray-50 cursor-pointer transition relative ${
                          !notif.isRead
                            ? "bg-blue-50 border-l-4 border-blue-500"
                            : "bg-white"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-1">
                          <p
                            className={`text-sm ${
                              !notif.isRead
                                ? "font-bold text-blue-800"
                                : "font-semibold text-gray-700"
                            }`}
                          >
                            {notif.title}
                          </p>
                          {!notif.isRead && (
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {notif.message}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-2 text-right">
                          {new Date(notif.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 👤 MENÚ USUARIO */}
          <div className="relative">
            <button
              className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition font-bold text-sm"
              onClick={() => setOpenMenu(!openMenu)}
            >
              <span>{user.name}</span>
            </button>

            {openMenu && (
              <div className="absolute right-0 mt-3 w-48 bg-white border shadow-xl rounded-xl py-2 z-50">
                {user.role === "admin" ? (
                  <button
                    onClick={() => router.push("/admin/dashboard")}
                    className="block w-full text-left px-4 py-3 hover:bg-indigo-50 text-sm"
                  >
                    🏥 Panel Veterinario
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => router.push("/turnos")}
                      className="block w-full text-left px-4 py-3 hover:bg-teal-50 text-sm"
                    >
                      📅 Mis turnos
                    </button>
                    <button
                      onClick={() => router.push("/mascotas")}
                      className="block w-full text-left px-4 py-3 hover:bg-teal-50 text-sm"
                    >
                      🐾 Mis mascotas
                    </button>
                  </>
                )}
                <div className="border-t my-1" />
                <button
                  onClick={logout}
                  className="block w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 text-sm"
                >
                  🚪 Cerrar sesión
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
