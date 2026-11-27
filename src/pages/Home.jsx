import { FiArrowRight, FiFacebook, FiInstagram, FiMapPin, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Seo from "../components/Seo";
import Button from "../components/Button";
import Carousel from "../components/Carousel";
import FrgRedSection from "../components/FrgRedSection";

const HOME_WA_URL = `https://wa.me/5493517368376?text=${encodeURIComponent(
  "Hola FRGREPUESTOS 👋 Quiero consultar por un repuesto/servicio (atención de lun. a vie. de 9 a 16 hs):\n- Marca, modelo y año:\n- Repuesto o falla/service:\n- Código o foto (si tenés):"
)}`;

export default function Home() {
  return (
    <>
      <Seo
        title="Repuestos y servicios automotrices"
        description="FRGREPUESTOS: repuestos multimarca y servicios automotrices en Córdoba Capital. Trabajamos articuladamente con Instrumental Luciano — más de 50 años de experiencia."
        path="/"
      />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        {/* Fondo decorativo premium */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(circle at 85% 15%, rgba(238,46,46,.14) 0%, transparent 32%),
              radial-gradient(circle at 8% 85%, rgba(5,61,90,.12) 0%, transparent 32%),
              radial-gradient(circle at 50% 50%, rgba(162,171,170,.06) 0%, transparent 60%)
            `,
          }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: "radial-gradient(circle, var(--border) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="container-frg relative grid min-h-[640px] items-center gap-12 py-16 lg:grid-cols-[1fr_1fr]">
          {/* Left */}
          <div className="page-enter">
            <span className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-black uppercase tracking-[.15em] text-[var(--frg-red)]">
              Córdoba Capital · Multimarca
            </span>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[.95] tracking-[-.05em] sm:text-6xl lg:text-7xl">
              Repuestos que te ayudan a{" "}
              <span className="text-[var(--frg-red)]">seguir adelante.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Encontrá repuestos y soluciones para tu vehículo con atención cercana,
              experiencia y variedad multimarca. Trabajamos junto a{" "}
              <strong className="text-[var(--text)]">Instrumental Luciano</strong> con más de{" "}
              <strong className="text-[var(--text)]">50 años de trayectoria</strong>.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/productos" id="btn-hero-productos">
                Ver productos <FiArrowRight />
              </Button>
              <Button to="/contacto" variant="secondary" id="btn-hero-contacto">
                Hacer una consulta
              </Button>
            </div>
            <div className="mt-9 flex flex-wrap gap-5 text-sm font-bold text-[var(--muted)]">
              <span className="flex items-center gap-2">
                <FiMapPin /> Mariano Fragueiro 653 · B° Ducasse
              </span>
              <span className="flex items-center gap-2">
                <FiClock /> Lun. a vie. de 9:00 a 16:00 hs
              </span>
              <span>● Atención personalizada</span>
            </div>
          </div>

          {/* Right — Hero image */}
          <div className="relative mx-auto w-full max-w-[600px] group">
            <div className="relative overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-2 shadow-2xl transition duration-500 hover:shadow-[0_20px_50px_rgba(238,46,46,0.18)]">
              <img
                src="/img/hero.png"
                alt="FRGREPUESTOS - Repuestos y servicios automotrices"
                className="w-full h-auto rounded-[14px] object-cover transition duration-500 group-hover:scale-[1.02]"
                loading="eager"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-xl backdrop-blur-md">
              <strong className="block text-base font-black text-[var(--frg-red)]">Multimarca</strong>
              <span className="text-xs font-bold text-[var(--muted)]">Calidad + variedad + confianza</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CARRUSEL DE MARCAS ── */}
      <Carousel />

      {/* ── NOSOTROS (resumen) ── */}
      <section className="container-frg py-20" id="nosotros">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <span className="text-xs font-black uppercase tracking-[.2em] text-[var(--frg-red)]">Nosotros</span>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Un equipo que entiende de autos.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/nosotros" variant="secondary" id="btn-home-nosotros">
                Conocernos <FiArrowRight />
              </Button>
            </div>
          </div>
          <div className="space-y-5 text-base leading-8 text-[var(--muted)]">
            <p>
              En FRGREPUESTOS nos gusta hacer las cosas de manera simple: escuchar qué
              necesitás, ayudarte a encontrar el repuesto correcto y acompañarte en el proceso.
            </p>
            <p>
              Trabajamos de manera articulada con{" "}
              <strong className="text-[var(--text)]">Instrumental Luciano</strong>, un taller con
              más de <strong className="text-[var(--text)]">50 años de experiencia</strong> en la
              zona de <strong className="text-[var(--text)]">Bv. Las Heras, Córdoba Capital</strong>.
            </p>
            <p>
              Seguinos en redes para ver los trabajos que realizamos y mandarnos tus consultas
              directamente. 😊
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                id="btn-home-instagram"
                className="inline-flex items-center gap-2 rounded-[9px] border border-[var(--border)] px-4 py-3 font-bold transition hover:border-[var(--frg-red)] hover:text-[var(--frg-red)]"
                href="https://www.instagram.com/frgrepuestos/"
                target="_blank"
                rel="noreferrer"
                onClick={() => console.log("click: home-instagram")}
              >
                <FiInstagram /> @frgrepuestos
              </a>
              <a
                id="btn-home-facebook"
                className="inline-flex items-center gap-2 rounded-[9px] border border-[var(--border)] px-4 py-3 font-bold transition hover:border-[var(--frg-red)] hover:text-[var(--frg-red)]"
                href="https://www.facebook.com/profile.php?id=61562034547817"
                target="_blank"
                rel="noreferrer"
                onClick={() => console.log("click: home-facebook")}
              >
                <FiFacebook /> Frgrepuestos
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMA FRGRED ── */}
      <FrgRedSection />

      {/* ── BENEFICIOS ── */}
      <section className="border-y border-[var(--border)] bg-[var(--surface-2)]">
        <div className="container-frg grid gap-6 py-16 md:grid-cols-3">
          {[
            ["01", "Atención cercana", "Te orientamos con información clara para que puedas tomar la mejor decisión."],
            ["02", "Variedad multimarca", "Repuestos y autopartes para distintas marcas y modelos del mercado."],
            ["03", "Soluciones integrales", "FRGREPUESTOS + Instrumental Luciano para acompañar todas las necesidades de tu vehículo."],
          ].map(([number, title, text]) => (
            <div key={number} className="border-l-2 border-[var(--frg-red)] pl-5">
              <span className="text-xs font-black text-[var(--frg-red)]">{number}</span>
              <h3 className="mt-2 text-xl font-black">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ASESORAMIENTO Y WHATSAPP ── */}
      <section className="container-frg py-20">
        <div className="rounded-[16px] border border-[var(--border)] bg-[var(--frg-navy)] p-8 text-white sm:p-12">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <span className="text-xs font-black uppercase tracking-[.2em] text-[var(--frg-silver)]">
                ¿Necesitás asesoramiento o presupuesto?
              </span>
              <h2 className="mt-3 text-3xl font-black">
                Contanos qué vehículo tenés y qué necesitás.
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-slate-200">
                Escribinos por WhatsApp o completá el formulario de contacto para recibir un <strong className="text-white">15% OFF de bienvenida en mano de obra</strong> para tu vehículo en nuestro taller articulado con Instrumental Luciano.
              </p>
              <p className="mt-2 text-xs text-slate-300">
                ⏰ <strong>Horario de atención:</strong> Lunes a viernes de 9:00 a 16:00 hs. (Mensajes recibidos fuera de ese horario se responden en el siguiente día hábil).
              </p>
              <p className="mt-1 text-xs text-slate-400">
                ¿Buscás beneficios en repuestos? Conocé en esta misma página el <a href="/#frgred" className="text-white underline font-semibold hover:text-[var(--frg-red)]">Programa FRGRED de referidos</a> (15% OFF en repuestos y 20% OFF en mano de obra al sumar 5 referidos concretados).
              </p>
            </div>
            <a
              id="btn-home-whatsapp"
              href={HOME_WA_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[9px] bg-[var(--frg-red)] px-6 py-3 font-black text-white transition hover:-translate-y-0.5 hover:brightness-95"
              onClick={() => console.log("click: home-whatsapp")}
            >
              <FaWhatsapp size={20} /> Consultar por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}