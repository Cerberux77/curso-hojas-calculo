export interface Pregunta {
  id: number;
  categoria: "atajos" | "sheets-vs-excel";
  pregunta: string;
  opciones: string[];
  respuesta: number; // índice de la opción correcta (0-based)
}

export const PREGUNTAS: Pregunta[] = [
  // --- ATAJOS DE TECLADO (10 preguntas) ---
  {
    id: 1,
    categoria: "atajos",
    pregunta: "¿Qué hace el atajo Ctrl + C?",
    opciones: ["Cortar el texto seleccionado", "Copiar el texto seleccionado", "Pegar el texto copiado", "Cerrar la aplicación"],
    respuesta: 1,
  },
  {
    id: 2,
    categoria: "atajos",
    pregunta: "¿Qué hace el atajo Ctrl + Z?",
    opciones: ["Rehacer la última acción", "Guardar el archivo", "Deshacer la última acción", "Cortar el texto"],
    respuesta: 2,
  },
  {
    id: 3,
    categoria: "atajos",
    pregunta: "¿Con qué atajo se guarda un archivo rápidamente?",
    opciones: ["Ctrl + G", "Ctrl + S", "Ctrl + A", "Alt + S"],
    respuesta: 1,
  },
  {
    id: 4,
    categoria: "atajos",
    pregunta: "¿Qué hace el atajo Ctrl + V?",
    opciones: ["Copiar", "Cortar", "Pegar", "Seleccionar todo"],
    respuesta: 2,
  },
  {
    id: 5,
    categoria: "atajos",
    pregunta: "¿Qué hace el atajo Ctrl + A?",
    opciones: ["Abrir un archivo nuevo", "Seleccionar todo el contenido", "Aplicar negrita", "Cerrar la ventana"],
    respuesta: 1,
  },
  {
    id: 6,
    categoria: "atajos",
    pregunta: "¿Qué hace el atajo Alt + Tab?",
    opciones: ["Cerrar la ventana activa", "Minimizar todas las ventanas", "Cambiar entre aplicaciones abiertas", "Abrir el Administrador de tareas"],
    respuesta: 2,
  },
  {
    id: 7,
    categoria: "atajos",
    pregunta: "¿Qué hace el atajo Ctrl + F?",
    opciones: ["Aplicar negrita al texto", "Abrir la función de búsqueda", "Crear un archivo nuevo", "Formatear la celda"],
    respuesta: 1,
  },
  {
    id: 8,
    categoria: "atajos",
    pregunta: "¿Qué hace el atajo Ctrl + X?",
    opciones: ["Copiar el texto", "Pegar el texto", "Cortar el texto seleccionado", "Cerrar el archivo"],
    respuesta: 2,
  },
  {
    id: 9,
    categoria: "atajos",
    pregunta: "¿Qué hace el atajo Ctrl + Y?",
    opciones: ["Deshacer la última acción", "Rehacer la última acción", "Seleccionar todo", "Guardar como"],
    respuesta: 1,
  },
  {
    id: 10,
    categoria: "atajos",
    pregunta: "¿Qué hace el atajo Windows + D?",
    opciones: ["Abrir el menú de inicio", "Mostrar el Escritorio (minimiza todas las ventanas)", "Abrir el Explorador de archivos", "Bloquear la pantalla"],
    respuesta: 1,
  },
  // --- GOOGLE SHEETS VS EXCEL (10 preguntas) ---
  {
    id: 11,
    categoria: "sheets-vs-excel",
    pregunta: "¿Cuál de estas herramientas es 100% en la nube y no requiere instalación?",
    opciones: ["Microsoft Excel", "Google Sheets", "Ambas", "Ninguna"],
    respuesta: 1,
  },
  {
    id: 12,
    categoria: "sheets-vs-excel",
    pregunta: "¿Qué lenguaje de scripting usa Google Sheets para automatizar tareas?",
    opciones: ["Visual Basic for Applications (VBA)", "Python", "Google Apps Script (JavaScript)", "TypeScript"],
    respuesta: 2,
  },
  {
    id: 13,
    categoria: "sheets-vs-excel",
    pregunta: "¿Qué lenguaje de macros usa Microsoft Excel?",
    opciones: ["Google Apps Script", "Python", "JavaScript", "Visual Basic for Applications (VBA)"],
    respuesta: 3,
  },
  {
    id: 14,
    categoria: "sheets-vs-excel",
    pregunta: "¿Cuál permite colaboración en tiempo real con múltiples usuarios simultáneamente de forma nativa?",
    opciones: ["Solo Excel con Microsoft 365", "Solo Google Sheets", "Ambas por igual", "Ninguna"],
    respuesta: 1,
  },
  {
    id: 15,
    categoria: "sheets-vs-excel",
    pregunta: "¿Cuál de estas funciones existe en Google Sheets pero NO en Excel?",
    opciones: ["VLOOKUP / BUSCARV", "IMPORTRANGE", "SUMA / SUM", "PROMEDIO / AVERAGE"],
    respuesta: 1,
  },
  {
    id: 16,
    categoria: "sheets-vs-excel",
    pregunta: "¿Cómo se llama la función de búsqueda vertical en Google Sheets y Excel respectivamente en español?",
    opciones: ["IMPORTRANGE y BUSCAR", "BUSCARV en ambas", "BUSCARV y VLOOKUP", "XLOOKUP y BUSCARX"],
    respuesta: 1,
  },
  {
    id: 17,
    categoria: "sheets-vs-excel",
    pregunta: "¿Cuál de estas aplicaciones guarda los archivos automáticamente en Drive?",
    opciones: ["Microsoft Excel", "Google Sheets", "Ambas", "Ninguna"],
    respuesta: 1,
  },
  {
    id: 18,
    categoria: "sheets-vs-excel",
    pregunta: "¿Cuál tiene mayor capacidad para manejar bases de datos muy grandes (millones de filas)?",
    opciones: ["Google Sheets", "Microsoft Excel", "Son iguales", "Depende del sistema operativo"],
    respuesta: 1,
  },
  {
    id: 19,
    categoria: "sheets-vs-excel",
    pregunta: "¿Google Sheets puede importar y exportar archivos en formato .xlsx de Excel?",
    opciones: ["No, son formatos incompatibles", "Sí, puede importar y exportar .xlsx", "Solo puede exportar, no importar", "Solo puede importar, no exportar"],
    respuesta: 1,
  },
  {
    id: 20,
    categoria: "sheets-vs-excel",
    pregunta: "¿Cuál es el porcentaje mínimo de respuestas correctas para aprobar este examen?",
    opciones: ["70%", "75%", "80%", "90%"],
    respuesta: 2,
  },
];

export const PUNTAJE_APROBATORIO = 0.8; // 80%
export const TOTAL_PREGUNTAS = PREGUNTAS.length;
