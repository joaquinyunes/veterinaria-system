"use client";
import { useEffect, useState, Suspense } from "react"; // Suspense es necesario para searchParams en Nextjs nuevo
import { useRouter, useSearchParams } from "next/navigation";

function NuevoDiagnosticoContent() {
  const router = useRouter();
  const searchParams = useSearchParams(); // Para leer la URL

  // Parámetros que vienen del botón "Atender"
  const paramPetId = searchParams.get("petId");
  const paramApptId = searchParams.get("appointmentId");

  const [allMascotas, setAllMascotas] = useState<any[]>([]);
  const [filteredMascotas, setFilteredMascotas] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const [selectedPetId, setSelectedPetId] = useState("");
  const [selectedPetData, setSelectedPetData] = useState<any>(null);

  const [formData, setFormData] = useState({
    weight: "",
    symptoms: "",
    diagnosis: "",
    treatmentNotes: "",
  });

  const [medsList, setMedsList] = useState<any[]>([]);
  const [newMed, setNewMed] = useState({ name: "", dosage: "", frequency: "" });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");

    fetch("http://localhost:4000/admin/patients-grouped", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setAllMascotas(data);
        setFilteredMascotas(data);

        // AUTO-SELECCIÓN: Si venimos desde el Dashboard con un ID
        if (paramPetId && data.length > 0) {
          const found = data.find((m: any) => m._id === paramPetId);
          if (found) {
            handleSelectPet(found);
          }
        }
      });
  }, [paramPetId]); // Se ejecuta si cambia el param

  // ... (useEffect del search filter igual que antes) ...
  useEffect(() => {
    if (searchTerm === "") {
      setFilteredMascotas(allMascotas);
      return;
    }
    const lowerTerm = searchTerm.toLowerCase();
    const filtradas = allMascotas.filter((m) => {
      const nombreMascota = m.nombre.toLowerCase();
      const nombreDuenio = m.duenio?.name.toLowerCase() || "";
      return (
        nombreMascota.includes(lowerTerm) || nombreDuenio.includes(lowerTerm)
      );
    });
    setFilteredMascotas(filtradas);
  }, [searchTerm, allMascotas]);

  const handleSelectPet = (mascota: any) => {
    setSelectedPetId(mascota._id);
    setSelectedPetData(mascota);
    setSearchTerm("");
    setShowDropdown(false);
  };

  const addMedToList = () => {
    if (!newMed.name || !newMed.dosage) return alert("Completa nombre y dosis");
    setMedsList([...medsList, { ...newMed, id: Date.now() }]);
    setNewMed({ name: "", dosage: "", frequency: "" });
  };

  const removeMedFromList = (id: number) => {
    setMedsList(medsList.filter((m) => m.id !== id));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!selectedPetId) return alert("Selecciona una mascota");
    const token = localStorage.getItem("token");

    let listaFinal = [...medsList];
    if (newMed.name && newMed.dosage) {
      listaFinal.push({
        id: Date.now(),
        name: newMed.name,
        dosage: newMed.dosage,
        frequency: newMed.frequency || 8,
      });
    }

    const payload = {
      petId: selectedPetId,
      appointmentId: paramApptId || null, // <--- ENVIAMOS EL ID DEL TURNO
      weight: Number(formData.weight),
      symptoms: formData.symptoms,
      diagnosis: formData.diagnosis,
      treatmentNotes: formData.treatmentNotes,
      medications: listaFinal,
    };

    try {
      const res = await fetch("http://localhost:4000/api/diagnosis", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        alert("✅ Atención finalizada. Agenda actualizada.");
        router.push("/admin/dashboard");
      } else {
        alert("Error al guardar.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // ... (El return es IDÉNTICO al anterior, solo cambia la exportación final) ...
  return (
    <div className="min-h-screen bg-gray-900 p-6 flex justify-center font-sans">
      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[90vh]">
        <div className="bg-slate-900 p-6 text-white flex justify-between items-center border-b border-slate-800">
          <h1 className="text-2xl font-bold">
            {paramApptId
              ? "Atendiendo Paciente (Turno Activo)"
              : "Nuevo Diagnóstico"}
          </h1>
          <button
            onClick={() => router.back()}
            className="text-slate-400 hover:text-white flex items-center gap-2"
          >
            ✕ Cerrar
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* ... (Copia el resto del JSX de tu archivo anterior aquí, es igual) ... */}

          {/* --- COLUMNA IZQUIERDA: BUSCADOR --- */}
          <div className="md:col-span-4 space-y-6 border-r pr-6 border-gray-100">
            <div className="relative">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                🔍 Buscar Paciente
              </label>
              <input
                type="text"
                placeholder="Dueño o mascota..."
                className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-blue-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              />
              {showDropdown && filteredMascotas.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl max-h-80 overflow-y-auto z-20">
                  {filteredMascotas.map((m) => (
                    <div
                      key={m._id}
                      onClick={() => handleSelectPet(m)}
                      className="p-4 hover:bg-blue-50 cursor-pointer border-b flex justify-between"
                    >
                      <p className="font-bold text-slate-800">
                        {m.nombre}{" "}
                        <span className="text-xs text-slate-500">
                          ({m.especie})
                        </span>
                      </p>
                      <p className="text-xs text-blue-600 font-bold">
                        {m.duenio?.name}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {selectedPetData ? (
              <div className="bg-blue-50 p-6 rounded-2xl border-2 border-blue-100 text-center">
                <h3 className="font-extrabold text-2xl text-blue-900">
                  {selectedPetData.nombre}
                </h3>
                <p className="text-blue-600 font-medium">
                  {selectedPetData.raza}
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  Dueño: {selectedPetData.duenio?.name}
                </p>
              </div>
            ) : (
              <div className="h-64 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center text-gray-400">
                Selecciona paciente
              </div>
            )}
          </div>

          {/* --- COLUMNA DERECHA: FORMULARIO --- */}
          <form onSubmit={handleSubmit} className="md:col-span-8 space-y-6">
            <div
              className={
                !selectedPetId ? "opacity-30 pointer-events-none grayscale" : ""
              }
            >
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="font-bold text-sm text-slate-600 mb-2 block">
                    Peso Actual (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    className="w-full border-2 border-gray-200 p-3 rounded-xl"
                    placeholder="0.0"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({ ...formData, weight: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="font-bold text-sm text-slate-600 mb-2 block">
                    Diagnóstico
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full border-2 border-gray-200 p-3 rounded-xl"
                    value={formData.diagnosis}
                    onChange={(e) =>
                      setFormData({ ...formData, diagnosis: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-sm text-slate-600 mb-2 block">
                  Síntomas
                </label>
                <textarea
                  required
                  className="w-full border-2 border-gray-200 p-3 rounded-xl h-24 resize-none"
                  value={formData.symptoms}
                  onChange={(e) =>
                    setFormData({ ...formData, symptoms: e.target.value })
                  }
                ></textarea>
              </div>

              <div>
                <label className="font-bold text-sm text-slate-600 mb-2 block">
                  Tratamiento
                </label>
                <textarea
                  required
                  className="w-full border-2 border-gray-200 p-3 rounded-xl h-24 resize-none"
                  value={formData.treatmentNotes}
                  onChange={(e) =>
                    setFormData({ ...formData, treatmentNotes: e.target.value })
                  }
                ></textarea>
              </div>

              <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                <label className="font-bold text-orange-800 block mb-4">
                  💊 Recetar Medicación
                </label>
                <div className="flex gap-3 mb-4">
                  <input
                    placeholder="Nombre"
                    className="border p-3 rounded-lg w-1/3 text-sm"
                    value={newMed.name}
                    onChange={(e) =>
                      setNewMed({ ...newMed, name: e.target.value })
                    }
                  />
                  <input
                    placeholder="Dosis"
                    className="border p-3 rounded-lg w-1/3 text-sm"
                    value={newMed.dosage}
                    onChange={(e) =>
                      setNewMed({ ...newMed, dosage: e.target.value })
                    }
                  />
                  <input
                    placeholder="Hs"
                    type="number"
                    className="border p-3 rounded-lg w-1/6 text-sm"
                    value={newMed.frequency}
                    onChange={(e) =>
                      setNewMed({ ...newMed, frequency: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    onClick={addMedToList}
                    className="bg-orange-500 text-white rounded-lg px-4 font-bold text-xl"
                  >
                    +
                  </button>
                </div>
                {medsList.length > 0 && (
                  <div className="space-y-2 bg-white p-3 rounded-xl border border-orange-100">
                    {medsList.map((m) => (
                      <div
                        key={m.id}
                        className="flex justify-between items-center text-sm p-2 hover:bg-gray-50 rounded-lg"
                      >
                        <span>
                          <b>{m.name}</b> - {m.dosage} (cada {m.frequency}hs)
                        </span>
                        <button
                          type="button"
                          onClick={() => removeMedFromList(m.id)}
                          className="text-red-400 font-bold px-2"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button className="bg-slate-800 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-700 transition shadow-xl">
                  {paramApptId
                    ? "Finalizar Atención"
                    : "Guardar Historia Clínica"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function NuevoDiagnosticoPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <NuevoDiagnosticoContent />
    </Suspense>
  );
}
