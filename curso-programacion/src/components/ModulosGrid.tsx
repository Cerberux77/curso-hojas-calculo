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
    color: "from-gray-700/30 to-gray-800/30",
    border: "border-gray-700",
    tag: "bg-gray-700 text-gray-300",
  },
  {
    id: "M1",
    icono: Table2,
    titulo: "Hojas de Cálculo",
    descripcion:
      "Celdas, fórmulas vitales (SUMA, SI, BUSCARV), referencias absolutas y lógica aplicada a datos reales.",
    semanas: "Sem 2–5",
    color: "from-blue-900/20 to-gray-800/30",
    border: "border-blue-700/40",
    tag: "bg-blue-700/30 text-blue-300",
  },
  {
    id: "M2",
    icono: Cpu,
    titulo: "Automatización",
    descripcion:
      "Grabación de Macros y Google Apps Script. De la fórmula repetitiva al script que lo hace todo con un clic.",
    semanas: "Sem 6–10",
    color: "from-cyan-900/20 to-gray-800/30",
    border: "border-cyan-700/40",
    tag: "bg-cyan-700/30 text-cyan-300",
  },
  {
    id: "M3",
    icono: Code2,
    titulo: "Python & Pandas",
    descripcion:
      "Introducción a Google Colab, Python y Pandas para análisis y limpieza de datos orientados a IA.",
    semanas: "Sem 11–13",
    color: "from-violet-900/20 to-gray-800/30",
    border: "border-violet-700/40",
    tag: "bg-violet-700/30 text-violet-300",
  },
  {
    id: "M4",
    icono: BrainCircuit,
    titulo: "Proyecto Final",
    descripcion:
      "Integración de bases de datos limpias que alimentarán el modelo de Inteligencia Artificial de la clase avanzada.",
    semanas: "Sem 14–16",
    color: "from-emerald-900/20 to-gray-800/30",
    border: "border-emerald-700/40",
    tag: "bg-emerald-700/30 text-emerald-300",
  },
];

export default function ModulosGrid() {
  return (
    <section id="modulos" className="py-20 max-w-6xl mx-auto px-6">
      <div className="mb-12">
        <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">
          Contenido
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Cuatro módulos, un objetivo.
        </h2>
        <p className="text-gray-400 mt-3 max-w-xl">
          Desde encender la computadora con eficiencia hasta preparar datos para
          un modelo de IA.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MODULOS.map((mod) => {
          const Icono = mod.icono;
          return (
            <div
              key={mod.id}
              className={`bg-gradient-to-br ${mod.color} border ${mod.border} rounded-2xl p-6 flex flex-col gap-4 hover:scale-[1.02] transition-transform duration-200`}
            >
              <div className="flex items-start justify-between">
                <div className="p-2.5 rounded-xl bg-gray-800/80 border border-gray-700">
                  <Icono size={20} className="text-white" />
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${mod.tag}`}
                >
                  {mod.id}
                </span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">
                  {mod.titulo}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {mod.descripcion}
                </p>
              </div>
              <p className="text-xs text-gray-500 mt-auto">{mod.semanas}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
