import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* parte arriba */}
      <section
        className="relative w-full h-[520px] flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507149833265-60c372daea22?q=80&w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gray-900/50" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <h1 className="text-5xl font-semibold text-white leading-tight max-w-2xl">
            Cuidamos la salud de tu mascota con tecnología inteligente
          </h1>

          <p className="text-lg mt-5 text-gray-200 max-w-xl">
            Diagnóstico asistido por IA, información confiable y herramientas
            modernas para dueños responsables.
          </p>

          <Link href="/evaluar">
            <button className="mt-8 px-8 py-3 bg-white text-teal-700 border border-gray-200 hover:bg-gray-100 transition shadow-sm text-lg font-medium">
              Evaluar mi mascota
            </button>
          </Link>
        </div>
      </section>

      {/* mision  */}
      <section className="py-28 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <img
            src="https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200"
            className="w-full h-80 object-cover shadow-lg"
          />

          <div>
            <h2 className="text-3xl font-semibold text-gray-900">
              Nuestra misión
            </h2>
            <p className="text-gray-700 text-lg mt-4 leading-relaxed">
              Brindar herramientas profesionales basadas en inteligencia
              artificial para cuidar la salud de tu mascota con precisión,
              simplicidad y confianza.
            </p>
          </div>

        </div>
      </section>

      {/* Arts tarjeta prof */}
      <section className="py-28 bg-gray-50">
  <div className="max-w-6xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
      Consejos y guías para el cuidado de tu mascota
    </h2>

    <div className="space-y-10">

      {[
        {
          title: "¿Cómo saber si mi mascota tiene fiebre?",
          text: "Aprendé los síntomas más frecuentes y cuándo preocuparte.",
          img: "https://images.unsplash.com/photo-1558788353-f76d92427f16?q=80&w=1600",
          tag: "Salud"
        },
        {
          title: "Cuándo es urgente ir al veterinario",
          text: "Guía práctica para identificar señales críticas.",
          img: "https://images.unsplash.com/photo-1507149833265-60c372daea22?q=80&w=1600",
          tag: "Emergencias"
        },
        {
          title: "Alimentos peligrosos para perros y gatos",
          text: "Lista de comidas comunes que pueden causar daño serio.",
          img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1600",
          tag: "Nutrición"
        }
      ].map((art, idx) => (
        <div
          key={idx}
          className="grid grid-cols-1 md:grid-cols-3 bg-white border border-gray-200 shadow-md hover:shadow-xl transition group"
        >
          {/* Imagen */}
          <div className="h-60 md:h-full overflow-hidden">
            <img
              src={art.img}
              alt={art.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          </div>

          {/* Texto */}
          <div className="col-span-2 p-8 flex flex-col justify-center">
            <span className="text-sm uppercase tracking-wide text-teal-600 font-semibold">
              {art.tag}
            </span>

            <h3 className="text-3xl font-semibold text-gray-900 mt-2 group-hover:text-teal-700 transition">
              {art.title}
            </h3>

            <p className="text-gray-600 mt-3 text-lg">
              {art.text}
            </p>

            <Link href="/articulos">
              <span className="text-teal-700 font-semibold inline-block mt-5 hover:underline">
                Leer más →
              </span>
            </Link>
          </div>
        </div>
      ))}

    </div>

  </div>
</section>


      {/* eval */}
      <section
        className="py-28 px-6 text-center text-white"
        style={{
          background:
            "linear-gradient(135deg, #0E9E8F, #0B8578)",
        }}
      >
        <h2 className="text-4xl font-semibold">
          Evaluá la salud de tu mascota con IA
        </h2>

        <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
          Resultados en segundos. Basado en cientos de casos reales y análisis veterinarios.
        </p>

        <Link href="/evaluar">
          <button className="mt-8 px-10 py-3 bg-white text-teal-700 border border-gray-200 hover:bg-gray-100 transition shadow-sm text-lg font-medium">
            Evaluar ahora
          </button>
        </Link>
      </section>
      {/* PREVIEW RAZAS – ESTILO EDITORIAL */}
<section className="py-32 bg-white border-t border-gray-200">
  <div className="max-w-6xl mx-auto px-6">

    {/* TÍTULO */}
    <div className="max-w-3xl">
      <h2 className="text-3xl font-semibold text-gray-900">
        Razas y cuidados según el perfil de tu mascota
      </h2>
      <p className="mt-4 text-lg text-gray-600">
        Cada raza presenta necesidades específicas en cuanto a salud,
        comportamiento y actividad física. Conocerlas es fundamental
        para una tenencia responsable.
      </p>
    </div>

    {/* BLOQUES */}
    <div className="mt-20 space-y-16">

      {/* ITEM */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="h-72 bg-gray-200 flex items-center justify-center text-gray-500">
          Imagen
        </div>
        <div>
          <h3 className="text-2xl font-medium text-gray-900">
            Labrador Retriever
          </h3>
          <p className="mt-4 text-gray-600 max-w-xl">
            Raza activa y sociable, ideal para familias. Requiere
            ejercicio diario y control de peso para prevenir
            problemas articulares.
          </p>
        </div>
      </div>

      {/* ITEM */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="h-72 bg-gray-200 flex items-center justify-center text-gray-500 md:order-2">
          Imagen
        </div>
        <div>
          <h3 className="text-2xl font-medium text-gray-900">
            Bulldog Francés
          </h3>
          <p className="mt-4 text-gray-600 max-w-xl">
            De temperamento tranquilo y afectuoso. Necesita
            cuidados respiratorios específicos y evitar
            la exposición prolongada al calor.
          </p>
        </div>
      </div>

      {/* ITEM */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="h-72 bg-gray-200 flex items-center justify-center text-gray-500">
          Imagen
        </div>
        <div>
          <h3 className="text-2xl font-medium text-gray-900">
            Gato Siamés
          </h3>
          <p className="mt-4 text-gray-600 max-w-xl">
            Raza felina muy sociable y vocal. Requiere
            estimulación mental constante y fuerte vínculo
            con sus cuidadores.
          </p>
        </div>
      </div>

    </div>

    {/* CTA */}
    <div className="mt-24 flex flex-col md:flex-row gap-6 items-center">
      <a
        href="/razas"
        className="inline-block px-12 py-4 bg-teal-700 text-white font-medium hover:bg-teal-800 transition"
      >
        Ver todas las razas
      </a>

      <a
        href="/evaluar"
        className="text-teal-700 font-medium hover:underline"
      >
        Evaluar la salud de mi mascota
      </a>
    </div>

  </div>
</section>
      
      {/* footer */}
      <footer className="bg-teal-900 text-teal-100 pt-16 pb-10 border-t border-teal-800">

  <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

    
    <div>
      <h3 className="text-xl font-semibold text-white">VetCare</h3>
      <p className="mt-4 text-gray-400 leading-relaxed">
        Plataforma inteligente para evaluar y mejorar la salud de tu mascota.
        Tecnología moderna al servicio del bienestar animal.
      </p>
    </div>

    
    <div>
      <h4 className="text-lg font-semibold text-white">Navegación</h4>
      <ul className="mt-4 space-y-2">
        <li><a href="/" className="hover:text-white transition">Inicio</a></li>
        <li><a href="/articulos" className="hover:text-white transition">Artículos</a></li>
        <li><a href="/mascotas" className="hover:text-white transition">Mis mascotas</a></li>
        <li><a href="/turnos" className="hover:text-white transition">Turnos</a></li>
      </ul>
    </div>

  
    <div>
      <h4 className="text-lg font-semibold text-white">Recursos</h4>
      <ul className="mt-4 space-y-2">
        <li><a href="/vacunas" className="hover:text-white transition">Guía de vacunas</a></li>
        <li><a href="/razas" className="hover:text-white transition">Razas y cuidados</a></li>
        <li><a href="/evaluar" className="hover:text-white transition">Evaluación IA</a></li>
        <li><a href="/soporte" className="hover:text-white transition">Soporte</a></li>
      </ul>
    </div>

    
    <div>
      <h4 className="text-lg font-semibold text-white">Contacto</h4>
      <ul className="mt-4 space-y-2">
        <li className="text-gray-400">vetcare.contacto@gmail.com</li>
        <li className="text-gray-400">Lun–Vie 9:00 a 18:00</li>
        <li className="text-gray-400">Soporte técnico y consultas</li>
      </ul>
    </div>

  </div>

  
  <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm">
    © {new Date().getFullYear()} VetCare — Todos los derechos reservados.
  </div>
</footer>
    </main>
  );
}
