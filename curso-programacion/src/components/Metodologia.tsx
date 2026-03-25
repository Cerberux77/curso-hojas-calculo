import { CheckCircle2, Zap, Target, Cloud } from "lucide-react";

const PILARES = [
  {
    icono: Zap,
    titulo: "100% Práctico",
    descripcion: "Sin teoría abstracta. Cada clase resuelve un problema administrativo o informático real.",
    color: "text-orange-400",
    bg: "bg-orange-500/10 border-orange-500/20",
  },
  {
    icono: Target,
    titulo: "Orientado al Trabajo",
    descripcion: "Ejercicios aplicables de inmediato al entorno laboral: inventarios, reportes, automatizaciones.",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
  },
  {
    icono: Cloud,
    titulo: "Herramientas en la Nube",
    descripcion: "Google Sheets, Google Colab y Apps Script. Sin instalaciones costosas ni licencias.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10 border-yellow-500/20",
  },
];

const PASOS = [
  "Presentación del problema del día (10 min)",
  "Demostración en vivo por el docente (15 min)",
  "Práctica guiada por los estudiantes (25 min)",
  "Reto autónomo y cierre (10 min)",
];

export default function Metodologia() {
  return (
    <section id="metodologia" className="relative py-24 overflow-hidden">

      {/* Orbe de fondo */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] -z-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center bottom, rgba(249,115,22,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Línea divisora superior con gradiente */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="mb-14 animate-fade-up">
          <p className="text-orange-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            Metodología
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Aprender <span className="gradient-text">haciendo.</span>
          </h2>
        </div>

        {/* Pilares */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {PILARES.map((pilar, i) => {
            const Icono = pilar.icono;
            return (
              <div
                key={pilar.titulo}
                className={`card-hover glass rounded-2xl p-6 animate-fade-up`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={`p-2.5 rounded-xl border w-fit mb-4 ${pilar.bg}`}>
                  <Icono size={18} className={pilar.color} />
                </div>
                <h3 className="text-white font-bold mb-2">{pilar.titulo}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{pilar.descripcion}</p>
              </div>
            );
          })}
        </div>

        {/* Detalle de sesión + evaluación */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Estructura de sesión */}
          <div className="glass rounded-2xl p-8 animate-fade-up">
            <h3 className="text-xl font-bold text-white mb-6">Estructura de cada sesión</h3>
            <ol className="space-y-4">
              {PASOS.map((paso, i) => (
                <li key={paso} className="flex items-start gap-4">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-xs font-black text-white shrink-0 shadow-lg shadow-orange-500/20">
                    {i + 1}
                  </span>
                  <span className="text-gray-300 text-sm pt-0.5">{paso}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Evaluación */}
          <div className="glass rounded-2xl p-8 relative overflow-hidden animate-fade-up delay-100">
            {/* Decoración */}
            <div
              className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at top right, rgba(249,115,22,0.12) 0%, transparent 70%)",
              }}
            />
            <h3 className="text-xl font-bold text-white mb-4 relative">Evaluación Continua</h3>
            <p className="text-sm text-gray-400 mb-6 relative">
              Sin exámenes escritos de papel. Se aprueba completando los{" "}
              <span className="text-white font-semibold">Retos Prácticos semanales</span>{" "}
              y entregando el{" "}
              <span className="text-white font-semibold">Proyecto Final Integrador</span>.
            </p>

            <ul className="space-y-3 relative">
              {[
                "Retos prácticos por clase",
                "Sin memorización — solo aplicación",
                "Proyecto final que alimenta la IA",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={15} className="text-orange-400 shrink-0" />
                  <span className="text-gray-300 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* Badge highlight */}
            <div className="mt-6 relative px-4 py-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
              <p className="text-orange-300 text-sm font-medium">
                El proyecto final alimentará directamente el modelo de IA de la clase de las 11:00 AM.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Línea divisora inferior */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
    </section>
  );
}
