"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminPacientesPage() {
  const router = useRouter();
  const [pets, setPets] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  // FETCH CONECTADO AL BACKEND
  const fetchPets = async (term: string = "") => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        `http://localhost:4000/api/mascotas/admin/all?search=${term}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.ok) {
        const data = await res.json();
        setPets(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-xl border shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            🏥 Gestión de Pacientes
          </h1>
          <p className="text-gray-500 text-sm">
            Busca historias clínicas o registra ingresos
          </p>
        </div>

        <div className="flex w-full md:w-auto gap-2">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar mascota..."
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchPets(searchTerm)}
            />
          </div>
          <Button
            onClick={() => fetchPets(searchTerm)}
            className="bg-teal-600 hover:bg-teal-700"
          >
            Buscar
          </Button>
        </div>
      </div>

      {/* LISTADO */}
      {loading ? (
        <div className="text-center py-10">Buscando...</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.length > 0 ? (
            pets.map((pet) => (
              <Card
                key={pet._id}
                className="cursor-pointer hover:shadow-lg transition"
                onClick={() => router.push(`/admin/pacientes/${pet._id}`)}
              >
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-xl">
                    🐶
                  </div>
                  <div>
                    <CardTitle className="text-lg">{pet.nombre}</CardTitle>
                    <p className="text-xs text-gray-500 uppercase">
                      {pet.raza}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    Dueño: {pet.duenio?.name}
                  </p>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-400">
              No se encontraron pacientes.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
