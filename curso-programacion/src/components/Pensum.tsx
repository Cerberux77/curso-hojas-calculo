const SEMANAS = [
  { sem: "Sem 1", fecha: "11 Mar 2026", modulo: "M0: Supervivencia Digital", tema: "Sistema Operativo, atajos y gestión de archivos.", reto: "Crear árbol de carpetas, manipular archivos con el teclado." },
  { sem: "Sem 2", fecha: "18 Mar 2026", modulo: "M1: Hojas de Cálculo", tema: "Celdas, filas, columnas, tipos de datos y formato.", reto: "Crear un registro de inventario limpio y estructurado." },
  { sem: "Sem 3", fecha: "25 Mar 2026", modulo: "M1: Hojas de Cálculo", tema: "Matemáticas y Fórmulas Vitales (SUMA, PROMEDIO). Referencias absolutas ($).", reto: "Calcular costos y ganancias de una lista de productos." },
  { sem: "Sem 4", fecha: "01 Abr 2026", modulo: "M1: Lógica Pura", tema: "Función SI (IF), Y (AND), O (OR). Preparación para programar.", reto: "Sistema automático de \"Aprobado\" o \"Reprobado\" según notas." },
  { sem: "Sem 5", fecha: "08 Abr 2026", modulo: "M1: Búsqueda de Datos", tema: "Uso de BUSCARV (VLOOKUP) y BUSCARX.", reto: "Cruzar base de empleados con tabla de salarios usando IDs." },
  { sem: "Sem 6", fecha: "15 Abr 2026", modulo: "M2: Automatización Básica", tema: "Grabación de Macros. De la fórmula a la automatización.", reto: "Macro para limpiar y formatear una tabla sucia con 1 clic." },
  { sem: "Sem 7", fecha: "22 Abr 2026", modulo: "M2: Google Apps Script", tema: "Hola Mundo. Entorno de código, variables y sintaxis JS.", reto: "Script que muestre una alerta de saludo en la hoja." },
  { sem: "Sem 8", fecha: "29 Abr 2026", modulo: "M2: Apps Script (Lógica)", tema: "Condicionales (if/else) aplicados a celdas.", reto: "Botón que lea celdas y resalte en rojo valores bajo cero." },
  { sem: "Sem 9", fecha: "06 May 2026", modulo: "M2: Apps Script (Bucles)", tema: "Ciclo For. Procesando múltiples datos a la vez.", reto: "Script que procese 100 filas de datos automáticamente." },
  { sem: "Sem 10", fecha: "13 May 2026", modulo: "M2: Apps Script (Avanzado)", tema: "Creación de funciones personalizadas.", reto: "Crear fórmula =CALCULAR_IMPUESTO() e integrarla." },
  { sem: "Sem 11", fecha: "20 May 2026", modulo: "M3: Vistazo a Python", tema: "Intro a Google Colab y diferencias con Apps Script.", reto: "Hola Mundo en Python y variables simples." },
  { sem: "Sem 12", fecha: "27 May 2026", modulo: "M3: Python & Pandas", tema: "Exportar CSV e importarlo a Colab para análisis.", reto: "Cargar inventario en Python y leer datos." },
  { sem: "Sem 13", fecha: "03 Jun 2026", modulo: "M3: Limpieza para IA", tema: "Detección de valores nulos y estandarización.", reto: "Limpiar base de datos usando código." },
  { sem: "Sem 14", fecha: "10 Jun 2026", modulo: "M4: Proyecto Final", tema: "Integración de bases de datos para la clase de IA.", reto: "Taller: Desarrollo supervisado del proyecto en clase." },
  { sem: "Sem 15", fecha: "17 Jun 2026", modulo: "M4: Proyecto Final", tema: "Pruebas de scripts y conexión de datos.", reto: "Taller: Afinación de la estructura del set de datos." },
  { sem: "Sem 16", fecha: "24 Jun 2026", modulo: "Cierre del Curso", tema: "Presentación Integrada.", reto: "Evaluación: Exposición de resultados alimentando el modelo de IA." },
];

export default function Pensum() {
  return (
    <section id="pensum" className="py-20 max-w-6xl mx-auto px-6">
      <div className="mb-10">
        <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">
          Calendario
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
          16 semanas de transformación.
        </h2>
        <p className="text-gray-400">
          Cada sesión dura 1 hora estructurada. Miércoles 10:00–11:00 AM.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-800">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-900 text-gray-400 text-xs uppercase tracking-wider border-b border-gray-800">
              <th className="p-4 font-semibold">Semana</th>
              <th className="p-4 font-semibold">Módulo y Tema</th>
              <th className="p-4 font-semibold">Reto Práctico</th>
            </tr>
          </thead>
          <tbody className="text-gray-300 text-sm divide-y divide-gray-800/60">
            {SEMANAS.map((s) => (
              <tr key={s.sem} className="hover:bg-gray-800/30 transition">
                <td className="p-4 whitespace-nowrap">
                  <span className="text-blue-400 font-bold">{s.sem}</span>
                  <br />
                  <span className="text-xs text-gray-500">{s.fecha}</span>
                </td>
                <td className="p-4">
                  <strong className="text-white">{s.modulo}</strong>
                  <br />
                  <span className="text-gray-400">{s.tema}</span>
                </td>
                <td className="p-4 text-gray-400 text-xs">{s.reto}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
