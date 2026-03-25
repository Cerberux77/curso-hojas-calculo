"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  Send,
  Keyboard,
  FileSpreadsheet,
} from "lucide-react";
import { PREGUNTAS, PUNTAJE_APROBATORIO, TOTAL_PREGUNTAS } from "@/lib/preguntas";

interface Props {
  nombreEstudiante: string;
  yaRespondio: boolean;
  resultadoPrevio?: {
    puntaje: number;
    total: number;
    aprobado: boolean;
    fecha: string;
  } | null;
  modoDocente?: boolean;
}

export default function ExamenView({ nombreEstudiante, yaRespondio, resultadoPrevio, modoDocente = false }: Props) {
  const router = useRouter();
  const [respuestas, setRespuestas] = useState<(number | null)[]>(
    Array(TOTAL_PREGUNTAS).fill(null)
  );
  const [actual, setActual] = useState(0);
  const [enviado, setEnviado] = useState(yaRespondio);
  const [resultado, setResultado] = useState<{
    puntaje: number;
    total: number;
    aprobado: boolean;
  } | null>(
    resultadoPrevio
      ? {
          puntaje: resultadoPrevio.puntaje,
          total: resultadoPrevio.total,
          aprobado: resultadoPrevio.aprobado,
        }
      : null
  );
  const [enviando, setEnviando] = useState(false);

  const pregunta = PREGUNTAS[actual];
  const respondidas = respuestas.filter((r) => r !== null).length;
  const progreso = (respondidas / TOTAL_PREGUNTAS) * 100;

  function seleccionar(opcionIdx: number) {
    if (enviado) return;
    const nuevas = [...respuestas];
    nuevas[actual] = opcionIdx;
    setRespuestas(nuevas);
  }

  async function enviarExamen() {
    if (respondidas < TOTAL_PREGUNTAS) return;
    setEnviando(true);

    const correctas = PREGUNTAS.reduce((acc, p, i) => {
      return acc + (respuestas[i] === p.respuesta ? 1 : 0);
    }, 0);

    const res = {
      puntaje: correctas,
      total: TOTAL_PREGUNTAS,
      aprobado: correctas / TOTAL_PREGUNTAS >= PUNTAJE_APROBATORIO,
    };

    if (!modoDocente) {
      await fetch("/api/respuestas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreEstudiante,
          puntaje: res.puntaje,
          total: res.total,
          aprobado: res.aprobado,
          respuestas,
        }),
      });
    }

    setResultado(res);
    setEnviado(true);
    setEnviando(false);
  }

  if (enviado && resultado) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-6 text-center">
        <div
          className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
            resultado.aprobado
              ? "bg-emerald-600/20 border-2 border-emerald-500"
              : "bg-red-600/20 border-2 border-red-500"
          }`}
        >
          {resultado.aprobado ? (
            <CheckCircle2 size={40} className="text-emerald-400" />
          ) : (
            <XCircle size={40} className="text-red-400" />
          )}
        </div>

        <h2
          className={`text-4xl font-extrabold mb-2 ${
            resultado.aprobado ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {resultado.aprobado ? "¡Aprobado!" : "No aprobado"}
        </h2>

        <p className="text-gray-400 mb-6">
          Obtuviste{" "}
          <span className="text-white font-bold text-xl">
            {resultado.puntaje}/{resultado.total}
          </span>{" "}
          respuestas correctas (
          {Math.round((resultado.puntaje / resultado.total) * 100)}%)
        </p>

        <div
          className={`rounded-xl border p-4 mb-8 text-sm ${
            resultado.aprobado
              ? "bg-emerald-900/20 border-emerald-700/40 text-emerald-300"
              : "bg-red-900/20 border-red-700/40 text-red-300"
          }`}
        >
          {resultado.aprobado
            ? "Superaste el umbral de 80%. Tus resultados han sido registrados."
            : `Necesitabas al menos ${Math.ceil(TOTAL_PREGUNTAS * PUNTAJE_APROBATORIO)} respuestas correctas (80%). Habla con tu docente.`}
        </div>

        <button
          onClick={() => modoDocente ? router.push("/admin") : router.push(`/estudiante/${nombreEstudiante}`)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          {modoDocente ? "Volver al panel" : "Volver a mi perfil"}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      {/* Header del examen */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-gray-400">
            Pregunta{" "}
            <span className="text-white font-bold">{actual + 1}</span> de{" "}
            <span className="text-white font-bold">{TOTAL_PREGUNTAS}</span>
          </p>
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 ${
              pregunta.categoria === "atajos"
                ? "bg-blue-700/30 text-blue-300"
                : "bg-emerald-700/30 text-emerald-300"
            }`}
          >
            {pregunta.categoria === "atajos" ? (
              <Keyboard size={12} />
            ) : (
              <FileSpreadsheet size={12} />
            )}
            {pregunta.categoria === "atajos"
              ? "Atajos de Teclado"
              : "Google Sheets vs Excel"}
          </span>
        </div>
        {/* Barra de progreso */}
        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${((actual + 1) / TOTAL_PREGUNTAS) * 100}%` }}
          />
        </div>
        <p className="text-xs text-gray-600 mt-2">
          {respondidas} de {TOTAL_PREGUNTAS} respondidas
        </p>
      </div>

      {/* Tarjeta de pregunta */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 mb-6">
        <h3 className="text-xl font-bold text-white mb-6">
          {actual + 1}. {pregunta.pregunta}
        </h3>
        <div className="space-y-3">
          {pregunta.opciones.map((opcion, idx) => {
            const seleccionada = respuestas[actual] === idx;
            return (
              <button
                key={idx}
                onClick={() => seleccionar(idx)}
                className={`w-full text-left px-5 py-4 rounded-xl border text-sm font-medium transition-all duration-150 ${
                  seleccionada
                    ? "bg-blue-600/20 border-blue-500 text-white"
                    : "bg-gray-800/50 border-gray-700 text-gray-300 hover:border-gray-500 hover:bg-gray-800"
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold mr-3 ${
                    seleccionada
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-400"
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                {opcion}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navegación */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActual(Math.max(0, actual - 1))}
          disabled={actual === 0}
          className="flex items-center gap-2 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition text-sm font-medium"
        >
          <ChevronLeft size={16} />
          Anterior
        </button>

        {/* Indicadores de preguntas */}
        <div className="hidden sm:flex gap-1.5 flex-wrap justify-center max-w-xs">
          {PREGUNTAS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActual(i)}
              className={`w-7 h-7 rounded-md text-xs font-bold transition ${
                i === actual
                  ? "bg-blue-600 text-white"
                  : respuestas[i] !== null
                  ? "bg-gray-700 text-white"
                  : "bg-gray-800 text-gray-600"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {actual < TOTAL_PREGUNTAS - 1 ? (
          <button
            onClick={() => setActual(Math.min(TOTAL_PREGUNTAS - 1, actual + 1))}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition text-sm font-medium"
          >
            Siguiente
            <ChevronRight size={16} />
          </button>
        ) : (
          <button
            onClick={enviarExamen}
            disabled={respondidas < TOTAL_PREGUNTAS || enviando}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-5 py-2.5 rounded-lg transition text-sm shadow-lg shadow-emerald-600/20"
          >
            <Send size={14} />
            {enviando ? "Enviando..." : "Enviar Examen"}
          </button>
        )}
      </div>
    </div>
  );
}
