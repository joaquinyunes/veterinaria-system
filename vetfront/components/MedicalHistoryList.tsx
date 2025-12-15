import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope, Syringe, FileText, Scissors } from "lucide-react";

// Función auxiliar para elegir el ícono según el tipo
const getIcon = (type: string) => {
  switch (type) {
    case "Vacuna":
      return <Syringe className="h-5 w-5 text-blue-500" />;
    case "Cirugía":
      return <Scissors className="h-5 w-5 text-red-500" />;
    case "Estudio":
      return <FileText className="h-5 w-5 text-yellow-500" />;
    default:
      return <Stethoscope className="h-5 w-5 text-teal-500" />;
  }
};

export function MedicalHistoryList({ history }: { history: any[] }) {
  // Si no hay historial o viene vacío, mostramos mensaje
  if (!history || history.length === 0) {
    return (
      <div className="text-gray-500 text-center py-10">
        No hay historia clínica aún.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {history.map((entry) => (
        <div
          key={entry._id}
          className="relative pl-8 border-l-2 border-gray-200"
        >
          {/* Bolita en la línea de tiempo */}
          <div className="absolute -left-[9px] top-0 bg-white border-2 border-teal-500 rounded-full p-1">
            {getIcon(entry.type)}
          </div>

          <Card className="mb-4 shadow-sm hover:shadow-md transition">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-lg font-bold text-gray-800">
                    {entry.diagnosis}
                  </CardTitle>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600 border">
                    {entry.type}
                  </span>
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(entry.date).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-teal-600 font-medium">
                {/* Asegúrate de que tu backend mande 'veterinarianId' poblado (populated) */}
                Vet: {entry.veterinarianId?.name || "Veterinario"}
              </p>
            </CardHeader>
            <CardContent>
              <div className="bg-slate-50 p-3 rounded-md text-sm text-gray-700 mb-2">
                <span className="font-bold block text-xs text-gray-400 uppercase mb-1">
                  Tratamiento
                </span>
                {entry.treatment}
              </div>
              {entry.notes && (
                <p className="text-sm text-gray-500 italic">"{entry.notes}"</p>
              )}

              {/* Si hay adjuntos (imágenes), las mostramos */}
              {entry.attachments && entry.attachments.length > 0 && (
                <div className="mt-3 pt-3 border-t">
                  <p className="text-xs font-bold text-gray-400 mb-2">
                    ADJUNTOS:
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {entry.attachments.map((url: string, index: number) => (
                      <a
                        key={index}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="block w-20 h-20 border rounded overflow-hidden hover:opacity-80 transition"
                      >
                        <img
                          src={url}
                          alt="Adjunto"
                          className="w-full h-full object-cover"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}
