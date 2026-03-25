import { CheckCircle2, Zap, Target, Users } from "lucide-react";

const PILARES = [
  {
    icono: Zap,
    titulo: "100% Práctico",
    descripcion:
      "Sin teoría abstracta. Cada clase resuelve un problema administrativo o informático real.",
  },
  {
    icono: Target,
    titulo: "Orientado al Trabajo",
    descripcion:
      "Ejercicios aplicables de inmediato al entorno laboral: inventarios, reportes, automatizaciones.",
  },
  {
    icono: Users,
    titulo: "Herramientas en la Nube",
    descripcion:
      "Google Sheets, Google Colab y Apps Script. Sin instalaciones costosas ni licencias.",
  },
];

export default function Metodologia() {
  return (
    <section
      id="metodologia"
      className="border-t border-gray-800 bg-[#0d0d0d]"
    >
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-12">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Metodología
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Aprender haciendo.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {PILARES.map((pilar) => {
            const Icono = pilar.icono;
            return (
              <div
                key={pilar.titulo}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
              >
                <div className="p-2.5 rounded-xl bg-blue-600/10 border border-blue-600/20 w-fit mb-4">
                  <Icono size={18} className="text-blue-400" />
                </div>
                <h3 className="text-white font-bold mb-2">{pilar.titulo}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {pilar.descripcion}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              ¿Cómo funciona cada sesión?
            </h3>
            <ul className="space-y-3">
              {[
                "Presentación del problema del día (10 min)",
                "Demostración en vivo por el docente (15 min)",
                "Práctica guiada por los estudiantes (25 min)",
                "Reto autónomo y cierre (10 min)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle2
                    size={16}
                    className="text-blue-500 mt-0.5 shrink-0"
                  />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-3">
              Evaluación Continua
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Sin exámenes escritos de papel. Se aprueba completando los{" "}
              <strong className="text-gray-200">Retos Prácticos semanales</strong>{" "}
              y entregando el{" "}
              <strong className="text-gray-200">Proyecto Final Integrador</strong>.
            </p>
            <div className="bg-blue-600/10 border border-blue-600/20 rounded-xl p-4">
              <p className="text-blue-300 text-sm font-medium">
                El proyecto final alimentará directamente el modelo de IA de la
                clase de Introducción a Inteligencia Artificial.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
