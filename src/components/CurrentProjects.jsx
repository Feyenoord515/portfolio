import { DesktopComputerIcon, LockClosedIcon, ArrowsExpandIcon, XIcon } from "@heroicons/react/solid";
import React from "react";
import { currentProjects } from "../data.js";

function BrowserPreview({ project, onZoom }) {
  const [imgError, setImgError] = React.useState(false);
  const [viewIdx, setViewIdx] = React.useState(0);
  const views = Array.isArray(project.views) && project.views.length > 0 ? project.views : null;
  const activeImage = views ? views[viewIdx].image : project.image;
  const activeLabel = views ? views[viewIdx].label : null;

  return (
    <div className="rounded-lg overflow-hidden border border-slate-700/80 bg-slate-950 shadow-inner">
      {/* Barra superior estilo navegador */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-900 border-b border-slate-800 gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70 flex-shrink-0"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70 flex-shrink-0"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 flex-shrink-0"></span>
          <span className="ml-2 text-[11px] text-slate-400 font-mono truncate">
            {project.domainLabel}
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {views && (
            <div className="inline-flex rounded bg-slate-800 p-0.5 border border-slate-700">
              {views.map((v, idx) => (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => {
                    setImgError(false);
                    setViewIdx(idx);
                  }}
                  className={`px-2 py-0.5 text-[10px] rounded transition-colors ${
                    idx === viewIdx
                      ? "bg-indigo-600 text-white font-medium"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {v.label.replace("Vista ", "")}
                </button>
              ))}
            </div>
          )}
          <span className="inline-flex items-center gap-1 text-[10px] text-amber-300/90 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
            <LockClosedIcon className="w-3 h-3" />
            Uso interno
          </span>
        </div>
      </div>

      {/* Área de captura o fallback limpio */}
      <div className="relative h-52 sm:h-56 bg-slate-900/90 overflow-hidden group">
        {!imgError && activeImage ? (
          <>
            <img
              src={activeImage}
              alt={`Captura de ${project.title}${activeLabel ? ` (${activeLabel})` : ""}`}
              onError={() => setImgError(true)}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <button
              type="button"
              onClick={() => onZoom({ ...project, image: activeImage, activeLabel })}
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-slate-900/85 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs px-2.5 py-1.5 rounded-md border border-slate-700 backdrop-blur transition-colors"
              title="Ampliar captura"
            >
              <ArrowsExpandIcon className="w-3.5 h-3.5" />
              Ampliar
            </button>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40">
            <DesktopComputerIcon className="w-10 h-10 text-indigo-400/70 mb-2" />
            <p className="text-xs font-mono text-slate-300">{project.title}</p>
            <p className="text-[11px] text-slate-500 mt-1">
              Captura pendiente en <code className="text-indigo-300">{activeImage}</code>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CurrentProjects() {
  const [selected, setSelected] = React.useState(null);

  React.useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="current-projects" className="py-16 bg-slate-900 scroll-mt-24">
      <div className="container mx-auto px-6 md:px-8">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-emerald-400 font-medium mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            En producción
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-50 tracking-tight">
            Desarrollos Actuales
          </h2>
          <div className="h-0.5 w-12 bg-indigo-500/70 rounded mt-2 mb-4"></div>
          <p className="text-slate-300 max-w-3xl text-sm md:text-base leading-relaxed">
            Herramientas internas y tableros operativos desarrollados a medida para logística, facturación fiscal, observabilidad de servidores y monitoreo e‑commerce. Los datos sensibles están censurados por confidencialidad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {currentProjects.map((project) => (
            <article
              key={project.title}
              className="bg-slate-800/60 border border-slate-700/70 rounded-xl p-5 flex flex-col gap-4 shadow-sm hover:border-indigo-500/40 transition-colors"
            >
              <BrowserPreview project={project} onZoom={setSelected} />

              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-medium uppercase tracking-wider text-indigo-300">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-slate-900/70 text-slate-200 px-2.5 py-1 rounded border border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${selected.title}`}
        >
          <div
            className="relative max-w-5xl w-full bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <div>
                <h4 className="text-white font-semibold">{selected.title}</h4>
                <p className="text-xs text-slate-400">{selected.category} · Datos sensibles censurados</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Cerrar vista ampliada"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-950 max-h-[80vh] overflow-auto flex items-center justify-center p-2">
              <img
                src={selected.image}
                alt={selected.title}
                className="max-w-full max-h-[75vh] object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
