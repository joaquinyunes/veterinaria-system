import Link from "next/link";

export default function VacunasPage() {
  return (
    <main className="bg-white text-gray-900">

      {/* HERO */}
      <section className="py-32 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-semibold">
            Vacunación en mascotas
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-gray-600">
            La vacunación es una de las herramientas más importantes para
            prevenir enfermedades graves y proteger la salud de perros y gatos
            a lo largo de toda su vida.
          </p>
        </div>
      </section>

      {/* IMPORTANCIA */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12">

          <div>
            <h3 className="text-xl font-medium">
              Prevención
            </h3>
            <p className="mt-3 text-gray-600">
              Las vacunas ayudan a prevenir enfermedades infecciosas
              potencialmente mortales o de alto impacto sanitario.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Salud pública
            </h3>
            <p className="mt-3 text-gray-600">
              Algunas enfermedades pueden transmitirse a humanos.
              Mantener el calendario al día protege a toda la comunidad.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Seguimiento veterinario
            </h3>
            <p className="mt-3 text-gray-600">
              La vacunación periódica permite detectar problemas de salud
              de forma temprana durante los controles.
            </p>
          </div>

        </div>
      </section>

      {/* CALENDARIO ORIENTATIVO */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-semibold mb-16">
            Calendario orientativo de vacunación
          </h2>

          <div className="space-y-20">

            {/* PERROS */}
            <div className="border-b border-gray-200 pb-20">
              <h3 className="text-2xl font-medium">
                Perros
              </h3>

              <ul className="mt-6 space-y-4 text-gray-700">
                <li><strong>45 días:</strong> Moquillo, Parvovirus</li>
                <li><strong>60 días:</strong> Refuerzo múltiple</li>
                <li><strong>90 días:</strong> Triple o séxtuple</li>
                <li><strong>120 días:</strong> Antirrábica</li>
                <li><strong>Anual:</strong> Refuerzos según indicación profesional</li>
              </ul>
            </div>

            {/* GATOS */}
            <div>
              <h3 className="text-2xl font-medium">
                Gatos
              </h3>

              <ul className="mt-6 space-y-4 text-gray-700">
                <li><strong>60 días:</strong> Triple felina</li>
                <li><strong>90 días:</strong> Refuerzo triple felina</li>
                <li><strong>120 días:</strong> Antirrábica</li>
                <li><strong>Anual:</strong> Refuerzos según estilo de vida</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* ACLARACIÓN PROFESIONAL */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">

          <h3 className="text-2xl font-medium">
            Información importante
          </h3>

          <p className="mt-6 max-w-3xl text-gray-700 text-lg">
            Los calendarios de vacunación pueden variar según la edad,
            el estado de salud, el entorno y la región. Esta información
            es orientativa y no reemplaza la consulta con un profesional veterinario.
          </p>

        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-32 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-semibold">
            ¿Querés saber si tu mascota tiene su vacunación al día?
          </h2>

          <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
            Nuestra evaluación inteligente puede ayudarte a revisar
            su situación general y orientarte sobre próximos pasos.
          </p>

          <Link href="/evaluar">
            <button className="mt-10 px-12 py-4 bg-white text-gray-900 font-medium hover:bg-gray-100 transition">
              Evaluar a mi mascota
            </button>
          </Link>

        </div>
      </section>

    </main>
  );
}
