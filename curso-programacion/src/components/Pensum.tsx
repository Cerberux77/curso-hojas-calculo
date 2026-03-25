"use client";

import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

const MODULO_COLORES: Record<string, string> = {
  "M0":     "text-gray-400 bg-gray-500/10 border-gray-500/20",
  "M1":     "text-orange-400 bg-orange-500/10 border-orange-500/25",
  "M2":     "text-amber-400 bg-amber-500/10 border-amber-500/25",
  "M3":     "text-yellow-400 bg-yellow-500/10 border-yellow-500/25",
  "M4":     "text-orange-300 bg-orange-400/10 border-orange-400/25",
  "CIERRE": "text-white bg-white/10 border-white/20",
};

const SEMANAS = [
  { sem: "Sem 1",  slug: null,    fecha: "11 Mar 2026", modId: "M0",     modulo: "M0: Supervivencia Digital",     tema: "Sistema Operativo, atajos y gestión de archivos.",            reto: "Crear árbol de carpetas, manipular archivos con el teclado." },
  { sem: "Sem 2",  slug: "sem-2", fecha: "18 Mar 2026", modId: "M1",     modulo: "M1: Hojas de Cálculo",          tema: "Celdas, filas, columnas, tipos de datos y formato.",          reto: "Crear un registro de inventario limpio y estructurado." },
  { sem: "Sem 3",  slug: null,    fecha: "25 Mar 2026", modId: "M1",     modulo: "M1: Hojas de Cálculo",          tema: "SUMA, PROMEDIO y Referencias absolutas ($).",                reto: "Calcular costos y ganancias de una lista de productos." },
  { sem: "Sem 4",  slug: null,    fecha: "01 Abr 2026", modId: "M1",     modulo: "M1: Lógica Pura",               tema: "Función SI (IF), Y (AND), O (OR).",                          reto: "Sistema automático \"Aprobado\" o \"Reprobado\" según notas." },
  { sem: "Sem 5",  slug: null,    fecha: "08 Abr 2026", modId: "M1",     modulo: "M1: Búsqueda de Datos",         tema: "BUSCARV (VLOOKUP) y BUSCARX.",                               reto: "Cruzar base de empleados con tabla de salarios usando IDs." },
  { sem: "Sem 6",  slug: null,    fecha: "15 Abr 2026", modId: "M2",     modulo: "M2: Automatización Básica",     tema: "Grabación de Macros. De la fórmula a la automatización.",    reto: "Macro para limpiar una tabla sucia con 1 clic." },
  { sem: "Sem 7",  slug: null,    fecha: "22 Abr 2026", modId: "M2",     modulo: "M2: Google Apps Script",        tema: "Hola Mundo. Variables y sintaxis JS.",                       reto: "Script que muestre una alerta de saludo en la hoja." },
  { sem: "Sem 8",  slug: null,    fecha: "29 Abr 2026", modId: "M2",     modulo: "M2: Apps Script (Lógica)",      tema: "Condicionales (if/else) aplicados a celdas.",                reto: "Botón que resalte en rojo valores bajo cero." },
  { sem: "Sem 9",  slug: null,    fecha: "06 May 2026", modId: "M2",     modulo: "M2: Apps Script (Bucles)",      tema: "Ciclo For. Procesando múltiples datos a la vez.",            reto: "Script que procese 100 filas automáticamente." },
  { sem: "Sem 10", slug: null,    fecha: "13 May 2026", modId: "M2",     modulo: "M2: Apps Script (Avanzado)",    tema: "Creación de funciones personalizadas.",                      reto: "Crear fórmula =CALCULAR_IMPUESTO() e integrarla." },
  { sem: "Sem 11", slug: null,    fecha: "20 May 2026", modId: "M3",     modulo: "M3: Vistazo a Python",          tema: "Intro a Google Colab y diferencias con Apps Script.",        reto: "Hola Mundo en Python y variables simples." },
  { sem: "Sem 12", slug: null,    fecha: "27 May 2026", modId: "M3",     modulo: "M3: Python & Pandas",           tema: "Exportar CSV e importarlo a Colab para análisis.",           reto: "Cargar inventario en Python y leer datos." },
  { sem: "Sem 13", slug: null,    fecha: "03 Jun 2026", modId: "M3",     modulo: "M3: Limpieza para IA",          tema: "Detección de valores nulos y estandarización.",              reto: "Limpiar base de datos usando código." },
  { sem: "Sem 14", slug: null,    fecha: "10 Jun 2026", modId: "M4",     modulo: "M4: Proyecto Final",            tema: "Integración de bases de datos para la clase de IA.",         reto: "Taller: Desarrollo supervisado del proyecto." },
  { sem: "Sem 15", slug: null,    fecha: "17 Jun 2026", modId: "M4",     modulo: "M4: Proyecto Final",            tema: "Pruebas de scripts y conexión de datos.",                    reto: "Taller: Afinación de la estructura del set de datos." },
  { sem: "Sem 16", slug: null,    fecha: "24 Jun 2026", modId: "CIERRE", modulo: "Cierre del Curso",              tema: "Presentación Integrada.",                                    reto: "Exposición de resultados alimentando el modelo de IA." },
];

