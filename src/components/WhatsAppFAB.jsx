import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import styles from "./WhatsAppFAB.module.css";

/**
 * WhatsAppFAB — botón flotante de WhatsApp persistente.
 *
 * Lógica de visibilidad:
 *  1. Se muestra recién tras 300px de scroll (los CTAs de portada ya quedaron arriba).
 *  2. Se oculta automáticamente cuando el footer entra en el viewport
 *     (IntersectionObserver), para no tapar el contenido del pie de página.
 *  3. z-index: 40 → queda por debajo del header sticky (z-50) y del menú mobile.
 *
 * Accesibilidad:
 *  - Es un <a> real (no un <button>), abre WhatsApp en nueva pestaña.
 *  - aria-label descriptivo.
 *  - :focus-visible con outline visible.
 *  - Tooltip visible en foco de teclado (no solo hover).
 */

const WA_URL = `https://wa.me/5493517368376?text=${encodeURIComponent(
  "Hola FRGREPUESTOS 👋 Quiero consultar por un repuesto/servicio (atención de lun. a vie. de 9 a 16 hs):\n- Marca, modelo y año:\n- Repuesto o falla/service:\n- Código o foto (si tenés):"
)}`;

const SCROLL_THRESHOLD = 300; // px antes de mostrar el FAB

export default function WhatsAppFAB() {
  const [scrolled, setScrolled] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  // Muestra el FAB una vez que el usuario scrolleó suficiente
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // evaluación inicial
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Oculta el FAB cuando el footer entra en el viewport
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterInView(entry.isIntersecting),
      { threshold: 0.05 } // se activa apenas 5% del footer es visible
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const isVisible = scrolled && !footerInView;

  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noreferrer"
      className={`${styles.fab} ${isVisible ? styles.fabVisible : ""}`}
      aria-label="Consultar por WhatsApp — FRGREPUESTOS"
      title="Consultar por WhatsApp"
      onClick={() => console.log("click: whatsapp-fab")}
    >
      <FaWhatsapp className={styles.fabIcon} aria-hidden="true" />
      <span className={styles.fabLabel}>WhatsApp</span>
    </a>
  );
}

