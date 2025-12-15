"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function HistorialClinicoPage() {
  const router = useRouter();

  // DATOS CRUDOS DEL BACKEND
  const [fullHistory, setFullHistory] = useState<any[]>([]);

  // LISTA DE CLIENTES ÚNICOS (Calculada a partir del historial)
  const [uniqueClients, setUniqueClients] = useState<any[]>([]);
  const [filteredClients, setFilteredClients] = useState<any[]>([]);

  // ESTADOS DE INTERFAZ
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // CARGAR DATOS
  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem("token");
      if (!token) return router.push("/login");

      try {
        const res = await fetch(
          "http://localhost:4000/admin/clinical-history",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (res.ok) {
          const data = await res.json();
          setFullHistory(data);
          extractClients(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  // EXTRAER CLIENTES ÚNICOS DEL HISTORIAL
  const extractClients = (data: any[]) => {
    const clientsMap = new Map();

    data.forEach((record) => {
      const duenio = record.pet?.duenio;
      if (duenio && !clientsMap.has(duenio._id)) {
        clientsMap.set(duenio._id, duenio);
      }
    });

    const clientsArray = Array.from(clientsMap.values());
    setUniqueClients(clientsArray);
    setFilteredClients(clientsArray);
  };

  // FILTRAR CLIENTES (Buscador)
  useEffect(() => {
    if (searchTerm === "") {
      setFilteredClients(uniqueClients);
    } else {
      const lower = searchTerm.toLowerCase();
      setFilteredClients(
        uniqueClients.filter(
          (c) =>
            c.name.toLowerCase().includes(lower) ||
            c.email.toLowerCase().includes(lower)
        )
      );
    }
  }, [searchTerm, uniqueClients]);

  // OBTENER HISTORIAL DEL CLIENTE SELECCIONADO
  const selectedClientHistory = selectedClientId
    ? fullHistory.filter((h) => h.pet?.duenio?._id === selectedClientId)
    : [];

  // Datos del cliente seleccionado para el header
  const selectedClientData = uniqueClients.find(
    (c) => c._id === selectedClientId
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans flex flex-col h-screen overflow-hidden">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="bg-white px-4 py-2 rounded-lg text-gray-600 hover:shadow shadow-sm font-bold"
          >
            ← Volver
          </button>
          <h1 className="text-2xl font-bold text-gray-800">
            Historial Clínico por Cliente
          </h1>
        </div>
      </div>

      {/* CONTENEDOR PRINCIPAL (2 COLUMNAS) */}
      <div className="flex-1 flex gap-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
        {/* --- COLUMNA IZQUIERDA: LISTA DE CLIENTES --- */}
        <div className="w-1/3 border-r border-gray-100 flex flex-col bg-gray-50">
          <div className="p-4 border-b border-gray-200 bg-white">
            <input
              type="text"
              placeholder="Buscar cliente..."
              className="w-full bg-gray-100 border-none p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-200 transition"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {loading ? (
              <p className="text-center p-4 text-gray-400">Cargando...</p>
            ) : filteredClients.length === 0 ? (
              <p className="text-center p-4 text-gray-400">
                No se encontraron clientes.
              </p>
            ) : (
              filteredClients.map((client) => (
                <div
                  key={client._id}
                  onClick={() => setSelectedClientId(client._id)}
                  className={`p-4 rounded-xl cursor-pointer transition flex items-center gap-3 ${
                    selectedClientId === client._id
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-100"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                      selectedClientId === client._id
                        ? "bg-blue-500 text-white"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {client.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="overflow-hidden">
                    <h3 className="font-bold truncate">{client.name}</h3>
                    <p
                      className={`text-xs truncate ${
                        selectedClientId === client._id
                          ? "text-blue-200"
                          : "text-gray-400"
                      }`}
                    >
                      {client.email}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* --- COLUMNA DERECHA: HISTORIAL DEL USUARIO --- */}
        <div className="w-2/3 flex flex-col bg-white">
          {selectedClientId ? (
            <>
              {/* Header del Cliente */}
              <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {selectedClientData?.name}
                  </h2>
                  <p className="text-gray-500">{selectedClientData?.email}</p>
                </div>
                <div className="bg-white px-4 py-2 rounded-lg border text-sm font-bold text-blue-600 shadow-sm">
                  {selectedClientHistory.length} Visitas registradas
                </div>
              </div>

              {/* Timeline de Visitas */}
              <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-white">
                {selectedClientHistory.map((record, index) => (
                  <div
                    key={record._id}
                    className="relative pl-8 border-l-2 border-blue-100 last:border-0"
                  >
                    {/* Bolita de la línea de tiempo */}
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm"></div>

                    {/* Tarjeta de la visita */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">
                            {record.pet?.especie === "Gato" ? "🐱" : "🐶"}
                          </span>
                          <div>
                            <h3 className="text-lg font-bold text-gray-800">
                              {record.pet?.nombre}
                            </h3>
                            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">
                              {record.pet?.raza}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-gray-700">
                            {new Date(record.date).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-gray-400">
                            {new Date(record.date).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}{" "}
                            hs
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                          <p className="text-xs font-bold text-blue-600 uppercase mb-1">
                            Diagnóstico
                          </p>
                          <p className="text-gray-800 font-medium">
                            {record.diagnosis}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-bold text-gray-400 uppercase mb-1">
                              Síntomas
                            </p>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              {record.symptoms}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-gray-400 uppercase mb-1">
                              Tratamiento
                            </p>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              {record.treatmentNotes}
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                          <span>
                            Peso registrado: <b>{record.weight} kg</b>
                          </span>
                          <span>Atendido por: Dr/a. {record.vetName}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-300">
              <span className="text-6xl mb-4">👤</span>
              <p className="text-lg font-medium">
                Selecciona un cliente para ver su historial
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
