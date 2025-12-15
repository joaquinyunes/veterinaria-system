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
  const [adminName, setAdminName] = useState("Veterinario");

  // 1. ESTADOS INICIALES EN CERO / VACÍO (Sin simulación)
  const [stats, setStats] = useState({
    pacientes: 0,
    turnosHoy: 0,
    pendientes: 0,
    enTratamiento: 0,
  });

  const [waitingList, setWaitingList] = useState<any[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (!token || !userStr) {
      router.push("/login");
      return;
    }
    const user = JSON.parse(userStr);
    setAdminName(user.name);

    // 2. FETCH DE DATOS REALES
    const fetchDashboardData = async () => {
      try {
        // Llamamos al endpoint de estadísticas (que crearemos en el paso 2)
        const res = await fetch(
          "http://localhost:4000/api/admin/dashboard-stats",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (res.ok) {
          const data = await res.json();
          // Solo si el backend responde, llenamos los datos
          setStats(
            data.stats || {
              pacientes: 0,
              turnosHoy: 0,
              pendientes: 0,
              enTratamiento: 0,
            }
          );
          setWaitingList(data.waitingList || []);
          setChartData(data.chartData || []);
        }
      } catch (error) {
        console.error("Error cargando dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="animate-in fade-in duration-500 space-y-8">
      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Hola, Dr. {adminName} 👋
          </h1>
          <p className="text-slate-500">Resumen de actividad real.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border text-right">
          <p className="text-xl font-bold text-slate-700">
            {new Date().toLocaleDateString("es-AR", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
        </div>
      </header>

      {/* WIDGETS DE KPI */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Widget
          title="Total Pacientes"
          value={stats.pacientes}
          icon="🐶"
          color="bg-blue-500"
        />
        <Widget
          title="Turnos Hoy"
          value={stats.turnosHoy}
          icon="📅"
          color="bg-teal-500"
        />
        <Widget
          title="Pendientes"
          value={stats.pendientes}
          icon="⏳"
          color="bg-orange-500"
        />
        <Widget
          title="En Tratamiento"
          value={stats.enTratamiento}
          icon="💊"
          color="bg-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* GRÁFICO (RECHARTS) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-slate-800">
              📈 Actividad Semanal
            </h3>
          </div>
          <div className="h-72 w-full">
            {/* Si no hay datos, mostramos mensaje */}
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
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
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
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="consultas"
                    stroke="#0d9488"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorConsultas)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-lg">
                <span className="text-2xl">📊</span>
                <p className="text-sm mt-2">
                  No hay suficientes datos para el gráfico aún.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* SALA DE ESPERA */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-slate-700">
              ⏱️ Turnos de Hoy
            </h3>
            <Link
              href="/admin/turnos"
              className="text-xs text-teal-600 font-bold hover:underline"
            >
              Ver Agenda
            </Link>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px]">
            {waitingList.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-4xl mb-2">☕</p>
                <p className="text-slate-400 text-sm">
                  No hay turnos para hoy.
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
                      router.push(`/admin/pacientes/${turno.Mascota?._id}`)
                    }
                    className="text-xs bg-teal-600 text-white px-3 py-1 rounded hover:bg-teal-700 font-bold shadow-sm transition"
                  >
                    Atender
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ACCESOS RÁPIDOS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/admin/pacientes"
          className="group bg-blue-600 text-white p-6 rounded-xl flex items-center justify-center gap-4 hover:bg-blue-700 transition shadow-lg shadow-blue-200 cursor-pointer"
        >
          <span className="text-4xl group-hover:scale-110 transition">🩺</span>
          <div className="text-left">
            <span className="font-bold text-lg block">Nuevo Diagnóstico</span>
            <span className="text-blue-100 text-sm">Buscar paciente</span>
          </div>
        </Link>
        <Link
          href="/admin/turnos"
          className="group bg-white border border-slate-200 text-slate-700 p-6 rounded-xl flex items-center justify-center gap-4 hover:border-teal-500 hover:shadow-md transition cursor-pointer"
        >
          <span className="text-4xl group-hover:scale-110 transition">📅</span>
          <div className="text-left">
            <span className="font-bold text-lg block">Gestionar Agenda</span>
            <span className="text-slate-400 text-sm">Ver calendario</span>
          </div>
        </Link>
        <Link
          href="/admin/pacientes"
          className="group bg-indigo-600 text-white p-6 rounded-xl flex items-center justify-center gap-4 hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 cursor-pointer"
        >
          <span className="text-4xl group-hover:scale-110 transition">📜</span>
          <div className="text-left">
            <span className="font-bold text-lg block">Historial General</span>
            <span className="text-indigo-100 text-sm">
              Ver todas las fichas
            </span>
          </div>
        </Link>
      </div>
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
