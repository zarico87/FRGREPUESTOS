import { useState } from "react";
import { FiAlertCircle, FiCheckCircle, FiFacebook, FiInstagram, FiLoader, FiMapPin, FiSend, FiCreditCard, FiExternalLink, FiClock } from "react-icons/fi";
import { FaWhatsapp, FaMoneyBillWave, FaExchangeAlt } from "react-icons/fa";
import { MdOutlinePayment } from "react-icons/md";
import emailjs from "@emailjs/browser";
import Seo from "../components/Seo";
import styles from "./Contact.module.css";

const CONTACT_WA_URL = `https://wa.me/5493517368376?text=${encodeURIComponent(
  "Hola FRGREPUESTOS 👋 Busco cotización de un repuesto. Te paso los datos:\n- Vehículo (marca / modelo / año):\n- Pieza que necesito:\n- ¿Retiro en Mariano Fragueiro 653 (B° Ducasse) o envío? (Horario: lun. a vie. de 9 a 16 hs)"
)}`;

const initialForm = { nombre: "", email: "", telefono: "", consulta: "" };

const EMAILJS_SERVICE_ID = "service_j18q3sj";
const EMAILJS_TEMPLATE_ID = "template_aot3bs9";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "_CCHtNYhc1rbCWkr4";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.nombre.trim()) next.nombre = "Ingresá tu nombre.";
    if (!form.telefono.trim()) next.telefono = "Ingresá tu teléfono.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Ingresá un mail válido.";
    if (form.consulta.trim().length < 10) next.consulta = "Contanos un poco más (mínimo 10 caracteres).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (errors[event.target.name]) {
      setErrors((prev) => ({ ...prev, [event.target.name]: null }));
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError(null);

    const templateParams = {
      nombre: form.nombre,
      name: form.nombre,
      from_name: form.nombre,
      telefono: form.telefono,
      phone: form.telefono,
      email: form.email,
      from_email: form.email,
      reply_to: form.email,
      consulta: form.consulta,
      message: form.consulta,
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY || undefined
      );
      setSucceeded(true);
    } catch (err) {
      console.error("EmailJS submission error:", err);
      setSubmitError(
        "Hubo un problema al enviar tu consulta. Por favor, verificá los datos o contactanos directamente por WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setSucceeded(false);
    setSubmitError(null);
  };

  return (
    <>
      <Seo title="Contacto" description="Contactá a FRGREPUESTOS en Mariano Fragueiro 653, B° Ducasse, Córdoba Capital. WhatsApp, Instagram, Facebook y formulario de consultas." path="/contacto" />
      <section className="container-frg py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-black uppercase tracking-[.2em] text-[var(--frg-red)]">Contacto</span>
          <h1 className="mt-3 text-4xl font-black tracking-tight">Hablemos de tu vehículo</h1>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            Completá el formulario o escribinos por WhatsApp y recibí un <strong>15% OFF de bienvenida en mano de obra</strong> para tu auto en taller.
          </p>
          <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[var(--muted)] bg-[var(--surface-2)] border border-[var(--border)] px-3.5 py-1.5 rounded-full">
            <FiClock className="text-[var(--frg-red)]" />
            <span><strong>Horario de atención:</strong> Lunes a viernes de 9:00 a 16:00 hs (mensajes fuera de horario se responden el siguiente día hábil).</span>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <aside className={styles.infoCard}>
            <div>
              <span className={styles.kicker}>PROMO WEB BIENVENIDA</span>
              <h2>15% OFF en Mano de Obra</h2>
              <p>
                Al completar correctamente el formulario recibís un 15% OFF en mano de obra en taller articulado con Instrumental Luciano.
              </p>
              <div className="mt-3 p-3 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-xs text-[var(--muted)]">
                💡 <strong>¿Buscás descuentos en repuestos?</strong> Sumate a <a href="/#frgred" className="text-[var(--frg-red)] font-bold underline">FRGRED</a>: nuestro programa de referidos otorga 15% OFF en repuestos y 20% OFF en mano de obra al sumar 5 referidos concretados.
              </div>
            </div>

            <div className="space-y-4">
              <div className={styles.infoLine}>
                <FiClock className="text-[var(--frg-red)] flex-shrink-0" />
                <span>
                  <strong>Horario de atención</strong><br />
                  Lunes a viernes de 9:00 a 16:00 hs<br />
                  <span className="text-xs text-[var(--muted)]">Mensajes fuera de horario se responden el siguiente día hábil.</span>
                </span>
              </div>
              <div className={styles.infoLine}><FiMapPin className="text-[var(--frg-red)] flex-shrink-0" /><span><strong>Dirección</strong><br />Mariano Fragueiro 653 · B° Ducasse<br />Córdoba Capital</span></div>
              <a className={styles.infoLine} href={CONTACT_WA_URL} target="_blank" rel="noreferrer"><FaWhatsapp className="text-[var(--frg-red)] flex-shrink-0" /><span><strong>WhatsApp</strong><br />Consultar por cotización o turno</span></a>
              <a className={styles.infoLine} href="https://www.instagram.com/frgrepuestos/" target="_blank" rel="noreferrer"><FiInstagram className="text-[var(--frg-red)] flex-shrink-0" /><span><strong>Instagram</strong><br />@frgrepuestos</span></a>
              <a className={styles.infoLine} href="https://www.facebook.com/profile.php?id=61562034547817" target="_blank" rel="noreferrer"><FiFacebook className="text-[var(--frg-red)] flex-shrink-0" /><span><strong>Facebook</strong><br />FRGREPUESTOS</span></a>
            </div>

            {/* Formas de pago */}
            <div className={styles.paymentSection}>
              <span className={styles.paymentTitle}>Formas de pago</span>
              <div className={styles.paymentGrid}>
                <div className={styles.paymentItem}>
                  <FaMoneyBillWave className={styles.paymentIcon} />
                  <span>Efectivo</span>
                </div>
                <div className={styles.paymentItem}>
                  <FaExchangeAlt className={styles.paymentIcon} />
                  <span>Transferencia</span>
                </div>
                <div className={styles.paymentItem}>
                  <FiCreditCard className={styles.paymentIcon} />
                  <span>Débito</span>
                </div>
                <div className={styles.paymentItem}>
                  <MdOutlinePayment className={styles.paymentIcon} />
                  <span>Crédito</span>
                </div>
              </div>
              <a
                href="https://www.gocuotas.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.goCuotas}
                title="Consultar términos y condiciones en Go Cuotas (sitio oficial)"
              >
                <div className={styles.goCuotasBrand}>
                  <img
                    src="/img/logos/Logogotcuotas.png"
                    alt="GO Cuotas"
                    className={styles.goCuotasLogo}
                  />
                </div>
                <div className={styles.goCuotasContent}>
                  <span className={styles.goCuotasText}>
                    Financiación en cuotas con débito disponible
                  </span>
                  <span className={styles.goCuotasAction}>
                    Ver términos y condiciones <FiExternalLink className={styles.goCuotasLinkIcon} />
                  </span>
                </div>
              </a>
            </div>
          </aside>

          <div className={styles.form}>
            {succeeded ? (
              <div className={styles.successCard}>
                <div className={styles.successIconWrapper}>
                  <FiCheckCircle className={styles.successCardIcon} />
                </div>
                <h3>¡Consulta enviada con éxito!</h3>
                <p>
                  Gracias por comunicarte con <strong>FRGREPUESTOS</strong>. Ya recibimos tus datos y nos pondremos en contacto a la brevedad para asesorarte.
                </p>

                <div className={styles.promoReminder}>
                  <span className={styles.promoBadge}>⚡ BENEFICIO 15% OFF ACTIVADO</span>
                  <p>Tu descuento del 15% OFF en mano de obra quedó registrado para esta solicitud.</p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center gap-2 rounded-[9px] border border-[var(--border)] bg-[var(--surface-2)] px-5 py-2.5 text-sm font-bold text-[var(--text)] transition hover:border-[var(--frg-red)] hover:text-[var(--frg-red)]"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className={styles.formHeader}>
                  <span className={styles.formEyebrow}>
                    FRGREPUESTOS · ATENCIÓN PERSONALIZADA
                  </span>

                  <h2>Solicitá tu presupuesto</h2>

                  <p>
                    Dejanos los datos de tu vehículo y contanos qué necesitás.
                    Nuestro equipo te orientará con la mejor opción.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <label className={styles.field}>
                    <span>Nombre</span>
                    <input
                      id="nombre"
                      name="nombre"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      autoComplete="name"
                      required
                    />
                    {errors.nombre && <small>{errors.nombre}</small>}
                  </label>

                  <label className={styles.field}>
                    <span>Teléfono</span>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="Ingresá el teléfono"
                      autoComplete="tel"
                      required
                    />
                    {errors.telefono && <small>{errors.telefono}</small>}
                  </label>

                  <label className={styles.field}>
                    <span>Mail</span>
                    <input
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="tu@email.com"
                      type="email"
                      autoComplete="email"
                      required
                    />
                    {errors.email && <small>{errors.email}</small>}
                  </label>
                </div>

                <label className={`${styles.field} mt-5`}>
                  <span>Dejanos tu consulta</span>
                  <textarea
                    id="consulta"
                    name="consulta"
                    value={form.consulta}
                    onChange={handleChange}
                    placeholder="Contanos marca, modelo, año y qué necesitás..."
                    rows="7"
                    required
                  />
                  {errors.consulta && <small>{errors.consulta}</small>}
                </label>

                {submitError && (
                  <div className={styles.formErrorBox}>
                    <FiAlertCircle />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 inline-flex items-center gap-2 rounded-[9px] bg-[var(--frg-red)] px-6 py-3 font-black text-white transition hover:-translate-y-0.5 hover:brightness-95 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <FiLoader className="animate-spin" /> Enviando consulta...
                    </>
                  ) : (
                    <>
                      Enviar consulta <FiSend />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="container-frg pb-20">
        <div className="overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]">
          <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-4 font-black">
            <FiMapPin className="text-[var(--frg-red)]" /> Encontranos en Ducasse
          </div>
          <iframe
            title="Ubicación FRGREPUESTOS"
            src="https://www.google.com/maps?q=Mariano+Fragueiro+653,+Córdoba,+Argentina&output=embed"
            className="h-[380px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}