import Link from "next/link";
import { ArrowRight, ExternalLink, Clock, Calendar, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-20">

      {/* ── Orbes de fondo ── */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {/* Orbe naranja principal */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full animate-float"
          style={{
            background: "radial-gradient(ellipse at center, rgba(249,115,22,0.18) 0%, rgba(245,158,11,0.08) 50%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Orbe ámbar izquierda */}
        <div
          className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full animate-float-slow"
          style={{
            background: "radial-gradient(ellipse at center, rgba(245,158,11,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Orbe rojo/naranja derecha */}
        <div
          className="absolute bottom-1/4 right-0 w-[350px] h-[350px] rounded-full animate-float"
          style={{
            background: "radial-gradient(ellipse at center, rgba(239,68,68,0.08) 0%, transparent 70%)",
            filter: "blur(50px)",
            animationDelay: "3s",
          }}
        />
        {/* Grid sutil */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Línea diagonal decorativa */}
        <div
          className="absolute top-0 right-1/4 w-px h-full opacity-[0.06]"
          style={{ background: "linear-gradient(180deg, transparent, rgba(249,115,22,0.8), transparent)" }}
        />
      </div>

      {/* ── Contenido ── */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full glass border border-orange-500/20 animate-fade-up">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-orange-400">
            <Clock size={12} />
            16 Horas · Miércoles 10:00 AM
          </span>
          <span className="w-px h-3 bg-white/20" />
          <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
            <Zap size={12} className="text-amber-400" />
            Datos &amp; Automatización
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-6 animate-fade-up delay-100">
          <span className="text-white">Programación</span>
          <br />
          <span className="text-white">para resolver </span>
          <span className="gradient-text">problemas</span>
          <br />
          <span className="gradient-text">reales.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-up delay-200">
          Domina el sistema operativo, las hojas de cálculo y escribe tus primeros scripts
          en <span className="text-white font-medium">Google Apps Script</span> y{" "}
          <span className="text-white font-medium">Python</span> para automatizar
          trabajo y preparar datos para la{" "}
          <span className="text-orange-400 font-medium">Inteligencia Artificial.</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up delay-300">
          <Link
            href="/login"
            className="group inline-flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-white text-base bg-gradient-to-r from-orange-500 to-amber-500 shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-200"
          >
            Acceder al Curso
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="https://ia-clases-fca2.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-gray-300 text-base glass hover:bg-white/8 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200"
          >
            Clase de IA (11:00 AM)
            <ExternalLink size={14} />
          </a>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-12 animate-fade-up delay-400">
          {[
            { valor: "16", label: "Semanas" },
            { valor: "4",  label: "Módulos" },
            { valor: "4",  label: "Estudiantes" },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center">
              {i > 0 && null}
              <p className="text-4xl font-black gradient-text">{stat.valor}</p>
              <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up delay-500">
        <span className="text-xs text-gray-600 uppercase tracking-widest">Explorar</span>
        <div className="w-px h-12 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-full"
            style={{
              background: "linear-gradient(180deg, transparent, #f97316, transparent)",
              animation: "float 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
