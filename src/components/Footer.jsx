import { FiFacebook, FiInstagram, FiMapPin, FiMail, FiPhone, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";

const WA_COTIZACION_GENERAL = `https://wa.me/5493517368376?text=${encodeURIComponent(
  "Hola FRGREPUESTOS 👋 Quiero consultar por un repuesto/servicio (atención de lun. a vie. de 9 a 16 hs):\n- Marca, modelo y año:\n- Repuesto o falla/service:\n- Código o foto (si tenés):"
)}`;

const socials = [
  {
    label: "WhatsApp",
    href: WA_COTIZACION_GENERAL,
    img: "/img/logos/logowhatsapp.png",
    icon: <FaWhatsapp />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/frgrepuestos/",
    img: "/img/logos/logoinstagram.png",
    icon: <FiInstagram />,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61562034547817",
    img: "/img/logos/logofacebook.png",
    icon: <FiFacebook />,
  },
];

const navLinks = [
  { to: "/nosotros",  label: "Nosotros" },
  { to: "/productos", label: "Productos" },
  { to: "/servicios", label: "Servicios" },
  { to: "/contacto",  label: "Contacto" },
  { to: "/#frgred",   label: "🔥 Programa FRGRED", highlight: true },
];

export default function Footer() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  /**
   * Scroll suave a #frgred desde cualquier ruta.
   * - Si ya estamos en "/": scroll directo con offset de header.
   * - Si estamos en otra ruta: navega a "/#frgred" y ScrollHandler en App.jsx
   *   espera a que el elemento aparezca en el DOM para hacer el scroll.
   */
  const handleFrgredClick = (e) => {
    e.preventDefault();
    if (pathname === "/") {
      const headerH = document.querySelector("header")?.offsetHeight ?? 64;
      const el = document.getElementById("frgred");
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - headerH - 8;
        window.scrollTo({ top, behavior: "smooth" });
      }
    } else {
      navigate("/#frgred");
    }
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="container-frg py-12">
        {/* Top row */}
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link to="/" aria-label="FRGREPUESTOS - Inicio">
              <img
                src="/img/logos/logofrgrepuestos.png"
                alt="FRG Repuestos"
                className="h-10 w-auto object-contain mb-3"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </Link>
            <p className="text-sm text-[var(--muted)] leading-7 max-w-xs">
              Repuestos multimarca y soluciones automotrices en Córdoba Capital,
              trabajando junto a Instrumental Luciano.
            </p>
            <div className="mt-4 space-y-2 text-sm text-[var(--muted)]">
              <div className="flex items-start gap-2">
                <FiMapPin className="mt-0.5 flex-shrink-0 text-[var(--frg-red)]" />
                <span>Mariano Fragueiro 653 · B° Ducasse · Córdoba Capital</span>
              </div>
              <a href="mailto:frgrepuestos@gmail.com" className="flex items-center gap-2 hover:text-[var(--frg-red)] transition-colors">
                <FiMail className="text-[var(--frg-red)]" />
                frgrepuestos@gmail.com
              </a>
              <a href="tel:3517368376" className="flex items-center gap-2 hover:text-[var(--frg-red)] transition-colors">
                <FiPhone className="text-[var(--frg-red)]" />
                351 736 8376
              </a>
              <div className="flex items-start gap-2 pt-2 border-t border-[var(--border)]">
                <FiClock className="mt-0.5 flex-shrink-0 text-[var(--frg-red)]" />
                <div className="text-xs leading-5">
                  <strong className="block text-[var(--text)] font-bold">Lunes a viernes de 9:00 a 16:00 hs</strong>
                  <span className="text-[var(--muted)]">Mensajes recibidos fuera de ese horario se responden en el siguiente día hábil.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[.18em] text-[var(--muted)] mb-4">Navegación</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  {link.highlight ? (
                    // FRGRED: necesita scroll suave hacia #frgred en Home
                    <button
                      type="button"
                      onClick={handleFrgredClick}
                      className="text-sm font-black text-[var(--frg-red)] transition hover:brightness-110 bg-transparent border-0 p-0 cursor-pointer"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      to={link.to}
                      className="text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--frg-red)]"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Redes */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[.18em] text-[var(--muted)] mb-4">Seguinos</h3>
            <div className="flex flex-col gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center gap-3 group"
                  onClick={() => console.log(`click: footer-${social.label.toLowerCase()}`)}
                >
                  <span className="grid h-9 w-9 place-items-center rounded-[8px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] transition group-hover:-translate-y-1 group-hover:border-[var(--frg-red)] group-hover:text-[var(--frg-red)]">
                    <img
                      src={social.img}
                      alt={social.label}
                      className="h-5 w-5 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextElementSibling.style.display = "block";
                      }}
                    />
                    <span style={{ display: "none" }}>{social.icon}</span>
                  </span>
                  <span className="text-sm font-semibold text-[var(--muted)] group-hover:text-[var(--frg-red)] transition-colors">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
          <p className="text-xs text-[var(--muted)]">
            © 2026 · FRGREPUESTOS · Todos los derechos reservados
          </p>
          <p className="text-xs text-[var(--muted)]">
            Página diseñada por <strong className="text-[var(--text)]">ZadikDesign</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}