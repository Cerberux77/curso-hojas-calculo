"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ClipboardList,
  CheckCircle2,
  XCircle,
  LogOut,
  ArrowRight,
  User,
  CalendarDays,
} from "lucide-react";

interface ResultadoExamen {
  puntaje: number;
  total: number;
  aprobado: boolean;
  fecha: string;
}

interface Props {
  nombreParam: string;
}

export default function EstudianteDashboard({ nombreParam }: Props) {
  const router = useRouter();
  const [nombreCompleto, setNombreCompleto] = useState("");
  const [resultado, setResultado] = useState<ResultadoExamen | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const sesion = sessionStorage.getItem("estudiante");
    if (!sesion) {
      router.replace("/login");
      return;
    }
    const est = JSON.parse(sesion) as { nombre: string; nombreCompleto: string };
    if (est.nombre !== nombreParam) {
      router.replace("/login");
      return;
    }
    setNombreCompleto(est.nombreCompleto);

    // Cargar resultado si ya respondió
    fetch("/api/respuestas")
      .then((r) => r.json())
      .then((datos: Record<string, ResultadoExamen>) => {
        if (datos[nombreParam]) {
          setResultado(datos[nombreParam]);
        }
        setCargando(false);
      })
      .catch(() => setCargando(false));
  }, [nombreParam, router]);

  function cerrarSesion() {
    sessionStorage.removeItem("estudiante");
    router.push("/");
  }

  if (cargando) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-10">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <Link
              href="/"
              className="text-blue-500 font-bold text-lg mb-1 block"
            >
              <span className="text-white">_</span>DatosYLogica
            </Link>
            <h1 className="text-3xl font-extrabold text-white">
              Hola, {nombreCompleto}
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Bienvenido a tu panel de estudiante.
            </p>
          </div>
          <button
            onClick={cerrarSesion}
            className="flex items-center gap-2 text-gray-500 hover:text-red-400 text-sm transition"
          >
            <LogOut size={14} />
            Salir
          </button>
        </div>

        {/* Tarjeta: estado del examen */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-blue-600/10 border border-blue-600/20">
              <ClipboardList size={20} className="text-blue-400" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">
                Examen Diagnóstico
              </h2>
              <p className="text-gray-500 text-xs">
                Atajos de teclado & Google Sheets vs Excel — 20 preguntas
              </p>
            </div>
          </div>

          {resultado ? (
            <div>
              <div className="flex items-center gap-4 mb-5">
                {resultado.aprobado ? (
                  <div className="flex items-center gap-2 bg-emerald-900/30 border border-emerald-700/40 rounded-xl px-4 py-2.5">
                    <CheckCircle2 size={18} className="text-emerald-400" />
                    <span className="text-emerald-300 font-semibold text-sm">
                      Aprobado
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 bg-red-900/30 border border-red-700/40 rounded-xl px-4 py-2.5">
                    <XCircle size={18} className="text-red-400" />
                    <span className="text-red-300 font-semibold text-sm">
                      No aprobado
                    </span>
                  </div>
                )}
                <div className="text-gray-300 text-sm">
                  <span className="text-white font-bold text-2xl">
                    {resultado.puntaje}
                  </span>
                  <span className="text-gray-500">/{resultado.total}</span>
                  <span className="text-gray-400 ml-2">
                    ({Math.round((resultado.puntaje / resultado.total) * 100)}%)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <CalendarDays size={12} />
                Respondido el{" "}
                {new Date(resultado.fecha).toLocaleDateString("es-VE", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          ) : (
            <div>
              <p className="text-gray-400 text-sm mb-5">
                Aún no has respondido el examen diagnóstico. Tómate el tiempo
                necesario, tienes 20 preguntas de selección simple.
              </p>
              <Link
                href={`/estudiante/${nombreParam}/examen`}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg transition text-sm shadow-lg shadow-blue-600/20"
              >
                Comenzar Examen
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>

        {/* Info del estudiante */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-full bg-gray-800 border border-gray-700">
              <User size={16} className="text-gray-400" />
            </div>
            <p className="text-white font-semibold">{nombreCompleto}</p>
          </div>
          <p className="text-gray-500 text-sm">
            Curso: Datos y Lógica — 16 semanas &bull; Miércoles 10:00 AM
          </p>
        </div>
      </div>
    </div>
  );
}
