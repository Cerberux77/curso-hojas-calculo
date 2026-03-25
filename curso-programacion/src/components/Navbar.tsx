"use client";

import Link from "next/link";
import { LogIn, BarChart2 } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-xl tracking-tight text-white">
          <span className="text-blue-500">_</span>DatosYLogica
        </Link>
        <div className="flex items-center gap-6">
          <ul className="hidden md:flex space-x-8 text-sm font-medium text-gray-400">
            <li>
              <a href="#modulos" className="hover:text-white transition">
                Módulos
              </a>
            </li>
            <li>
              <a href="#metodologia" className="hover:text-white transition">
                Metodología
              </a>
            </li>
            <li>
              <a href="#pensum" className="hover:text-white transition">
                Calendario
              </a>
            </li>
          </ul>
          <Link
            href="/login"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-md transition"
          >
            <LogIn size={15} />
            Acceso Estudiantes
          </Link>
          <Link
            href="/admin"
            className="flex items-center gap-2 border border-gray-700 hover:bg-gray-800 text-gray-400 hover:text-white text-sm font-semibold px-4 py-2 rounded-md transition"
          >
            <BarChart2 size={15} />
            Docente
          </Link>
        </div>
      </div>
    </nav>
  );
}
