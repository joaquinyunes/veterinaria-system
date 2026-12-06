"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DashboardStats } from "@/components/DashboardStats"; // Importamos el componente nuevo
import Link from "next/link";

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Datos simulados (luego los traeremos del backend real)
  const [stats, setStats] = useState({
    petCount: 0,
    nextAppointment: null,
  });

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
      // AQUÍ HARÍAS UN FETCH AL BACKEND PARA LLENAR LOS STATS REALES
      // Por ahora simulamos para que veas el diseño
      setStats({ petCount: 3, nextAppointment: "12 Oct - 10:00" as any });
    }
    setLoading(false);
  }, []);

  if (loading)
    return <div className="p-10 text-center">Cargando VetCare...</div>;

  // 🟢 VISTA PARA USUARIO LOGUEADO (DASHBOARD)
  if (user) {
    return (
      <main className="min-h-screen bg-slate-50 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">
              Resumen General
            </h1>
            <Link href="/turnos/reservar">
              <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                + Nuevo Turno
              </Button>
            </Link>
          </div>

          {/* Componente Pro que creamos antes */}
          <DashboardStats
            userName={user.name}
            petCount={stats.petCount}
            nextAppointment={stats.nextAppointment}
          />

          {/* Sección de Accesos Rápidos */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-bold mb-4 text-gray-800">
                🐕 Mis Mascotas
              </h2>
              <p className="text-gray-500 mb-4">
                Administra los perfiles, historias clínicas y fotos.
              </p>
              <Link href="/mascotas">
                <Button variant="outline" className="w-full">
                  Ver mis mascotas
                </Button>
              </Link>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-bold mb-4 text-gray-800">
                📅 Turnos e Historial
              </h2>
              <p className="text-gray-500 mb-4">
                Revisa tus citas pasadas y futuras consultas.
              </p>
              <Link href="/turnos">
                <Button variant="outline" className="w-full">
                  Gestionar Turnos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // 🔵 VISTA PARA VISITANTE (LANDING PAGE)
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 to-white text-center px-4">
      <div className="max-w-3xl space-y-6">
        <div className="inline-block p-3 rounded-full bg-teal-100 text-4xl mb-4">
          🐾
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
          Cuidado Inteligente para tu{" "}
          <span className="text-teal-600">Mejor Amigo</span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Gestiona historias clínicas, reserva turnos online y consulta con
          nuestra IA veterinaria las 24 horas.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Link href="/login">
            <Button
              size="lg"
              className="bg-teal-600 hover:bg-teal-700 text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all"
            >
              Ingresar Ahora
            </Button>
          </Link>
          <Link href="/register">
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 rounded-full border-2"
            >
              Crear Cuenta
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
