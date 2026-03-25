"use client";

import { useState } from "react";
import { MessageCircle, X, Users, Phone } from "lucide-react";

// ─── CONFIGURACIÓN ────────────────────────────────────────────────────────────
// 1. Crea el grupo de WhatsApp con todos los estudiantes y profesores
// 2. Ve a Configuración del grupo → Enlace de invitación → Copiar enlace
// 3. Reemplaza el valor de GROUP_LINK con tu enlace real
const GROUP_LINK = "https://chat.whatsapp.com/ExqXYkB8WNJ0IRynKI23PM";

const PROFESORES = [
  { nombre: "Manuel Vera",    numero: "584141333305" },
  { nombre: "Jean Arteaga",   numero: "584142743886" },
];
// ─────────────────────────────────────────────────────────────────────────────

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* Panel desplegable */}
      {open && (
        <div className="glass-strong rounded-2xl p-4 w-72 shadow-2xl shadow-black/50 animate-fade-up">
          <p className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
            <MessageCircle size={15} className="text-green-400" />
            Contactar
          </p>

          {/* Grupo de clase */}
          <a
            href={GROUP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 transition mb-2 group"
          >
            <div className="w-9 h-9 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center shrink-0">
              <Users size={15} className="text-green-400" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold group-hover:text-green-300 transition">
                Grupo de Clase
              </p>
              <p className="text-gray-500 text-xs">Todos los estudiantes y profesores</p>
            </div>
          </a>

          <div className="border-t border-white/8 my-3" />
          <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Profesores</p>

          {/* Contactos individuales */}
          {PROFESORES.map((p) => (
            <a
              key={p.numero}
              href={`https://wa.me/${p.numero}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/8 transition group mb-1"
            >
              <div className="w-9 h-9 rounded-full bg-orange-500/15 border border-orange-500/25 flex items-center justify-center shrink-0 text-sm font-bold text-orange-400">
                {p.nombre[0]}
              </div>
              <div>
                <p className="text-white text-sm font-medium group-hover:text-orange-300 transition">
                  {p.nombre}
                </p>
                <p className="text-gray-600 text-xs flex items-center gap-1">
                  <Phone size={10} />
                  +{p.numero}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* Botón principal */}
      <button
        onClick={() => setOpen(!open)}
        className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #25d366, #128c7e)",
          boxShadow: "0 8px 32px rgba(37,211,102,0.4)",
        }}
        aria-label="Contactar por WhatsApp"
      >
        {/* Ping animado */}
        {!open && (
          <span
            className="absolute inset-0 rounded-full animate-ping-slow"
            style={{ background: "rgba(37,211,102,0.3)" }}
          />
        )}
        {open ? (
          <X size={22} className="text-white" />
        ) : (
          <MessageCircle size={22} className="text-white fill-white" />
        )}
      </button>
    </div>
  );
}
