"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { LogIn, BarChart2, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#inicio",      label: "Inicio" },
  { href: "#modulos",     label: "Módulos" },
  { href: "#metodologia", label: "Metodología" },
  { href: "#pensum",      label: "Calendario" },
];

const SECTION_IDS = ["inicio", "modulos", "metodologia", "pensum"];

export default function Navbar() {
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection Observer para sección activa
  useEffect(() => {
    observerRef.current?.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  function handleNav(href: string) {
    setMobileOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#080808]/80 backdrop-blur-xl border-b border-white/8 shadow-lg shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-xs font-black text-white shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform">
              D
            </span>
            <span className="font-bold text-lg tracking-tight text-white">
              Datos<span className="text-orange-400">Y</span>Logica
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => {
              const id = href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={href}>
                  <button
                    onClick={() => handleNav(href)}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "text-orange-400"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 rounded-lg bg-orange-500/10 border border-orange-500/20" />
                    )}
                    <span className="relative">{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* CTA buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/admin"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 border border-white/8 transition-all duration-200"
            >
              <BarChart2 size={14} />
              Docente
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 shadow-lg shadow-orange-500/25 transition-all duration-200 hover:shadow-orange-500/40 hover:scale-105"
            >
              <LogIn size={14} />
              Acceder
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 pt-16">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative glass-strong mx-4 mt-2 rounded-2xl p-6 animate-fade-up">
            <ul className="space-y-1 mb-6">
              {NAV_LINKS.map(({ href, label }) => {
                const id = href.replace("#", "");
                const isActive = active === id;
                return (
                  <li key={href}>
                    <button
                      onClick={() => handleNav(href)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition ${
                        isActive
                          ? "bg-orange-500/15 text-orange-400 border border-orange-500/20"
                          : "text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      {label}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex gap-3">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-gray-300 border border-white/10 hover:bg-white/5 transition"
              >
                <BarChart2 size={14} />
                Docente
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg shadow-orange-500/25 transition"
              >
                <LogIn size={14} />
                Acceder
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
