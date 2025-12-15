import Link from "next/link";

export default function ArticulosPage() {
  return (
    <main className="bg-gray-50">

      {/* HEADER */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-semibold text-gray-900">
            Artículos y guías para el cuidado de tu mascota
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl">
            Información confiable basada en conocimiento veterinario para ayudarte
            a tomar mejores decisiones sobre la salud y el bienestar de tu mascota.
          </p>
        </div>
      </section>

      {/* LISTADO DE ARTÍCULOS */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-16">

          {/* ARTÍCULO 1 */}
          <article className="grid md:grid-cols-2 gap-10 items-center bg-white shadow-sm border border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1558788353-f76d92427f16?q=80&w=1200"
              alt="Perro con fiebre"
              className="w-full h-80 object-cover"
            />

            <div className="p-10">
              <span className="text-sm uppercase tracking-wide text-teal-700 font-medium">
                Salud
              </span>

              <h2 className="mt-3 text-2xl font-semibold text-gray-900">
                ¿Cómo saber si mi mascota tiene fiebre?
              </h2>

              <p className="mt-4 text-gray-600">
                La fiebre puede ser un signo temprano de infección u otros problemas
                de salud. Conocé qué síntomas observar y cuándo es importante consultar
                a un veterinario.
              </p>

              {/* SABÍAS QUE */}
              <div className="mt-6 bg-teal-50 p-4 border-l-4 border-teal-600">
                <p className="text-sm text-gray-700">
                  <strong>¿Sabías que?</strong> La temperatura normal de un perro
                  oscila entre 38 °C y 39 °C, mientras que en gatos suele ser
                  ligeramente más alta.
                </p>
              </div>

              <Link href="/articulos">
                <span className="inline-block mt-6 text-teal-700 font-medium hover:underline">
                  Leer artículo completo →
                </span>
              </Link>
            </div>
          </article>

          {/* ARTÍCULO 2 */}
          <article className="grid md:grid-cols-2 gap-10 items-center bg-white shadow-sm border border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200"
              alt="Veterinaria"
              className="w-full h-80 object-cover"
            />

            <div className="p-10">
              <span className="text-sm uppercase tracking-wide text-teal-700 font-medium">
                Emergencias
              </span>

              <h2 className="mt-3 text-2xl font-semibold text-gray-900">
                ¿Cuándo es urgente ir al veterinario?
              </h2>

              <p className="mt-4 text-gray-600">
                Algunas señales no deben ignorarse. Identificá los síntomas que
                requieren atención veterinaria inmediata.
              </p>

              <div className="mt-6 bg-teal-50 p-4 border-l-4 border-teal-600">
                <p className="text-sm text-gray-700">
                  <strong>¿Sabías que?</strong> La dificultad para respirar,
                  convulsiones o sangrados abundantes son siempre motivo de urgencia,
                  incluso si aparecen de forma repentina.
                </p>
              </div>

              <Link href="/articulos">
                <span className="inline-block mt-6 text-teal-700 font-medium hover:underline">
                  Leer artículo completo →
                </span>
              </Link>
            </div>
          </article>

          {/* ARTÍCULO 3 */}
          <article className="grid md:grid-cols-2 gap-10 items-center bg-white shadow-sm border border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=1200"
              alt="Alimentos peligrosos"
              className="w-full h-80 object-cover"
            />

            <div className="p-10">
              <span className="text-sm uppercase tracking-wide text-teal-700 font-medium">
                Nutrición
              </span>

              <h2 className="mt-3 text-2xl font-semibold text-gray-900">
                Alimentos peligrosos para perros y gatos
              </h2>

              <p className="mt-4 text-gray-600">
                Algunos alimentos comunes pueden ser altamente tóxicos para las
                mascotas. Conocé cuáles evitar y por qué.
              </p>

              <div className="mt-6 bg-teal-50 p-4 border-l-4 border-teal-600">
                <p className="text-sm text-gray-700">
                  <strong>¿Sabías que?</strong> El chocolate, la cebolla y las uvas
                  pueden provocar desde problemas digestivos hasta fallas orgánicas
                  graves.
                </p>
              </div>

              <Link href="/articulos">
                <span className="inline-block mt-6 text-teal-700 font-medium hover:underline">
                  Leer artículo completo →
                </span>
              </Link>
            </div>
          </article>

        </div>
      </section>

      {/* CTA SUAVE A IA */}
      <section className="py-20 bg-gray-100 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-semibold text-gray-900">
            ¿Tenés dudas sobre la salud de tu mascota?
          </h3>
          <p className="mt-3 text-gray-600">
            Nuestra evaluación inteligente puede orientarte en segundos.
          </p>

          <Link href="/evaluacionIA">
            <button className="mt-6 px-8 py-3 bg-teal-700 text-white font-medium hover:bg-teal-800 transition">
              Evaluar con IA
            </button>
          </Link>
        </div>
      </section>

    </main>
  );
}
