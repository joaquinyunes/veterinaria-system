"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (!token || !userStr) {
      router.push("/login");
      return;
    }

    const user = JSON.parse(userStr);
    // Verificamos rol
    if (user.role !== "admin" && user.role !== "veterinarian") {
      router.push("/dashboard");
      return;
    }

    setAuthorized(true);
  }, []);

  if (!authorized) return <div className="p-10 text-center">Cargando...</div>;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* EL MENÚ ESTÁ AQUÍ. NO LO PONGAS EN NINGÚN OTRO LADO */}
      <AdminSidebar />

      {/* Aquí se carga el contenido de page.tsx, pacientes/page.tsx, etc */}
      <main className="flex-1 ml-64 p-8">{children}</main>
    </div>
  );
}
