import Link from "next/link";
import {
  ArrowLeft, Clock, Target, Lightbulb, AlertTriangle,
  CheckCircle2, Table2, Hash, Type, Calendar, ToggleLeft,
  FunctionSquare, Palette, AlignLeft, ChevronRight,
} from "lucide-react";

const AGENDA = [
  { hora: "10:00", duracion: "10 min", titulo: "Bienvenida y contexto", color: "border-gray-600", dot: "bg-gray-500" },
  { hora: "10:10", duracion: "15 min", titulo: "Anatomía de la hoja de cálculo", color: "border-orange-500/60", dot: "bg-orange-500" },
  { hora: "10:25", duracion: "15 min", titulo: "Tipos de datos", color: "border-amber-500/60", dot: "bg-amber-500" },
  { hora: "10:40", duracion: "10 min", titulo: "Formato básico", color: "border-yellow-500/60", dot: "bg-yellow-500" },
  { hora: "10:50", duracion: "10 min", titulo: "Reto: Registro de inventario", color: "border-green-500/60", dot: "bg-green-500" },
];

const TIPOS_DATOS = [
  { icono: Type,           nombre: "Texto",    ejemplo: "Arroz, Carlos, Caracas",    color: "text-blue-400",   bg: "bg-blue-500/10 border-blue-500/20",   nota: "Se alinea a la izquierda automáticamente." },
  { icono: Hash,           nombre: "Número",   ejemplo: "42, 3.14, -100, 0.5",       color: "text-green-400",  bg: "bg-green-500/10 border-green-500/20", nota: "Se alinea a la derecha. Permite cálculos." },
  { icono: Calendar,       nombre: "Fecha",    ejemplo: "18/03/2026, marzo 2026",     color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20", nota: "Internamente es un número. Permite sumar días." },
  { icono: ToggleLeft,     nombre: "Booleano", ejemplo: "VERDADERO, FALSO",           color: "text-amber-400",  bg: "bg-amber-500/10 border-amber-500/20",  nota: "Resultado de comparaciones lógicas." },
  { icono: FunctionSquare, nombre: "Fórmula",  ejemplo: "=A1+B1, =SUMA(A1:A10)",     color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/25", nota: "Siempre empieza con =. Calcula en tiempo real." },
];

const FORMATO_PASOS = [
  { accion: "Negrita / Cursiva",       atajo: "Ctrl + N / Ctrl + K",    descripcion: "Resaltar encabezados de columna." },
  { accion: "Color de relleno",        atajo: "Alt + H + H",            descripcion: "Pintar la fila de encabezado de un color." },
  { accion: "Ajustar ancho columna",   atajo: "Doble clic en el borde", descripcion: "Auto-ajustar al contenido más ancho." },
  { accion: "Congelar fila superior",  atajo: "Ver → Inmovilizar",      descripcion: "El encabezado se queda visible al bajar." },
  { accion: "Alinear texto",           atajo: "Ctrl + E / L / R",       descripcion: "Centrar números o texto." },
  { accion: "Bordes de celda",         atajo: "Alt + H + B",            descripcion: "Darle estructura visual a la tabla." },
];

const INVENTARIO_COLUMNAS = [
  { col: "A", nombre: "N°",         tipo: "Número",  ejemplo: "1, 2, 3…",     nota: "Contador de filas" },
  { col: "B", nombre: "Producto",   tipo: "Texto",   ejemplo: "Arroz Diana 1kg", nota: "Nombre completo del producto" },
  { col: "C", nombre: "Categoría",  tipo: "Texto",   ejemplo: "Alimentos",    nota: "Agrupa los productos" },
  { col: "D", nombre: "Cantidad",   tipo: "Número",  ejemplo: "50",           nota: "Unidades disponibles" },
  { col: "E", nombre: "Precio Unit.", tipo: "Número", ejemplo: "12.50",       nota: "Precio en Bs o $" },
  { col: "F", nombre: "Total",      tipo: "Fórmula", ejemplo: "=D2*E2",       nota: "Se calcula solo: Cantidad × Precio" },
  { col: "G", nombre: "Fecha Ingreso", tipo: "Fecha", ejemplo: "18/03/2026", nota: "Cuándo entró al inventario" },
];

export default function Sem2Clase() {
  return (
    <div className="min-h-screen bg-[#080808]">
      {/* Header de la clase */}
      <div className="relative border-b border-white/8 overflow-hidden">
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at top center, rgba(249,115,22,0.12) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-10">
          <Link
            href="/#pensum"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-400 text-sm mb-6 transition"
          >
            <ArrowLeft size={14} />
            Volver al calendario
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400">
              Semana 2
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/8 border border-white/10 text-gray-300">
              M1: Hojas de Cálculo
            </span>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <Clock size={11} /> 18 Mar 2026 · 10:00–11:00 AM
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-3">
            Celdas, datos<br className="hidden md:block" /> y{" "}
            <span className="gradient-text">formato.</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-xl">
            Aprenderás la anatomía de una hoja de cálculo, los tipos de datos y cómo
            darle formato profesional para crear un registro de inventario real.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12 space-y-10 md:space-y-14">

        {/* ── AGENDA ── */}
        <section>
          <h2 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
            <Clock size={16} className="text-orange-400" />
            Agenda de la Clase
          </h2>
          <div className="space-y-3">
            {AGENDA.map((item, i) => (
              <div
                key={item.hora}
                className={`flex items-center gap-4 p-4 rounded-xl glass border-l-2 ${item.color} animate-fade-up`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="text-center shrink-0 w-14">
                  <p className="text-orange-400 font-bold text-sm">{item.hora}</p>
                  <p className="text-gray-600 text-xs">{item.duracion}</p>
                </div>
                <div className={`w-2 h-2 rounded-full shrink-0 ${item.dot}`} />
                <p className="text-white font-medium text-sm">{item.titulo}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── BLOQUE 1: ANATOMÍA ── */}
        <section className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at top right, rgba(249,115,22,0.08) 0%, transparent 70%)" }} />

          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-orange-500/10 border border-orange-500/20">
              <Table2 size={16} className="text-orange-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest">10:10 — 15 min</p>
              <h2 className="text-xl font-bold text-white">Anatomía de la hoja de cálculo</h2>
            </div>
          </div>

          {/* Concepto visual */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[
              { titulo: "Columna", ejemplo: "A, B, C… Z, AA…", desc: "Van de izquierda a derecha. Se identifican con letras.", color: "border-orange-500/30 bg-orange-500/5" },
              { titulo: "Fila", ejemplo: "1, 2, 3… 1.048.576", desc: "Van de arriba hacia abajo. Se identifican con números.", color: "border-amber-500/30 bg-amber-500/5" },
              { titulo: "Celda", ejemplo: "A1, B3, F12", desc: "La intersección de una columna y una fila. Es la unidad mínima.", color: "border-yellow-500/30 bg-yellow-500/5" },
            ].map((c) => (
              <div key={c.titulo} className={`rounded-xl border p-4 ${c.color}`}>
                <p className="text-white font-bold mb-1">{c.titulo}</p>
                <p className="text-orange-300 font-mono text-sm mb-2">{c.ejemplo}</p>
                <p className="text-gray-400 text-xs leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>

          {/* Conceptos clave */}
          <div className="space-y-3">
            <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-3">Conceptos clave</p>
            {[
              { term: "Rango", def: "Un grupo de celdas. Ejemplo: A1:F10 significa desde A1 hasta F10." },
              { term: "Hoja", def: "Cada pestaña del archivo. Un mismo archivo puede tener múltiples hojas." },
              { term: "Libro", def: "El archivo completo (.xlsx o Google Sheets). Contiene una o más hojas." },
              { term: "Barra de fórmulas", def: "Muestra el contenido exacto de la celda activa (útil para ver fórmulas)." },
            ].map(({ term, def }) => (
              <div key={term} className="flex gap-3 text-sm">
                <span className="text-orange-400 font-bold shrink-0 w-32">{term}:</span>
                <span className="text-gray-400">{def}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 p-3 rounded-xl bg-blue-500/8 border border-blue-500/15 flex gap-2">
            <Lightbulb size={14} className="text-blue-400 shrink-0 mt-0.5" />
            <p className="text-blue-300 text-xs">
              <strong>Actividad:</strong> Haz clic en la celda C5. Verás &quot;C5&quot; en el Cuadro de nombre (izquierda arriba).
              Escribe tu nombre y presiona Enter. Luego escribe un número en D5. ¿Notas cómo se alinean diferente?
            </p>
          </div>
        </section>

        {/* ── BLOQUE 2: TIPOS DE DATOS ── */}
        <section className="glass rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <AlignLeft size={16} className="text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest">10:25 — 15 min</p>
              <h2 className="text-xl font-bold text-white">Tipos de datos</h2>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {TIPOS_DATOS.map((t) => {
              const Icono = t.icono;
              return (
                <div key={t.nombre} className={`rounded-xl border p-4 ${t.bg}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icono size={15} className={t.color} />
                    <span className={`font-bold text-sm ${t.color}`}>{t.nombre}</span>
                  </div>
                  <p className="font-mono text-xs text-white/70 mb-2 bg-black/20 px-2 py-1 rounded-lg">
                    {t.ejemplo}
                  </p>
                  <p className="text-gray-400 text-xs leading-relaxed">{t.nota}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 p-3 rounded-xl bg-amber-500/8 border border-amber-500/15 flex gap-2">
            <AlertTriangle size={14} className="text-amber-400 shrink-0 mt-0.5" />
            <p className="text-amber-200 text-xs">
              <strong>Error común:</strong> Escribir &quot;50 unidades&quot; en una celda de cantidad. Google Sheets lo lee
              como texto, no número, y no podrás sumar. El dato debe estar limpio: solo el número &quot;50&quot;.
            </p>
          </div>
        </section>

        {/* ── BLOQUE 3: FORMATO ── */}
        <section className="glass rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <Palette size={16} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest">10:40 — 10 min</p>
              <h2 className="text-xl font-bold text-white">Formato básico</h2>
            </div>
          </div>

          <p className="text-gray-400 text-sm mb-5">
            El formato no cambia el dato, solo su apariencia. Una celda con &quot;12.50&quot; formateada como moneda
            mostrará &quot;$12.50&quot; pero internamente sigue siendo el número 12.5.
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/8">
            <table className="w-full text-sm min-w-[500px]">
              <thead>
                <tr className="border-b border-white/8 bg-white/3">
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Acción</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Atajo / Cómo</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-widest hidden md:table-cell">Para qué sirve</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6">
                {FORMATO_PASOS.map((f) => (
                  <tr key={f.accion} className="hover:bg-white/3 transition-colors">
                    <td className="px-4 py-3 text-white font-medium">{f.accion}</td>
                    <td className="px-4 py-3">
                      <code className="text-orange-300 text-xs bg-orange-500/10 px-2 py-0.5 rounded-md">
                        {f.atajo}
                      </code>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs hidden md:table-cell">{f.descripcion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── BLOQUE 4: RETO ── */}
        <section>
          <div className="h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent mb-8" />

          <div className="glass rounded-2xl p-6 md:p-8 border border-green-500/20 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at bottom right, rgba(34,197,94,0.06) 0%, transparent 70%)" }} />

            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/20">
                <Target size={16} className="text-green-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">10:50 — 10 min</p>
                <h2 className="text-xl font-bold text-white">Reto: Registro de Inventario</h2>
              </div>
            </div>

            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Crea un archivo en Google Sheets llamado{" "}
              <code className="text-orange-300 bg-orange-500/10 px-2 py-0.5 rounded-md text-xs">
                Inventario_TuNombre
              </code>{" "}
              con la siguiente estructura. Debe tener <strong className="text-white">al menos 5 productos</strong>{" "}
              reales o inventados y aplicar formato al encabezado.
            </p>

            {/* Estructura del inventario */}
            <div className="overflow-x-auto rounded-xl border border-white/10 mb-6">
              <table className="w-full text-sm min-w-[520px]">
                <thead>
                  <tr className="bg-gradient-to-r from-orange-500/15 to-amber-500/10 border-b border-white/10">
                    {INVENTARIO_COLUMNAS.map((c) => (
                      <th key={c.col} className="px-3 py-3 text-left">
                        <span className="text-gray-500 text-xs">{c.col}</span>
                        <p className="text-white font-bold text-xs">{c.nombre}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {/* Fila de ejemplo */}
                  <tr className="bg-white/2">
                    {INVENTARIO_COLUMNAS.map((c) => (
                      <td key={c.col} className="px-3 py-2">
                        <code className={`text-xs ${c.tipo === "Fórmula" ? "text-orange-300" : "text-gray-300"}`}>
                          {c.ejemplo}
                        </code>
                      </td>
                    ))}
                  </tr>
                  <tr className="opacity-40">
                    {INVENTARIO_COLUMNAS.map((c) => (
                      <td key={c.col} className="px-3 py-2">
                        <span className="text-gray-600 text-xs">…</span>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Detalle de columnas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
              {INVENTARIO_COLUMNAS.map((c) => (
                <div key={c.col} className="flex items-start gap-2 text-xs">
                  <span className="text-orange-400 font-bold shrink-0 w-6">{c.col}</span>
                  <span className="text-white font-medium shrink-0">{c.nombre}:</span>
                  <span className="text-gray-500">{c.nota}</span>
                </div>
              ))}
            </div>

            {/* Criterios de aprobación */}
            <div className="bg-green-500/8 border border-green-500/20 rounded-xl p-4">
              <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">
                Criterios para aprobar el reto
              </p>
              <ul className="space-y-2">
                {[
                  "El archivo se llama Inventario_TuNombre y está guardado en Google Drive.",
                  "Tiene todas las 7 columnas (A hasta G).",
                  "La columna F usa la fórmula =D2*E2 (no el resultado escrito a mano).",
                  "El encabezado (fila 1) tiene negrita y color de fondo.",
                  "Tiene al menos 5 productos con datos completos.",
                  "Los números están en columnas de número (sin texto mezclado).",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2 text-xs text-gray-300">
                    <CheckCircle2 size={13} className="text-green-400 shrink-0 mt-0.5" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── NAVEGACIÓN ── */}
        <div className="flex items-center justify-between pt-4 border-t border-white/8">
          <Link
            href="/#pensum"
            className="flex items-center gap-2 text-gray-500 hover:text-white text-sm transition"
          >
            <ArrowLeft size={14} />
            Calendario
          </Link>
          <div className="text-xs text-gray-600">
            Próxima clase: Sem 3 — SUMA, PROMEDIO y referencias $
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            Sem 3 próximamente
            <ChevronRight size={12} />
          </div>
        </div>

      </div>
    </div>
  );
}
