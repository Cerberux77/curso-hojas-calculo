"use client";

import { useState } from "react";
import {
  Lock, CheckCircle2, XCircle, Users, RefreshCw,
  ClipboardList, PlayCircle, KeyRound, Keyboard, FileSpreadsheet,
} from "lucide-react";
import { ADMIN_PASSWORD, ESTUDIANTES } from "@/lib/estudiantes";
import { PREGUNTAS } from "@/lib/preguntas";
import ExamenView from "@/components/ExamenView";

interface ResultadoExamen {
  nombre: string;
  fecha: string;
  puntaje: number;
  total: number;
  aprobado: boolean;
  respuestas: number[];
}

type Datos = Record<string, ResultadoExamen>;

type Tab = "resultados" | "clave" | "simular";

export default function AdminPanel() {
  const [autenticado, setAutenticado] = useState(false);
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [datos, setDatos] = useState<Datos>({});
  const [cargando, setCargando] = useState(false);
  const [detalleAbierto, setDetalleAbierto] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("resultados");
  const [simularKey, setSimularKey] = useState(0); // reinicia el examen de prueba

  function login(e: React.FormEvent) {
    e.preventDefault();
    if (pass === ADMIN_PASSWORD) {
      setAutenticado(true);
      cargarDatos();
    } else {
      setError("Contraseña incorrecta.");
    }
  }

  function cargarDatos() {
    setCargando(true);
    fetch("/api/respuestas")
      .then((r) => r.json())
      .then((d: Datos) => {
        setDatos(d);
        setCargando(false);
      })
      .catch(() => setCargando(false));
  }

  if (!autenticado) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gray-800 border border-gray-700 mb-4">
              <Lock size={24} className="text-gray-300" />
            </div>
            <h1 className="text-2xl font-extrabold text-white">
              Panel Docente
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Acceso restringido al profesor.
            </p>
          </div>
          <form
            onSubmit={login}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-7 space-y-4"
          >
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="Contraseña del docente"
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Acceder
            </button>
          </form>
        </div>
      </div>
    );
  }

  const TABS = [
    { id: "resultados" as Tab, label: "Resultados", icono: Users },
    { id: "clave" as Tab, label: "Clave del Examen", icono: KeyRound },
    { id: "simular" as Tab, label: "Simular Examen", icono: PlayCircle },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Panel del Docente</h1>
            <p className="text-gray-400 text-sm mt-1">Examen diagnóstico — Atajos & Google Sheets vs Excel</p>
          </div>
          {tab === "resultados" && (
            <button
              onClick={cargarDatos}
              disabled={cargando}
              className="flex items-center gap-2 border border-gray-700 hover:bg-gray-800 text-gray-400 hover:text-white px-4 py-2 rounded-lg text-sm transition"
            >
              <RefreshCw size={14} className={cargando ? "animate-spin" : ""} />
              Actualizar
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-900 border border-gray-800 rounded-xl p-1 mb-8 w-fit">
          {TABS.map(({ id, label, icono: Icono }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                tab === id
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Icono size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* ── TAB: RESULTADOS ── */}
        {tab === "resultados" && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Estudiantes", valor: ESTUDIANTES.length, color: "text-white" },
                { label: "Respondieron", valor: Object.keys(datos).length, color: "text-blue-400" },
                { label: "Aprobaron", valor: Object.values(datos).filter((d) => d.aprobado).length, color: "text-emerald-400" },
                { label: "No aprobaron", valor: Object.values(datos).filter((d) => !d.aprobado).length, color: "text-red-400" },
              ].map((stat) => (
                <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-5 text-center">
                  <p className={`text-3xl font-extrabold ${stat.color}`}>{stat.valor}</p>
                  <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
              <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-800">
                <ClipboardList size={16} className="text-gray-400" />
                <h2 className="text-white font-semibold">Resultados por Estudiante</h2>
                <span className="text-xs text-gray-500 ml-1">(haz clic para ver el detalle)</span>
              </div>
              <div className="divide-y divide-gray-800">
                {ESTUDIANTES.map((est) => {
                  const res = datos[est.nombre];
                  const abierto = detalleAbierto === est.nombre;
                  return (
                    <div key={est.nombre}>
                      <div
                        className="flex items-center justify-between px-6 py-4 hover:bg-gray-800/40 cursor-pointer transition"
                        onClick={() => setDetalleAbierto(abierto ? null : est.nombre)}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-9 h-9 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-sm font-bold text-white">
                            {est.nombreCompleto[0].toUpperCase()}
                          </div>
                          <div>
                            <p className="text-white font-medium">{est.nombreCompleto}</p>
                            {res && (
                              <p className="text-gray-500 text-xs">
                                {new Date(res.fecha).toLocaleDateString("es-VE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          {res ? (
                            <>
                              <span className="text-white font-bold">
                                {res.puntaje}/{res.total}
                                <span className="text-gray-500 font-normal ml-1 text-sm">
                                  ({Math.round((res.puntaje / res.total) * 100)}%)
                                </span>
                              </span>
                              {res.aprobado
                                ? <CheckCircle2 size={18} className="text-emerald-400" />
                                : <XCircle size={18} className="text-red-400" />}
                            </>
                          ) : (
                            <span className="text-gray-600 text-sm italic">Pendiente</span>
                          )}
                        </div>
                      </div>
                      {abierto && res && (
                        <div className="px-6 pb-6 bg-gray-950/50">
                          <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3 pt-4">
                            Detalle pregunta a pregunta
                          </p>
                          <div className="grid md:grid-cols-2 gap-2">
                            {PREGUNTAS.map((p, i) => {
                              const correcta = res.respuestas[i] === p.respuesta;
                              return (
                                <div
                                  key={p.id}
                                  className={`flex items-start gap-3 p-3 rounded-lg text-xs ${
                                    correcta
                                      ? "bg-emerald-900/20 border border-emerald-800/30"
                                      : "bg-red-900/20 border border-red-800/30"
                                  }`}
                                >
                                  {correcta
                                    ? <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                                    : <XCircle size={14} className="text-red-400 shrink-0 mt-0.5" />}
                                  <div>
                                    <p className="text-gray-300 mb-0.5">{i + 1}. {p.pregunta}</p>
                                    {!correcta && (
                                      <p className="text-red-300">
                                        Respondió: {p.opciones[res.respuestas[i]] ?? "—"} &bull; Correcta:{" "}
                                        <span className="text-emerald-300">{p.opciones[p.respuesta]}</span>
                                      </p>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* ── TAB: CLAVE DEL EXAMEN ── */}
        {tab === "clave" && (
          <div className="space-y-4">
            <p className="text-gray-400 text-sm mb-6">
              Todas las preguntas con la respuesta correcta marcada en verde.
            </p>
            {PREGUNTAS.map((p) => (
              <div key={p.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 shrink-0 ${
                      p.categoria === "atajos"
                        ? "bg-blue-700/30 text-blue-300"
                        : "bg-emerald-700/30 text-emerald-300"
                    }`}
                  >
                    {p.categoria === "atajos" ? <Keyboard size={11} /> : <FileSpreadsheet size={11} />}
                    {p.categoria === "atajos" ? "Atajo" : "Sheets/Excel"}
                  </span>
                  <h3 className="text-white font-semibold text-sm">
                    {p.id}. {p.pregunta}
                  </h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                  {p.opciones.map((op, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm border ${
                        idx === p.respuesta
                          ? "bg-emerald-900/30 border-emerald-600/50 text-emerald-300 font-semibold"
                          : "bg-gray-800/40 border-gray-700/50 text-gray-500"
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        idx === p.respuesta ? "bg-emerald-600 text-white" : "bg-gray-700 text-gray-400"
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      {op}
                      {idx === p.respuesta && <CheckCircle2 size={14} className="ml-auto text-emerald-400" />}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── TAB: SIMULAR EXAMEN ── */}
        {tab === "simular" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-400 text-sm">
                Haz el examen en modo prueba. <span className="text-yellow-400">Los resultados NO se guardan.</span>
              </p>
              <button
                onClick={() => setSimularKey((k) => k + 1)}
                className="flex items-center gap-2 border border-gray-700 hover:bg-gray-800 text-gray-400 hover:text-white px-4 py-2 rounded-lg text-sm transition"
              >
                <RefreshCw size={13} />
                Reiniciar
              </button>
            </div>
            <ExamenView
              key={simularKey}
              nombreEstudiante="docente"
              yaRespondio={false}
              resultadoPrevio={null}
              modoDocente={true}
            />
          </div>
        )}
      </div>
    </div>
  );
}
