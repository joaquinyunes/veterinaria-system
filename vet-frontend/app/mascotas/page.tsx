"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { MedicalHistoryList } from "@/components/MedicalHistoryList"; // El componente que creamos
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function PetDetailPage() {
  const { id } = useParams();
  const [pet, setPet] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      try {
        // 1. Cargar datos de la mascota
        const resPet = await fetch(`http://localhost:4000/api/mascotas/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const petData = await resPet.json();
        setPet(petData);

        // 2. Cargar historial médico (Lo nuevo Pro)
        const resHist = await fetch(`http://localhost:4000/api/medical/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (resHist.ok) {
          const histData = await resHist.json();
          setHistory(histData);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  if (loading)
    return <div className="p-10 text-center">Cargando perfil...</div>;
  if (!pet)
    return <div className="p-10 text-center">Mascota no encontrada</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/mascotas"
          className="text-teal-600 hover:underline mb-4 block"
        >
          ← Volver a mis mascotas
        </Link>

        <div className="grid md:grid-cols-3 gap-6">
          {/* COLUMNA IZQUIERDA: Tarjeta de la Mascota */}
          <div className="md:col-span-1 space-y-6">
            <Card className="border-t-4 border-teal-500 shadow-lg">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-teal-100 rounded-full mx-auto flex items-center justify-center text-4xl mb-2">
                  🐶
                </div>
                <CardTitle className="text-2xl">{pet.name}</CardTitle>
                <p className="text-gray-500">
                  {pet.breed} • {pet.age} años
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Peso</span>
                  <span className="font-bold">{pet.weight} kg</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Especie</span>
                  <span className="font-bold">{pet.species}</span>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  Editar Perfil
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* COLUMNA DERECHA: Historia Clínica (Timeline) */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              📂 Historia Clínica Digital
            </h2>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <MedicalHistoryList history={history} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
