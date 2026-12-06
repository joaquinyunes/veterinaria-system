import Link from "next/link";

export default function RazasPage() {
  return (
    <main className="bg-white text-gray-900">

      {/* HERO */}
      <section className="py-32 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-semibold">
            Razas de mascotas
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-gray-600">
            Conocer la raza de una mascota permite comprender mejor su
            comportamiento, necesidades físicas y posibles predisposiciones
            a ciertas condiciones de salud.
          </p>
        </div>
      </section>

      {/* BLOQUE EDUCATIVO */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12">

          <div>
            <h3 className="text-xl font-medium">
              Características físicas
            </h3>
            <p className="mt-3 text-gray-600">
              El tamaño, peso y conformación corporal influyen directamente
              en la movilidad, el ejercicio recomendado y la alimentación.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Comportamiento
            </h3>
            <p className="mt-3 text-gray-600">
              Cada raza presenta tendencias conductuales propias que impactan
              en la convivencia, el entrenamiento y la socialización.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Salud y prevención
            </h3>
            <p className="mt-3 text-gray-600">
              Algunas razas poseen mayor predisposición genética a
              enfermedades específicas que requieren controles periódicos.
            </p>
          </div>

        </div>
      </section>

      {/* LISTADO DE RAZAS */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-semibold mb-16">
            Razas más consultadas
          </h2>

          <div className="space-y-20">

            {/* RAZA */}
            <div className="grid md:grid-cols-2 gap-14 items-start border-b border-gray-200 pb-20">
              <div>
                <h3 className="text-2xl font-medium">
                  Labrador Retriever
                </h3>

                <p className="mt-5 text-gray-600">
                  Raza de gran tamaño, reconocida por su carácter sociable,
                  inteligencia y alta energía. Es ideal para familias activas
                  y requiere ejercicio físico regular para mantener una
                  buena condición corporal.
                </p>

                <ul className="mt-6 space-y-2 text-gray-700">
                  <li><strong>Tamaño:</strong> Grande</li>
                  <li><strong>Nivel de actividad:</strong> Alto</li>
                  <li><strong>Esperanza de vida:</strong> 10 a 12 años</li>
                  <li><strong>Cuidados frecuentes:</strong> control de peso, articulaciones</li>
                </ul>
              </div>

              <div className="h-72 bg-gray-200 flex items-center justify-center text-gray-500">
                Imagen ilustrativa
              </div>
            </div>

            {/* RAZA */}
            <div className="grid md:grid-cols-2 gap-14 items-start border-b border-gray-200 pb-20">
              <div>
                <h3 className="text-2xl font-medium">
                  Bulldog Francés
                </h3>

                <p className="mt-5 text-gray-600">
                  Raza pequeña de temperamento tranquilo y afectuoso.
                  Debido a su conformación braquicéfala, requiere especial
                  atención respiratoria y cuidados frente a temperaturas elevadas.
                </p>

                <ul className="mt-6 space-y-2 text-gray-700">
                  <li><strong>Tamaño:</strong> Pequeño</li>
                  <li><strong>Nivel de actividad:</strong> Moderado</li>
                  <li><strong>Esperanza de vida:</strong> 10 a 14 años</li>
                  <li><strong>Cuidados frecuentes:</strong> respiración, calor</li>
                </ul>
              </div>

              <div className="h-72 bg-gray-200 flex items-center justify-center text-gray-500">
                Imagen ilustrativa
              </div>
            </div>

            {/* RAZA */}
            <div className="grid md:grid-cols-2 gap-14 items-start">
              <div>
                <h3 className="text-2xl font-medium">
                  Gato Siamés
                </h3>

                <p className="mt-5 text-gray-600">
                  Raza felina muy sociable, comunicativa y activa.
                  Establece vínculos estrechos con sus cuidadores y
                  necesita estimulación mental constante.
                </p>

                <ul className="mt-6 space-y-2 text-gray-700">
                  <li><strong>Tamaño:</strong> Mediano</li>
                  <li><strong>Nivel de actividad:</strong> Alto</li>
                  <li><strong>Esperanza de vida:</strong> 12 a 15 años</li>
                  <li><strong>Cuidados frecuentes:</strong> estrés, enriquecimiento ambiental</li>
                </ul>
              </div>

              <div className="h-72 bg-gray-200 flex items-center justify-center text-gray-500">
                Imagen ilustrativa
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-32 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-semibold">
            ¿Querés saber si tu mascota se encuentra dentro de los parámetros esperados para su raza?
          </h2>

          <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
            Nuestra evaluación inteligente analiza edad, hábitos y características
            generales para brindarte una orientación personalizada.
          </p>

          <Link href="/evaluar">
            <button className="mt-10 px-12 py-4 bg-white text-gray-900 font-medium hover:bg-gray-100 transition">
              Evaluar la salud de mi mascota
            </button>
          </Link>

        </div>
      </section>

    </main>
  );
}