export default function Pensum() {
  const router = useRouter();

  return (
    <section id="pensum" className="relative py-16 md:py-24 max-w-6xl mx-auto px-4 md:px-6">

      <div
        className="absolute bottom-0 left-0 w-80 h-80 -z-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom left, rgba(245,158,11,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="mb-10 md:mb-12 animate-fade-up">
        <p className="text-orange-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">Calendario</p>
        <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-3">
          16 semanas de <span className="gradient-text">transformación.</span>
        </h2>
        <p className="text-gray-400 text-base md:text-lg">
          Cada sesión: 1 hora estructurada. Miércoles 10:00–11:00 AM.
        </p>
      </div>

      <div className="glass rounded-2xl overflow-hidden animate-fade-up delay-100">
        <div className="h-px bg-gradient-to-r from-orange-500/50 via-amber-500/50 to-transparent" />

        {/* Desktop: tabla */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/8">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Semana</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Módulo y Tema</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Reto Práctico</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {SEMANAS.map((s) => (
                <tr
                  key={s.sem}
                  onClick={() => s.slug && router.push(`/clase/${s.slug}`)}
                  className={`border-b border-white/4 transition-colors duration-150 group ${
                    s.slug ? "cursor-pointer hover:bg-orange-500/6" : "hover:bg-white/2"
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap align-top">
                    <span className={`font-bold text-sm ${s.slug ? "text-orange-400" : "text-orange-400/60"}`}>
                      {s.sem}
                    </span>
                    <br />
                    <span className="text-xs text-gray-600">{s.fecha}</span>
                  </td>
                  <td className="px-6 py-4 align-top">
                    <div className="flex items-start gap-3">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full border shrink-0 mt-0.5 ${MODULO_COLORES[s.modId]}`}>
                        {s.modId}
                      </span>
                      <div>
                        <p className="text-white font-semibold text-sm">{s.modulo}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{s.tema}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 align-top">
                    <p className="text-gray-500 text-xs leading-relaxed group-hover:text-gray-400 transition-colors">
                      {s.reto}
                    </p>
                  </td>
                  <td className="pr-6 py-4 align-middle w-10">
                    {s.slug && (
                      <ChevronRight size={16} className="text-orange-400 group-hover:translate-x-1 transition-transform" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: tarjetas */}
        <div className="md:hidden divide-y divide-white/6">
          {SEMANAS.map((s) => (
            <div
              key={s.sem}
              onClick={() => s.slug && router.push(`/clase/${s.slug}`)}
              className={`p-4 transition-colors ${
                s.slug ? "cursor-pointer active:bg-orange-500/10" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full border shrink-0 mt-0.5 ${MODULO_COLORES[s.modId]}`}>
                    {s.modId}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-xs font-bold ${s.slug ? "text-orange-400" : "text-orange-400/60"}`}>
                        {s.sem}
                      </span>
                      <span className="text-xs text-gray-600">{s.fecha}</span>
                    </div>
                    <p className="text-white font-semibold text-sm">{s.modulo}</p>
                    <p className="text-gray-500 text-xs mt-1 leading-relaxed">{s.tema}</p>
                    <p className="text-gray-600 text-xs mt-1 leading-relaxed">{s.reto}</p>
                  </div>
                </div>
                {s.slug && (
                  <ChevronRight size={16} className="text-orange-400 shrink-0 mt-1" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-600 mt-4 text-right">
        Las filas con <ChevronRight size={11} className="inline text-orange-400" /> tienen contenido de clase disponible.
      </p>
    </section>
  );
}
