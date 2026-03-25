"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, Eye, EyeOff, User, Lock } from "lucide-react";
import { verificarEstudiante } from "@/lib/estudiantes";

export default function LoginForm() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");
  const [mostrar, setMostrar] = useState(false);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setCargando(true);

    const estudiante = verificarEstudiante(nombre, password);
    if (!estudiante) {
      setError("Nombre o contraseña incorrectos.");
      setCargando(false);
      return;
    }

    sessionStorage.setItem("estudiante", JSON.stringify(estudiante));
    router.push(`/estudiante/${estudiante.nombre}`);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-blue-500 font-bold text-2xl mb-1">
            <span className="text-white">_</span>DatosYLogica
          </p>
          <h1 className="text-3xl font-extrabold text-white mb-2">
            Acceso Estudiantes
          </h1>
          <p className="text-gray-400 text-sm">
            Ingresa tu nombre y número de teléfono como contraseña.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 backdrop-blur space-y-5"
        >
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Nombre
            </label>
            <div className="relative">
              <User
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Tu nombre (ej: Carlos)"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>
          </div>

          {/* Contraseña */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Contraseña (número de teléfono)
            </label>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type={mostrar ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="04XX XXXXXXX"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-10 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
              <button
                type="button"
                onClick={() => setMostrar(!mostrar)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                {mostrar ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-sm bg-red-900/20 border border-red-800/40 rounded-lg px-4 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={cargando}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition shadow-lg shadow-blue-600/20"
          >
            <LogIn size={16} />
            {cargando ? "Verificando..." : "Ingresar"}
          </button>
        </form>

        <p className="text-center text-gray-600 text-xs mt-6">
          ¿Problemas para acceder? Consulta con tu docente.
        </p>
      </div>
    </div>
  );
}
