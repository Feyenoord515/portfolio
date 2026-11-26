import { ArrowRightIcon, MenuIcon, XIcon } from "@heroicons/react/solid";
import React from "react";
import CvDownload from "./CvDownload.jsx";

const NAV_LINKS = [
  { href: "#experience", label: "Experiencia" },
  { href: "#integrations", label: "Integraciones" },
  { href: "#current-projects", label: "Producción" },
  { href: "#case-studies", label: "Casos" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Primeros pasos" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="backdrop-blur bg-slate-900/85 sticky top-0 z-30 border-b border-slate-800">
      <div className="container mx-auto flex flex-wrap p-4 items-center justify-between gap-3">
        <a
          href="#about"
          className="title-font font-semibold text-white text-lg tracking-wide hover:text-indigo-300 transition-colors"
        >
          Nahuel Enrique Molinari
        </a>

        <nav className="hidden md:flex items-center gap-6 text-slate-300 text-sm">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <CvDownload />

          <a
            href="https://github.com/Feyenoord515"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center bg-indigo-600 hover:bg-indigo-500 text-white border-0 py-2 px-3 rounded text-sm shadow-sm transition-colors"
          >
            GitHub
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center bg-slate-800 border border-slate-700 py-2 px-3 hover:bg-slate-700 rounded text-sm text-slate-100 transition-colors"
          >
            Hablemos
            <ArrowRightIcon className="w-4 h-4 ml-1" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-slate-800 bg-slate-900/95 px-4 py-3 flex flex-col gap-2 text-slate-300 text-sm">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 px-2 rounded hover:bg-slate-800 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2 border-t border-slate-800">
            <a
              href="https://github.com/Feyenoord515"
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center bg-indigo-600 hover:bg-indigo-500 text-white py-2 px-3 rounded text-sm"
            >
              GitHub
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-100 py-2 px-3 rounded text-sm"
            >
              Hablemos
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
