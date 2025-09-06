import React, { useEffect, useState } from "react";
import { Building2, Factory, FileText, PhoneCall, Mail, MapPin, Menu, X, CheckCircle2, ChevronRight, ArrowRight, Hammer, Shield, BadgeCheck, ClipboardList, Facebook, Instagram, Linkedin, Send, MessageCircle } from "lucide-react";

export default function JUBRALLanding() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "#servicios", label: "Servicios" },
    { href: "#valores", label: "Nosotros" },
    { href: "#proyectos", label: "Proyectos" },
    { href: "#contacto", label: "Contacto" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "bg-white/80 backdrop-blur border-b border-slate-200" : "bg-transparent"}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="size-9 rounded-xl bg-gradient-to-br from-sky-600 to-blue-800 grid place-items-center text-white shadow-lg">
              <Hammer className="size-5" />
            </div>
            <div className="leading-none">
              <div className="font-bold tracking-wide text-slate-900">JUBRAL</div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500">Ingeniería & Construcción</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                {n.label}
              </a>
            ))}
            <a href="#contacto" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-4 py-2 text-sm font-semibold shadow hover:bg-blue-700">
              Cotizar ahora <ArrowRight className="size-4" />
            </a>
          </nav>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-slate-100">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="px-4 py-3 space-y-2">
              {navItems.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block px-2 py-2 rounded-lg text-slate-700 hover:bg-slate-100">
                  {n.label}
                </a>
              ))}
              <a href="#contacto" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl bg-blue-600 text-white text-center font-semibold">
                Cotizar ahora
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative pt-28 md:pt-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-50 via-white to-white"/>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
              Excelencia en diseño y ejecución de proyectos <span className="text-blue-700">civiles y metálicos</span>
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Acompañamos a nuestros clientes desde la ingeniería hasta la entrega de obra, con foco en seguridad, calidad y cumplimiento.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#servicios" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-5 py-3 font-semibold shadow hover:bg-blue-700">
                Ver servicios <ChevronRight className="size-4" />
              </a>
              <a href="#contacto" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-800 border border-slate-200 hover:bg-slate-50">
                Solicitar cotización
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 max-w-lg">
              {[
                { k: "+10", v: "Años de experiencia" },
                { k: "+120", v: "Proyectos entregados" },
                { k: "100%", v: "Enfoque en seguridad" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
                  <div className="text-2xl font-black text-slate-900">{s.k}</div>
                  <div className="text-xs text-slate-500">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-800 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,#60a5fa,transparent_30%),radial-gradient(circle_at_80%_60%,#a78bfa,transparent_35%)]"/>
              <div className="absolute inset-0 p-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/5 border border-white/10 backdrop-blur p-4 text-white">
                  <Building2 className="size-6" />
                  <p className="mt-3 text-sm text-white/80">Obras civiles</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 backdrop-blur p-4 text-white">
                  <Factory className="size-6" />
                  <p className="mt-3 text-sm text-white/80">Estructuras metálicas</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 backdrop-blur p-4 text-white col-span-2">
                  <FileText className="size-6" />
                  <p className="mt-3 text-sm text-white/80">Informes y estudios técnicos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">Servicios</h2>
          <p className="mt-3 text-slate-600 max-w-2xl">Soluciones integrales para tu proyecto, de punta a punta.</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              icon={<Building2 className="size-6" />}
              title="Proyectos civiles"
              bullets={["Movimiento de tierras", "Obras viales y urbanas", "Edificaciones industriales"]}
            />
            <ServiceCard
              icon={<Factory className="size-6" />}
              title="Proyectos metálicos"
              bullets={["Fabricación y montaje", "Estructuras y naves", "Mantenimiento industrial"]}
            />
            <ServiceCard
              icon={<FileText className="size-6" />}
              title="Informes técnicos"
              bullets={["Estudios de ingeniería", "Supervisión de obra", "Asesoría especializada"]}
            />
          </div>
        </div>
      </section>

      {/* Valores / Nosotros */}
      <section id="valores" className="py-20 bg-gradient-to-b from-white to-blue-50/40 border-y border-slate-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <ValueCard icon={<Shield className="size-6 text-blue-700" />} title="Seguridad" desc="Protocolos rigurosos y cultura preventiva en cada etapa del proyecto." />
            <ValueCard icon={<BadgeCheck className="size-6 text-blue-700" />} title="Calidad" desc="Ejecución con estándares y control permanente para resultados superiores." />
            <ValueCard icon={<ClipboardList className="size-6 text-blue-700" />} title="Cumplimiento" desc="Planificación y seguimiento para entregas a tiempo y dentro del presupuesto." />
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section id="proyectos" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">Proyectos destacados</h2>
              <p className="mt-3 text-slate-600 max-w-2xl">Una muestra de obras recientes en sector industrial y minería.</p>
            </div>
            <a href="#contacto" className="hidden md:inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-800">Solicitar portafolio <ArrowRight className="size-4"/></a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProjectCard key={i} idx={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-12 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-black">¿Listos para construir tu próxima obra?</h3>
              <p className="mt-2 text-white/70">Conversemos tu necesidad y presentemos una propuesta técnica y económica.</p>
            </div>
            <div className="flex md:justify-end">
              <a href="#contacto" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold shadow hover:bg-blue-700">
                Solicitar cotización <ChevronRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-20 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">Contacto</h2>
            <p className="mt-3 text-slate-600">Cuéntanos brevemente tu proyecto. Te responderemos a la brevedad.</p>

            <div className="mt-6 space-y-4">
              <ContactRow icon={<PhoneCall className="size-5" />} title="Teléfono" value="(01) 123-4567" />
              <ContactRow icon={<Mail className="size-5" />} title="Email" value="contacto@jubral.com" />
              <ContactRow icon={<MapPin className="size-5" />} title="Dirección" value="Av. Industrial 123, Lima" />
            </div>

            <div className="mt-8 flex items-center gap-3 text-slate-500">
              <a className="p-2 rounded-lg hover:bg-slate-100" href="#" aria-label="Facebook"><Facebook className="size-5"/></a>
              <a className="p-2 rounded-lg hover:bg-slate-100" href="#" aria-label="Instagram"><Instagram className="size-5"/></a>
              <a className="p-2 rounded-lg hover:bg-slate-100" href="#" aria-label="LinkedIn"><Linkedin className="size-5"/></a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 rounded-2xl border border-slate-200 p-4 md:p-6 bg-slate-50">
              <label className="grid gap-1">
                <span className="text-sm font-medium">Nombre</span>
                <input required placeholder="Nombre completo" className="h-11 rounded-xl border border-slate-300 px-3 focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Email</span>
                <input type="email" required placeholder="correo@empresa.com" className="h-11 rounded-xl border border-slate-300 px-3 focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </label>
              <label className="grid gap-1 sm:col-span-2">
                <span className="text-sm font-medium">Teléfono</span>
                <input placeholder="Número de contacto" className="h-11 rounded-xl border border-slate-300 px-3 focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </label>
              <label className="grid gap-1 sm:col-span-2">
                <span className="text-sm font-medium">Mensaje</span>
                <textarea required rows={5} placeholder="Cuéntanos brevemente tu necesidad" className="rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </label>
              <div className="sm:col-span-2 flex items-center gap-3">
                <button className="inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-5 py-3 font-semibold shadow hover:bg-blue-700" type="submit">
                  <Send className="size-4"/> Enviar mensaje
                </button>
                {sent && (
                  <span className="inline-flex items-center gap-2 text-green-700 text-sm"><CheckCircle2 className="size-4"/> Mensaje enviado</span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm">© {new Date().getFullYear()} JUBRAL. Todos los derechos reservados.</div>
          <div className="text-sm">Diseño por JUBRAL · <a href="#contacto" className="underline decoration-slate-500 hover:text-white">Contáctanos</a></div>
        </div>
      </footer>

      {/* WhatsApp / CTA móvil */}
      <a title="WhatsApp" href="#contacto" className="fixed bottom-24 right-4 hidden sm:flex items-center gap-2 rounded-full bg-green-500 text-white px-4 py-3 shadow-lg hover:bg-green-600">
        <MessageCircle className="size-5"/> WhatsApp
      </a>
      <a href="#contacto" className="fixed bottom-4 inset-x-4 md:hidden rounded-2xl bg-blue-600 text-white text-center py-3 font-semibold shadow-lg">
        Cotizar ahora
      </a>
    </div>
  );
}

function ServiceCard({ icon, title, bullets }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 hover:shadow-lg transition-shadow">
      <div className="size-11 rounded-xl bg-blue-600/10 text-blue-700 grid place-items-center">{icon}</div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-slate-600">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2"><CheckCircle2 className="size-4 mt-0.5 text-blue-600"/> <span>{b}</span></li>
        ))}
      </ul>
    </div>
  );
}

function ValueCard({ icon, title, desc }) {
  return (
    <div className="rounded-2xl bg-white p-6 border border-slate-200">
      <div className="size-11 rounded-xl bg-blue-50 text-blue-700 grid place-items-center">{icon}</div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function ProjectCard({ idx }) {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-gradient-to-br from-slate-800 to-blue-900 text-white h-56">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(1200px_400px_at_-10%_-20%,#60a5fa,transparent),radial-gradient(800px_300px_at_120%_120%,#a78bfa,transparent)]"/>
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <div className="text-sm text-white/80">Proyecto #{idx}</div>
        <div className="font-semibold">Estructuras metálicas / Civil</div>
      </div>
    </div>
  );
}

function ContactRow({ icon, title, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-lg bg-blue-50 text-blue-700">{icon}</div>
      <div>
        <div className="text-xs uppercase tracking-wide text-slate-500">{title}</div>
        <div className="font-medium">{value}</div>
      </div>
    </div>
  );
}
