import React from "react";

export default function Contact() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState("idle"); // 'idle' | 'sending' | 'success' | 'error'

  function encode(data) {
    return Object.keys(data)
      .map((key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
      .join("&");
  }

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode({ "form-name": "contact", name, email, message }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al enviar");
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      })
      .catch(() => setStatus("error"));
  }

  return (
    <section id="contact" className="relative py-16 bg-slate-950 scroll-mt-24">
      <div className="container px-6 md:px-8 mx-auto flex md:flex-nowrap flex-wrap gap-6">
        <div className="lg:w-2/3 md:w-1/2 w-full min-h-[22rem] bg-slate-900 rounded-xl overflow-hidden flex items-end justify-start relative border border-slate-800">
          <iframe
            width="100%"
            height="100%"
            title="Ubicación Villa del Parque, Buenos Aires"
            className="absolute inset-0"
            style={{ filter: "invert(92%) hue-rotate(180deg) contrast(0.9) opacity(0.55)" }}
            loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-58.505%2C-34.618%2C-58.475%2C-34.595&layer=mapnik&marker=-34.6065%2C-58.4905"
          />
          <div className="bg-slate-900/95 backdrop-blur relative flex flex-wrap py-6 px-6 sm:px-8 rounded-xl shadow-md border border-slate-800 m-4 w-full sm:w-auto">
            <div className="lg:w-1/2 pr-6">
              <h2 className="title-font font-semibold text-slate-200 tracking-widest text-xs">
                UBICACIÓN
              </h2>
              <p className="mt-1 text-slate-300 text-sm">
                Villa del Parque, CABA <br />
                Buenos Aires, Argentina
              </p>
            </div>
            <div className="lg:w-1/2 lg:pl-6 mt-4 lg:mt-0">
              <h2 className="title-font font-semibold text-slate-200 tracking-widest text-xs">
                EMAIL
              </h2>
              <a
                href="mailto:n.enriquemolinari@gmail.com"
                className="text-indigo-300 hover:text-indigo-200 leading-relaxed text-sm underline"
              >
                n.enriquemolinari@gmail.com
              </a>
              <h2 className="title-font font-semibold text-slate-200 tracking-widest text-xs mt-4">
                MODALIDAD
              </h2>
              <p className="leading-relaxed text-slate-300 text-sm">Remoto / Híbrido (AR &amp; Global)</p>
            </div>
          </div>
        </div>

        <form
          name="contact"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="lg:w-1/3 md:w-1/2 flex flex-col md:ml-auto w-full md:py-4 mt-4 md:mt-0"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden">
            <label>
              No completar: <input name="bot-field" />
            </label>
          </p>

          <h2 className="text-slate-50 sm:text-4xl text-3xl mb-2 font-semibold title-font tracking-tight">
            Contacto
          </h2>
          <div className="h-0.5 w-12 bg-indigo-500/70 rounded mb-5"></div>

          <p className="leading-relaxed mb-5 text-slate-300 text-sm">
            ¿Tenés un proyecto de integración, automatización o desarrollo Full Stack? Escribime y lo charlamos.
          </p>

          <div className="flex flex-wrap justify-start mb-5 gap-3">
            <a
              href="https://www.linkedin.com/in/nahuel-enrique-molinari"
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-white bg-emerald-600 border-0 py-2 px-4 focus:outline-none hover:bg-emerald-500 rounded text-sm shadow-sm transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Feyenoord515"
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-white bg-indigo-600 border-0 py-2 px-4 focus:outline-none hover:bg-indigo-500 rounded text-sm shadow-sm transition-colors"
            >
              GitHub
            </a>
          </div>

          <div className="relative mb-4">
            <label htmlFor="name" className="leading-7 text-sm text-slate-300">
              Nombre
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-800/70 rounded border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-slate-100 py-2 px-3 leading-8 transition-colors duration-200 ease-in-out"
            />
          </div>

          <div className="relative mb-4">
            <label htmlFor="email" className="leading-7 text-sm text-slate-300">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-800/70 rounded border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-slate-100 py-2 px-3 leading-8 transition-colors duration-200 ease-in-out"
            />
          </div>

          <div className="relative mb-4">
            <label htmlFor="message" className="leading-7 text-sm text-slate-300">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-slate-800/70 rounded border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 h-32 text-base outline-none text-slate-100 py-2 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out"
            />
          </div>

          {status === "success" && (
            <p className="mb-3 text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded px-3 py-2">
              ¡Mensaje enviado! Te respondo a la brevedad.
            </p>
          )}
          {status === "error" && (
            <p className="mb-3 text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded px-3 py-2">
              No se pudo enviar el formulario. Podés escribirme directo a n.enriquemolinari@gmail.com.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="text-white bg-indigo-600 border-0 py-2.5 px-6 focus:outline-none hover:bg-indigo-500 disabled:opacity-60 rounded text-sm font-medium shadow-sm transition-colors"
          >
            {status === "sending" ? "Enviando..." : "Enviar mensaje"}
          </button>
        </form>
      </div>
    </section>
  );
}
