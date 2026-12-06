"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link"; // Asegúrate de importar esto

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/client/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error al iniciar sesión");
        return;
      }

      // Guardar datos
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      // ✅ RECARGA AGRESIVA AL ENTRAR
      // Esto obliga al Header a leer el usuario nuevo inmediatamente
      window.location.href = "/";
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow w-96 flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold text-center text-teal-600">
          Iniciar sesión
        </h2>

        <input
          className="border p-2 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
        />

        <input
          type="password"
          className="border p-2 rounded"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-teal-600 text-white py-2 rounded hover:bg-teal-700 transition">
          Entrar
        </button>

        {/* ENLACE DE REGISTRO */}
        <div className="text-center mt-2 text-sm text-gray-600">
          ¿No tienes cuenta?{" "}
          <Link
            href="/register"
            className="text-teal-600 font-bold hover:underline"
          >
            Regístrate aquí
          </Link>
        </div>
      </form>
    </main>
  );
}
