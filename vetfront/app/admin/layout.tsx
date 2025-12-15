"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // 1. Buscamos las credenciales
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (!token || !userStr) {
      // Si no hay nada, afuera
      router.push("/login");
      return;
    }

    const user = JSON.parse(userStr);

    // 2. VERIFICACIÓN DE ROL (El candado 🔒)
    // Si el rol no es explícitamente "admin", lo expulsamos
    if (user.role !== "admin") {
      alert("⛔ Acceso denegado: Esta zona es solo para veterinarios.");
      router.push("/dashboard"); // Lo mandamos al panel de clientes
      return;
    }

    // 3. Si pasó todas las pruebas, autorizamos
    setAuthorized(true);
  }, []);

  // Mientras verificamos, mostramos un "cargando" para que no vea nada
  if (!authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-indigo-600 font-semibold animate-pulse">
          Verificando credenciales de administrador... 🔐
        </p>
      </div>
    );
  }

  // Si está autorizado, mostramos el contenido (la página que pidió)
  return <>{children}</>;
}
