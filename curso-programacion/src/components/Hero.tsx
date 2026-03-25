import Link from "next/link";
import { ArrowRight, ExternalLink, Clock, Calendar } from "lucide-react";

export default function Hero() {
  return (
    <header className="relative max-w-5xl mx-auto px-6 py-28 text-center overflow-hidden">
      {/* Glow background */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-gray-700 bg-gray-900/80 text-xs font-semibold text-gray-300 backdrop-blur">
        <Clock size={12} className="text-blue-400" />
        Curso de 16 Horas
        <span className="w-px h-3 bg-gray-700" />
        <Calendar size={12} className="text-blue-400" />
        Miércoles 10:00 AM
      </div>

      <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
        Programación para<br />
        resolver{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
          problemas reales.
        </span>
      </h1>

      <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
        Domina el sistema operativo, las hojas de cálculo y escribe tus primeros
        scripts en{" "}
        <span className="text-white font-medium">Google Apps Script</span> y{" "}
        <span className="text-white font-medium">Python</span> para automatizar
        trabajo y preparar datos para la Inteligencia Artificial.
      </p>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link
          href="/login"
          className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20"
        >
          Acceder al Curso
          <ArrowRight size={16} />
        </Link>
        <a
          href="https://ia-clases-fca2.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-gray-700 bg-transparent text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-gray-800 transition"
        >
          Clase de IA (11:00 AM)
          <ExternalLink size={14} />
        </a>
      </div>

      {/* Stats row */}
      <div className="mt-16 grid grid-cols-3 gap-8 max-w-sm mx-auto text-center">
        {[
          { valor: "16", label: "Semanas" },
          { valor: "4", label: "Módulos" },
          { valor: "4", label: "Estudiantes" },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-3xl font-extrabold text-white">{stat.valor}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </header>
  );
}
