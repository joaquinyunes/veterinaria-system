"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Importamos useRouter para navegar

export default function MascotasPage() {
  const router = useRouter(); // Inicializamos el router
  const [mascotas, setMascotas] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal + edición
  const [openModal, setOpenModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    nombre: "",
    edad: "",
    raza: "",
    peso: "",
    especie: "",
  });

  // RAZAS (Listas predefinidas para facilitar la carga)
  const perros = [
    "Labrador Retriever",
    "Golden Retriever",
    "Bulldog Francés",
    "Pastor Alemán",
    "Poodle",
    "Beagle",
    "Rottweiler",
    "Yorkshire Terrier",
    "Boxer",
    "Doberman",
    "Chihuahua",
    "Shih Tzu",
    "Border Collie",
    "Pug",
    "Schnauzer",
    "Husky Siberiano",
    "Dálmata",
    "Cocker Spaniel",
    "Bulldog Inglés",
    "Akita Inu",
  ];

  const gatos = [
    "Persa",
    "Maine Coon",
    "Siames",
    "Bengalí",
    "Siberiano",
    "British Shorthair",
    "Ragdoll",
    "Sphynx",
    "Angora Turco",
    "Azul Ruso",
  ];

  const razasDisponibles =
    form.especie === "Perro" ? perros : form.especie === "Gato" ? gatos : [];

  // 1. CARGAR MASCOTAS
  const loadMascotas = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:4000/mascotas", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setMascotas(data.mascotas || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMascotas();
  }, []);

  // Abrir modal (nuevo)
  const handleNew = () => {
    setEditingId(null);
    setForm({
      nombre: "",
      edad: "",
      raza: "",
      peso: "",
      especie: "",
    });
    setOpenModal(true);
  };

  // Abrir modal (editar)
  const handleEdit = (m: any) => {
    setEditingId(m._id);
    setForm({
      nombre: m.nombre,
      edad: m.edad,
      raza: m.raza,
      peso: m.peso,
      especie: m.especie,
    });
    setOpenModal(true);
  };

  // Guardar (POST o PUT)
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:4000/mascotas/${editingId}`
      : `http://localhost:4000/mascotas`;

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setOpenModal(false);
      loadMascotas();
    }
  };

  // Eliminar
  const handleDelete = async (m: any) => {
    if (!confirm(`¿Eliminar a ${m.nombre}?`)) return;

    const token = localStorage.getItem("token");

    await fetch(`http://localhost:4000/mascotas/${m._id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    loadMascotas();
  };

  if (loading)
    return <p className="p-10 text-center text-gray-700">Cargando...</p>;

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-800">
            Mis mascotas 🐾
          </h1>

          <button
            onClick={handleNew}
            className="bg-teal-600 text-white px-5 py-2 rounded-lg shadow hover:bg-teal-700 transform transition-all hover:scale-105"
          >
            + Registrar mascota
          </button>
        </div>

        {/* MODAL */}
        {openModal && (
          <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
            <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-xl animate-fade-in">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                {editingId ? "Editar mascota" : "Registrar mascota"}
              </h2>

              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  placeholder="Nombre"
                  className="border p-3 rounded-lg"
                  required
                />

                <input
                  type="number"
                  name="edad"
                  value={form.edad}
                  onChange={(e) => setForm({ ...form, edad: e.target.value })}
                  placeholder="Edad"
                  className="border p-3 rounded-lg"
                  required
                />

                <select
                  name="especie"
                  value={form.especie}
                  onChange={(e) =>
                    setForm({ ...form, especie: e.target.value, raza: "" })
                  }
                  className="border p-3 rounded-lg"
                  required
                >
                  <option value="">Seleccionar especie</option>
                  <option value="Perro">Perro</option>
                  <option value="Gato">Gato</option>
                </select>

                <select
                  name="raza"
                  value={form.raza}
                  disabled={!form.especie}
                  onChange={(e) => setForm({ ...form, raza: e.target.value })}
                  className="border p-3 rounded-lg"
                  required
                >
                  <option value="">Seleccionar raza</option>
                  {razasDisponibles.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>

                <input
                  type="number"
                  name="peso"
                  value={form.peso}
                  onChange={(e) => setForm({ ...form, peso: e.target.value })}
                  placeholder="Peso (kg)"
                  className="border p-3 rounded-lg"
                  required
                />

                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setOpenModal(false)}
                    className="px-4 py-2 bg-gray-300 rounded-lg"
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                  >
                    {editingId ? "Guardar cambios" : "Registrar"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* LISTA DE MASCOTAS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {mascotas.map((m: any) => (
            <div
              key={m._id}
              className="bg-white p-6 shadow-md rounded-2xl text-center hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
              // Si quisieras una página de detalle general, descomenta esto:
              // onClick={() => router.push(`/mascotas/${m._id}`)}
            >
              {/* Avatar */}
              <img
                src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${m.nombre}`}
                className="w-24 h-24 mx-auto rounded-full border-4 border-teal-500 shadow mb-4"
                alt={m.nombre}
              />

              <h2 className="text-xl font-bold text-gray-800">{m.nombre}</h2>
              <p className="text-gray-600">
                {m.especie} • {m.raza}
              </p>
              <p className="text-gray-500 text-sm mt-1">Edad: {m.edad} años</p>
              <p className="text-gray-500 text-sm">Peso: {m.peso} kg</p>

              {/* BOTONES DE ACCIÓN */}
              <div
                className="flex flex-wrap justify-center gap-2 mt-5"
                onClick={(e) => e.stopPropagation()}
              >
                {/* BOTÓN PESO */}
                <button
                  onClick={() => router.push(`/mascotas/${m._id}/peso`)}
                  className="text-teal-600 font-bold hover:bg-teal-50 px-3 py-1 rounded transition-colors flex items-center gap-1 border border-teal-100"
                  title="Ver historial de peso"
                >
                  ⚖️ Peso
                </button>

                {/* BOTÓN MEDICACIÓN */}
                <button
                  onClick={() => router.push(`/mascotas/${m._id}/medicacion`)}
                  className="text-indigo-600 font-bold hover:bg-indigo-50 px-3 py-1 rounded transition-colors flex items-center gap-1 border border-indigo-100"
                  title="Ver medicación"
                >
                  💊 Meds
                </button>

                {/* BOTÓN EDITAR */}
                <button
                  onClick={() => handleEdit(m)}
                  className="text-blue-600 font-semibold hover:underline px-2"
                >
                  Editar
                </button>

                {/* BOTÓN ELIMINAR */}
                <button
                  onClick={() => handleDelete(m)}
                  className="text-red-600 font-semibold hover:underline px-2"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
