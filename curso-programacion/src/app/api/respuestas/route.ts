import { NextRequest } from "next/server";
import fs from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "data", "respuestas.json");

interface ResultadoExamen {
  nombre: string;
  fecha: string;
  puntaje: number;
  total: number;
  aprobado: boolean;
  respuestas: number[];
}

type Respuestas = Record<string, ResultadoExamen>;

function leerDatos(): Respuestas {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    return JSON.parse(raw) as Respuestas;
  } catch {
    return {};
  }
}

function guardarDatos(datos: Respuestas): void {
  fs.writeFileSync(DATA_PATH, JSON.stringify(datos, null, 2), "utf-8");
}

export async function GET() {
  const datos = leerDatos();
  return Response.json(datos);
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as ResultadoExamen;

  if (!body.nombre || !Array.isArray(body.respuestas)) {
    return Response.json({ error: "Datos inválidos" }, { status: 400 });
  }

  const datos = leerDatos();
  datos[body.nombre.toLowerCase()] = {
    nombre: body.nombre,
    fecha: new Date().toISOString(),
    puntaje: body.puntaje,
    total: body.total,
    aprobado: body.aprobado,
    respuestas: body.respuestas,
  };
  guardarDatos(datos);

  return Response.json({ ok: true });
}
