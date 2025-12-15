"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState<any>({ name: "Cargando..." });

  // ESTADOS PARA DATOS REALES
  const [stats, setStats] = useState<any>({
    pacientesHoy: 0,
    turnosPendientes: 0,
    tratamientos: 0,
    alertas: 0,
  });
  const [chartData, setChartData] = useState<any[]>([]);
  const [waitingList, setWaitingList] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (!token || !userStr) {
      router.push("/login");
      return;
    }
    setAdmin(JSON.parse(userStr));

    // CARGAR ESTADÍSTICAS
    fetch("http://localhost:4000/admin/stats", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error(err));

    //  CARGAR GRÁFICO
    fetch("http://localhost:4000/admin/chart-data", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setChartData(data))
      .catch((err) => console.error(err));

    //  CARGAR SALA DE ESPERA
    fetch("http://localhost:4000/admin/waiting-room", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setWaitingList(data))
      .catch((err) => console.error(err));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("storage"));
    router.push("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      {/* SIDEBAR AZUL OSCURO */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col hidden md:flex sticky top-0 h-screen">
        <div className="p-8 flex flex-col items-center border-b border-slate-800">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-3xl mb-3 text-white shadow-lg">
            {admin.name?.charAt(0).toUpperCase()}
          </div>
          <h2 className="font-bold text-white text-center">{admin.name}</h2>
          <p className="text-xs text-slate-500 uppercase mt-1">Veterinario</p>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-6">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-3 p-3 bg-blue-600 text-white rounded-lg shadow-md transition"
          >
            <span>📊</span> Dashboard
          </Link>
          <Link
            href="/admin/diagnosticos"
            className="flex items-center gap-3 p-3 hover:bg-slate-800 hover:text-white rounded-lg transition"
          >
            <span>🩺</span> Nuevo Diagnóstico
          </Link>
          <Link
            href="/admin/historial"
            className="flex items-center gap-3 p-3 hover:bg-slate-800 hover:text-white rounded-lg transition"
          >
            <span>📜</span> Historial Clínico
          </Link>
          <Link
            href="/admin/turnos"
            className="flex items-center gap-3 p-3 hover:bg-slate-800 hover:text-white rounded-lg transition"
          >
            <span>📅</span> Agenda
          </Link>
          <Link
            href="/admin/notificaciones"
            className="flex items-center gap-3 p-3 hover:bg-slate-800 hover:text-white rounded-lg transition"
          >
            <span>🔔</span> Avisos
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={logout}
            className="w-full text-left flex items-center gap-3 text-red-400 hover:text-red-300 transition p-2"
          >
            <span>🚪</span> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Panel de Control
            </h1>
            <p className="text-slate-500">
              Resumen de actividad en tiempo real
            </p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-2xl font-bold text-slate-700">
              {new Date().toLocaleDateString()}
            </p>
            <p className="text-sm text-slate-400">Hoy</p>
          </div>
        </header>

        {}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Widget
            title="Pacientes Hoy"
            value={stats.pacientesHoy}
            icon="🐶"
            color="bg-blue-500"
          />
          <Widget
            title="Pendientes Total"
            value={stats.turnosPendientes}
            icon="⏳"
            color="bg-orange-500"
          />
          <Widget
            title="Tratamientos"
            value={stats.tratamientos}
            icon="💊"
            color="bg-green-500"
          />
          <Widget
            title="Alertas Hoy"
            value={stats.alertas}
            icon="📢"
            color="bg-red-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-slate-800">
                📈 Actividad Semanal
              </h3>
              <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded">
                Últimos 7 días
              </span>
            </div>
            <div className="h-72 w-full">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient
                        id="colorConsultas"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#2563eb"
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="95%"
                          stopColor="#2563eb"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f1f5f9"
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748b", fontSize: 12 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748b", fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "none",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="consultas"
                      stroke="#2563eb"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorConsultas)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400">
                  Cargando datos...
                </div>
              )}
            </div>
          </div>

          {}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-slate-700">
                ⏱️ Sala de Espera
              </h3>
              <Link
                href="/admin/turnos"
                className="text-xs text-blue-600 font-bold hover:underline"
              >
                Ver Todo
              </Link>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px]">
              {waitingList.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-4xl mb-2">☕</p>
                  <p className="text-slate-400 text-sm">
                    No hay pacientes esperando.
                  </p>
                </div>
              ) : (
                waitingList.map((turno) => (
                  <div
                    key={turno._id}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-100"
                  >
                    <div className="flex flex-col items-center bg-slate-100 p-2 rounded-lg min-w-[60px]">
                      <span className="font-bold text-slate-700">
                        {new Date(turno.date).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800">
                        {turno.Mascota?.nombre || "Mascota"}
                      </h4>
                      <p className="text-xs text-slate-500 truncate w-32">
                        {turno.reason}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        router.push(
                          `/admin/diagnosticos?petId=${turno.Mascota._id}&appointmentId=${turno._id}`
                        )
                      }
                      className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 font-bold"
                    >
                      Atender
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <Link
            href="/admin/diagnosticos"
            className="group bg-blue-600 text-white p-6 rounded-xl flex items-center justify-center gap-4 hover:bg-blue-700 transition shadow-lg shadow-blue-200 cursor-pointer"
          >
            <span className="text-4xl group-hover:scale-110 transition">
              🩺
            </span>
            <div className="text-left">
              <span className="font-bold text-lg block">Nuevo Diagnóstico</span>
              <span className="text-blue-100 text-sm">Registrar visita</span>
            </div>
          </Link>

          <Link
            href="/admin/historial"
            className="group bg-indigo-600 text-white p-6 rounded-xl flex items-center justify-center gap-4 hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 cursor-pointer"
          >
            <span className="text-4xl group-hover:scale-110 transition">
              📜
            </span>
            <div className="text-left">
              <span className="font-bold text-lg block">Historial General</span>
              <span className="text-indigo-100 text-sm">
                Ver todas las fichas
              </span>
            </div>
          </Link>

          <Link
            href="/admin/turnos"
            className="group bg-white border border-slate-200 text-slate-700 p-6 rounded-xl flex items-center justify-center gap-4 hover:bg-slate-50 transition cursor-pointer"
          >
            <span className="text-4xl group-hover:scale-110 transition">
              📅
            </span>
            <div className="text-left">
              <span className="font-bold text-lg block">Gestionar Agenda</span>
              <span className="text-slate-400 text-sm">Confirmar turnos</span>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}

function Widget({ title, value, icon, color }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:translate-y-[-2px] transition duration-200">
      <div>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-wide">
          {title}
        </p>
        <h3 className="text-3xl font-bold text-slate-800 mt-1">{value}</h3>
      </div>
      <div
        className={`w-12 h-12 ${color} text-white rounded-xl flex items-center justify-center text-2xl shadow-lg`}
      >
        {icon}
      </div>
    </div>
  );
}
