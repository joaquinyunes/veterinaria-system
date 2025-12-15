"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function MedicalEntryForm({
  petId,
  onSuccess,
}: {
  petId: string;
  onSuccess: () => void;
}) {
  const [loading, setLoading] = useState(false);

  // Estados del formulario
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [notes, setNotes] = useState("");
  const [type, setType] = useState("Consulta");
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const token = localStorage.getItem("token");

    // ⚠️ TRUCO IMPORTANTE: Usamos FormData para enviar archivos
    const formData = new FormData();
    formData.append("petId", petId);
    formData.append("diagnosis", diagnosis);
    formData.append("treatment", treatment);
    formData.append("notes", notes);
    formData.append("type", type);

    if (file) {
      formData.append("file", file); // Aquí va el archivo real
    }

    try {
      const res = await fetch("http://localhost:4000/api/medical", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          // ❌ NO agregues 'Content-Type': 'application/json' aquí,
          // el navegador lo pone solo cuando es FormData
        },
        body: formData,
      });

      if (res.ok) {
        alert("Historia guardada con éxito!");
        // Limpiamos
        setDiagnosis("");
        setTreatment("");
        setFile(null);
        onSuccess(); // Recargamos la lista
      } else {
        alert("Error al guardar");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-6 rounded-xl shadow border border-gray-100"
    >
      <h3 className="font-bold text-lg text-gray-800">Nueva Entrada Médica</h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Tipo</label>
          <Select onValueChange={setType} defaultValue="Consulta">
            <SelectTrigger>
              <SelectValue placeholder="Selecciona tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Consulta">Consulta</SelectItem>
              <SelectItem value="Vacuna">Vacuna</SelectItem>
              <SelectItem value="Cirugía">Cirugía</SelectItem>
              <SelectItem value="Estudio">Estudio / Análisis</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium">Diagnóstico</label>
          <Input
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            placeholder="Ej: Otitis, Vacuna Rabia..."
            required
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Tratamiento</label>
        <Textarea
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          placeholder="Ej: Amoxicilina cada 8hs por 5 días..."
          required
        />
      </div>

      <div>
        <label className="text-sm font-medium">Notas Adicionales</label>
        <Input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Observaciones privadas..."
        />
      </div>

      <div>
        <label className="text-sm font-medium">
          Adjuntar Archivo (Imagen/PDF)
        </label>
        <Input
          type="file"
          onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
          className="cursor-pointer"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-teal-600 hover:bg-teal-700"
      >
        {loading ? "Guardando..." : "Guardar en Historia Clínica"}
      </Button>
    </form>
  );
}
