import { CodeIcon, ExternalLinkIcon } from "@heroicons/react/solid";
import React from "react";
import { projects } from "../data.js";

export default function Projects() {
  return (
    <section id="projects" className="bg-slate-950 text-slate-300 body-font scroll-mt-24">
      <div className="container px-6 md:px-8 py-16 mx-auto lg:px-24">
        <div className="flex flex-col w-full mb-12 text-center">
          <CodeIcon className="mx-auto inline-block w-10 mb-4 text-indigo-400" />
          <h2 className="sm:text-4xl text-3xl font-semibold title-font mb-2 text-slate-50 tracking-tight">
            Primeros pasos (archivo 2022–2023)
          </h2>
          <div className="h-0.5 w-12 bg-indigo-500/70 rounded mb-6 mx-auto"></div>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-slate-300">
            Muestras de mis primeros proyectos (post bootcamp). Hoy mi foco está en integraciones, middleware, analítica e-commerce y automatización con Node.js, SAP Service Layer, MongoDB y React.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              key={project.title}
              className="group bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 rounded-xl overflow-hidden flex flex-col transition-colors"
            >
              <div className="relative h-48 w-full overflow-hidden bg-slate-800">
                <img
                  alt={project.title}
                  className="object-cover object-center h-full w-full group-hover:scale-105 transition-transform duration-300"
                  src={project.image}
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="tracking-widest text-xs font-medium text-emerald-400 uppercase">
                    {project.subtitle}
                  </span>
                  <ExternalLinkIcon className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed line-clamp-4">
                  {project.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
