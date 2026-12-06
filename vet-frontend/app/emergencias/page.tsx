"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EmergenciasPage() {
  const router = useRouter();

  const guias = [
    {
      emoji: "🍫",
      titulo: "Ingestión de Tóxicos",
      desc: "Chocolate, veneno, medicamentos.",
      accion: "NO inducir vómito sin permiso. Llevar envase.",
    },
    {
      emoji: "🚗",
      titulo: "Atropello / Trauma",
      desc: "Golpes fuertes, caídas.",
      accion: "Mover lo menos posible. Usar una tabla rígida.",
    },
    {
      emoji: "🦴",
      titulo: "Obstrucción / Ahogo",
      desc: "Tos fuerte, dificultad para respirar.",
      accion: "Abrir boca, intentar barrido con dedo si es visible.",
    },
    {
      emoji: "⚡",
      titulo: "Convulsiones",
      desc: "Movimientos involuntarios.",
      accion: "Alejar objetos, no tocar boca, cronometrar tiempo.",
    },
  ];

  return (
    <div className="min-h-screen bg-red-50 p-6 flex flex-col items-center">
      <div className="max-w-2xl w-full">
        {/* HEADER ROJO */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-red-600 uppercase tracking-wider animate-pulse">
            🆘 Zona de Emergencia
          </h1>
          <p className="text-red-800 font-medium mt-2">
            Mantén la calma. Si es grave, dirígete a la clínica.
          </p>
        </div>

        {/* BOTÓN DE LLAMADA GIGANTE */}
        <a
          href="tel:+123456789"
          className="block w-full bg-red-600 text-white text-center py-6 rounded-2xl shadow-xl hover:bg-red-700 transform hover:scale-105 transition-all mb-10 border-4 border-red-400"
        >
          <div className="text-3xl mb-1">📞</div>
          <div className="text-2xl font-bold">LLAMAR AL VETERINARIO</div>
          <div className="text-sm opacity-90">Atención 24hs</div>
        </a>

        {/* GUÍAS RÁPIDAS */}
        <div className="grid gap-4">
          {guias.map((g, i) => (
            <div
              key={i}
              className="bg-white p-5 rounded-xl border-l-8 border-red-500 shadow-sm flex items-start gap-4"
            >
              <div className="text-4xl">{g.emoji}</div>
              <div>
                <h3 className="text-lg font-bold text-gray-800">{g.titulo}</h3>
                <p className="text-sm text-gray-500">{g.desc}</p>
                <p className="text-red-600 font-bold text-sm mt-1">
                  ⚠️ {g.accion}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => router.back()}
          className="mt-8 w-full py-3 text-gray-500 hover:text-gray-800 underline"
        >
          Volver a zona segura
        </button>
      </div>
    </div>
  );
}
