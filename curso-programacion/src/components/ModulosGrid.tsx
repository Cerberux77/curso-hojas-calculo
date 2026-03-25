import {
  Monitor,
  Table2,
  Cpu,
  Code2,
  BrainCircuit,
} from "lucide-react";

const MODULOS = [
  {
    id: "M0",
    icono: Monitor,
    titulo: "Supervivencia Digital",
    descripcion:
      "Sistema Operativo, atajos de teclado y gestión eficiente de archivos. La base que todo profesional necesita.",
    semanas: "Sem 1",
    gradientBorder: "from-gray-600/40 via-gray-700/20 to-transparent",
    glow: "rgba(156,163,175,0.08)",
    tag: "text-gray-400 bg-gray-800/80 border-gray-700/50",
  },
  {
    id: "M1",
    icono: Table2,
    titulo: "Hojas de Cálculo",
    descripcion:
      "Celdas, fórmulas vitales (SUMA, SI, BUSCARV), referencias absolutas y lógica aplicada a datos reales.",
    semanas: "Sem 2–5",
    gradientBorder: "from-orange-500/40 via-orange-500/10 to-transparent",
    glow: "rgba(249,115,22,0.10)",
    tag: "text-orange-400 bg-orange-500/10 border-orange-500/25",
  },
  {
    id: "M2",
    icono: Cpu,
    titulo: "Automatización",
    descripcion:
      "Grabación de Macros y Google Apps Script. De la fórmula repetitiva al script que lo hace todo con un clic.",
    semanas: "Sem 6–10",
    gradientBorder: "from-amber-500/40 via-amber-500/10 to-transparent",
    glow: "rgba(245,158,11,0.10)",
    tag: "text-amber-400 bg-amber-500/10 border-amber-500/25",
  },
  {
    id: "M3",
    icono: Code2,
    titulo: "Python & Pandas",
    descripcion:
      "Introducción a Google Colab, Python y Pandas para análisis y limpieza de datos orientados a IA.",
    semanas: "Sem 11–13",
    gradientBorder: "from-orange-400/40 via-red-500/10 to-transparent",
    glow: "rgba(251,146,60,0.10)",
    tag: "text-orange-300 bg-orange-400/10 border-orange-400/25",
  },
  {
    id: "M4",
    icono: BrainCircuit,
    titulo: "Proyecto Final",
    descripcion:
      "Integración de bases de datos limpias que alimentarán el modelo de Inteligencia Artificial de la clase avanzada.",
    semanas: "Sem 14–16",
    gradientBorder: "from-yellow-500/40 via-amber-400/10 to-transparent",
    glow: "rgba(234,179,8,0.10)",
    tag: "text-yellow-400 bg-yellow-500/10 border-yellow-500/25",
  },
];

export default function ModulosGrid() {
  return (
    <section id="modulos" className="relative py-24 max-w-6xl mx-auto px-6">

      {/* Orbe decorativo de sección */}
      <div
        className="absolute top-0 right-0 w-96 h-96 -z-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top right, rgba(249,115,22,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Header */}
      <div className="mb-14 animate-fade-up">
        <p className="text-orange-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
          Contenido del Curso
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
          Cuatro módulos,<br />
          <span className="gradient-text">un objetivo.</span>
        </h2>
        <p className="text-gray-400 max-w-xl text-lg">
          Desde encender la computadora con eficiencia hasta preparar datos para un modelo de IA.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MODULOS.map((mod, i) => {
          const Icono = mod.icono;
          return (
            <div
              key={mod.id}
              className={`card-hover glass rounded-2xl p-6 flex flex-col gap-5 relative overflow-hidden animate-fade-up`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Glow interno al hover (decoración) */}
              <div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{
                  background: `radial-gradient(ellipse at top left, ${mod.glow} 0%, transparent 60%)`,
                }}
              />

              {/* Borde gradiente superior */}
              <div
                className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${mod.gradientBorder}`}
              />

              {/* Header de la tarjeta */}
              <div className="flex items-start justify-between relative">
                <div
                  className="p-3 rounded-xl border border-white/10"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                >
                  <Icono size={20} className="text-white" />
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full border ${mod.tag}`}
                >
                  {mod.id}
                </span>
              </div>

              {/* Contenido */}
              <div className="relative">
                <h3 className="text-white font-bold text-lg mb-2">{mod.titulo}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{mod.descripcion}</p>
              </div>

              {/* Footer */}
              <div className="relative mt-auto flex items-center justify-between">
                <span className="text-xs text-gray-600 font-medium">{mod.semanas}</span>
                <div className="w-8 h-px bg-gradient-to-r from-orange-500/50 to-transparent" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
