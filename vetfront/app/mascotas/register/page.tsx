"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegistrarMascotaPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    nombre: "",
    edad: "",
    raza: "",
    peso: "",
    especie: "",
  });

  const perros = [
    "Labrador Retriever", "Golden Retriever", "Bulldog Francés", "Pastor Alemán",
    "Poodle", "Beagle", "Rottweiler", "Yorkshire Terrier", "Boxer",
    "Doberman", "Chihuahua", "Shih Tzu", "Border Collie", "Pug",
    "Schnauzer", "Husky Siberiano", "Dálmata", "Cocker Spaniel",
    "Bulldog Inglés", "Akita Inu"
  ];

  const gatos = [
    "Persa", "Maine Coon", "Siames", "Bengalí", "Siberiano",
    "British Shorthair", "Ragdoll", "Sphynx", "Angora Turco",
    "Azul Ruso"
  ];

  const razasDisponibles =
    form.especie === "Perro"
      ? perros
      : form.especie === "Gato"
      ? gatos
      : [];

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:4000/mascotas/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/mascotas");
      } else {
        alert(data.message || "Error registrando mascota");
      }
    } catch (error) {
      alert("Error conectando con el servidor");
    }
  };

  return (
    <div className="flex justify-center items-center py-16 bg-gray-50 min-h-screen">
      <div className="bg-white shadow-lg p-10 rounded-xl w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Registrar mascota
        </h2>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={form.nombre}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="edad"
            placeholder="Edad"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={form.edad}
            onChange={handleChange}
            required
          />

          {/* ESPECIE */}
          <select
            name="especie"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={form.especie}
            onChange={(e) => {
              setForm({ ...form, especie: e.target.value, raza: "" });
            }}
            required
          >
            <option value="">Seleccionar especie</option>
            <option value="Perro">Perro</option>
            <option value="Gato">Gato</option>
          </select>

          {/* RAZA DINÁMICA */}
          <select
            name="raza"
            className={`border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
              !form.especie ? "bg-gray-100 cursor-not-allowed" : ""
            }`}
            value={form.raza}
            onChange={handleChange}
            disabled={!form.especie}
            required
          >
            <option value="">Seleccionar raza</option>
            {razasDisponibles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="peso"
            placeholder="Peso (kg)"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={form.peso}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold transition-all"
          >
            Registrar Mascota
          </button>
        </form>
      </div>
    </div>
  );
}
