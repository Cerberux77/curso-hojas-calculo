import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 mt-8">
      {/* Glow superior */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-md bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-xs font-black text-white">
                D
              </span>
              <span className="font-bold text-white">
                Datos<span className="text-orange-400">Y</span>Logica
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              Preparando talento para el futuro &copy; 2026
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {[
              { href: "#inicio",      label: "Inicio" },
              { href: "#modulos",     label: "Módulos" },
              { href: "#metodologia", label: "Metodología" },
              { href: "#pensum",      label: "Calendario" },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-gray-500 hover:text-orange-400 transition"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Accesos rápidos */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-xs font-medium text-gray-400 hover:text-white border border-white/10 hover:border-white/20 px-3 py-2 rounded-lg transition"
            >
              Estudiantes
            </Link>
            <a
              href="https://ia-clases-fca2.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs font-medium text-orange-400 hover:text-orange-300 border border-orange-500/20 hover:border-orange-500/40 px-3 py-2 rounded-lg transition"
            >
              Clase de IA
              <ArrowUpRight size={11} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
