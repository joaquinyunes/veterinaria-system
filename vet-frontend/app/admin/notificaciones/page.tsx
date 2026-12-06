"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminNotificacionesPage() {
  const router = useRouter();

  // Estados para el formulario
  const [clients, setClients] = useState<any[]>([]); // Lista de clientes
  const [selectedClient, setSelectedClient] = useState(""); // ID seleccionado
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // 1. Cargar la lista de clientes al entrar
  useEffect(() => {
    const fetchClients = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("http://localhost:4000/client/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setClients(data);
        }
      } catch (error) {
        console.error("Error cargando clientes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  // 2. Manejar el envío REAL
  const handleSend = async (e: any) => {
    e.preventDefault();
    if (!selectedClient) return alert("Por favor selecciona un destinatario");

    const token = localStorage.getItem("token");
    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:4000/client/notifications/admin/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            clientId: selectedClient,
            title: title,
            message: message,
          }),
        }
      );

      if (res.ok) {
        alert("✅ ¡Notificación enviada con éxito!");
        // Limpiar form
        setTitle("");
        setMessage("");
        setSelectedClient("");
      } else {
        alert("❌ Error al enviar");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="text-slate-400 hover:text-slate-600 mb-2"
          >
            ← Volver
          </button>
          <h1 className="text-3xl font-bold text-slate-800">
            Gestor de Avisos 📢
          </h1>
          <p className="text-slate-500">
            Envía notificaciones importantes a tus clientes.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Redactar Nuevo Aviso
          </h2>

          <form className="space-y-6" onSubmit={handleSend}>
            {/* SELECTOR DE CLIENTES (YA NO ES UN INPUT VACÍO) */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Destinatario
              </label>
              <select
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-white text-gray-700"
                value={selectedClient}
                onChange={(e) => setSelectedClient(e.target.value)}
                required
              >
                <option value="">-- Selecciona un cliente --</option>
                {loading ? (
                  <option disabled>Cargando clientes...</option>
                ) : (
                  clients.map((client) => (
                    <option key={client._id} value={client._id}>
                      {client.name} ({client.email})
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Título
              </label>
              <input
                type="text"
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-800"
                placeholder="Ej: Recordatorio de Vacunación"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Mensaje
              </label>
              <textarea
                className="w-full border p-3 rounded-lg h-32 focus:ring-2 focus:ring-orange-500 outline-none text-gray-800"
                placeholder="Escribe el mensaje para el cliente..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors w-full sm:w-auto"
            >
              Enviar Notificación
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
