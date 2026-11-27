import {
  FiTool, FiZap, FiDroplet, FiActivity,
  FiShield, FiSearch, FiTruck, FiDisc, FiSettings
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Seo from "../components/Seo";
import styles from "./Services.module.css";

const services = [
  {
    icon: <FiTool />,
    title: "Reparación de tableros",
    description: "Diagnóstico y reparación de instrumental de tablero para recuperar su correcto funcionamiento.",
    tag: "Electrónica",
  },
  {
    icon: <FiZap />,
    title: "Iluminación de tableros",
    description: "Revisión y solución de problemas de iluminación e indicadores del panel de instrumentos.",
    tag: "Eléctrico",
  },
  {
    icon: <FiActivity />,
    title: "Reparación de limpiaparabrisas",
    description: "Revisión del sistema de limpiaparabrisas y reparación de fallas mecánicas o eléctricas.",
    tag: "Sistemas",
  },
  {
    icon: <FiDroplet />,
    title: "Service de filtros y aceite",
    description: "Mantenimiento periódico para cuidar el motor y prolongar su buen funcionamiento.",
    tag: "Mantenimiento",
  },
  {
    icon: <FiSettings />,
    title: "DPF OFF y EGR para diésel",
    description: "Servicio orientado a sistemas electrónicos de vehículos diésel, sujeto a diagnóstico y normativa.",
    tag: "Diésel",
  },
  {
    icon: <FiSearch />,
    title: "Scaneo y eliminación de fallas",
    description: "Diagnóstico electrónico y revisión de códigos de falla con equipo de escaneo profesional.",
    tag: "Diagnóstico",
  },
  {
    icon: <FiTruck />,
    title: "Asistencia para compra de vehículos",
    description: "Acompañamiento técnico para revisar el estado del vehículo antes de comprarlo.",
    tag: "Asesoría",
  },
  {
    icon: <FiShield />,
    title: "Service de frenos",
    description: "Revisión y mantenimiento completo del sistema de frenos y sus componentes.",
    tag: "Seguridad",
  },
  {
    icon: <FiDisc />,
    title: "Mecánica ligera",
    description: "Trabajos de mantenimiento y reparación general para necesidades frecuentes del vehículo.",
    tag: "General",
  },
];

function waUrl(title) {
  const msg = `Hola FRGREPUESTOS 👋 Necesito asesoramiento o turno/consulta por mi vehículo (lun. a vie. de 9 a 16 hs):\n- Vehículo (marca / modelo / año):\n- Qué está haciendo o qué service necesitás: ${title}`;
  return `https://wa.me/5493517368376?text=${encodeURIComponent(msg)}`;
}

const SERVICE_GENERAL_WA_URL = `https://wa.me/5493517368376?text=${encodeURIComponent(
  "Hola FRGREPUESTOS 👋 Necesito asesoramiento o turno/consulta por mi vehículo (lun. a vie. de 9 a 16 hs):\n- Vehículo (marca / modelo / año):\n- Qué está haciendo o qué service necesitás:"
)}`;

export default function Services() {
  return (
    <>
      <Seo
        title="Servicios"
        description="Servicios automotrices FRGREPUESTOS: tableros, limpiaparabrisas, service filtros y aceite, DPF OFF EGR, escaneo de fallas, frenos, mecánica ligera y más en Córdoba Capital."
        path="/servicios"
      />

      {/* HERO */}
      <section className={styles.pageHero}>
        <div className={`container-frg ${styles.pageHeroInner}`}>
          <span className={styles.eyebrow}>Servicios</span>
          <h1 className={styles.pageTitle}>Más que repuestos: soluciones</h1>
          <p className={styles.pageSubtitle}>
            Combinamos repuestos, diagnóstico y experiencia con Instrumental Luciano para ayudarte a resolver
            lo que tu vehículo necesita. Consultanos por WhatsApp para turnos y asesoramiento.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-slate-200 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
            <span>⏰ <strong>Horario de atención:</strong> Lunes a viernes de 9:00 a 16:00 hs (mensajes fuera de horario se responden el siguiente día hábil).</span>
          </div>
        </div>
      </section>

      {/* GRID DE SERVICIOS */}
      <section className="container-frg section-pad">
        <div className={styles.grid}>
          {services.map((service, index) => (
            <div
              key={service.title}
              id={`service-card-${index}`}
              className={styles.serviceCard}
              style={{ "--delay": `${index * 60}ms` }}
            >
              <div className={styles.cardIconWrap}>
                <span className={styles.cardIcon}>{service.icon}</span>
                <span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span>
                <div className={styles.cardAccent} />
              </div>
              <div className={styles.cardBody}>
                <h2 className={styles.cardTitle}>{service.title}</h2>
                <p className={styles.cardDesc}>{service.description}</p>
                {/* CTA explícito — único disparador de WhatsApp, evita taps accidentales */}
                <a
                  href={waUrl(service.title)}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.cardCta}
                  aria-label={`Consultar por WhatsApp: ${service.title}`}
                  onClick={() => console.log(`click: service-wa-${service.title}`)}
                >
                  <FaWhatsapp className={styles.ctaIcon} />
                  Consultar
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaText}>
            <h3>¿Necesitás un servicio para tu auto?</h3>
            <p>Escribinos por WhatsApp y coordinamos tu turno con Instrumental Luciano.</p>
            <span className="block mt-1 text-xs text-slate-300">
              ⏰ Atención de lun. a vie. de 9:00 a 16:00 hs (mensajes fuera de horario se responden el siguiente día hábil).
            </span>
          </div>
          <a
            id="btn-servicios-whatsapp"
            href={SERVICE_GENERAL_WA_URL}
            target="_blank"
            rel="noreferrer"
            className={styles.ctaBtn}
            onClick={() => console.log("click: servicios-whatsapp")}
          >
            <FaWhatsapp size={20} /> Escribinos por WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}