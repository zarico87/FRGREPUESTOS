import { FaWhatsapp } from "react-icons/fa";
import Seo from "../components/Seo";
import Carousel from "../components/Carousel";
import styles from "./Products.module.css";
import cardStyles from "../components/ItemCard.module.css";

const products = [
  {
    title: "Tren Delantero",
    description: "Componentes para suspensión y dirección, pensados para mantener seguridad y confort en cada kilómetro.",
    image: "/img/REPUESTOS/trendelantero.png",
    tag: "Suspensión",
  },
  {
    title: "Kit de Distribución",
    description: "Correas, tensores y componentes para el mantenimiento del sistema de distribución de tu motor.",
    image: "/img/REPUESTOS/kitdistribucion.jpeg",
    tag: "Motor",
  },
  {
    title: "Kits de Embrague",
    description: "Opciones multimarca para reemplazos y mantenimiento del sistema de embrague.",
    image: "/img/REPUESTOS/kitdeembrague.jpeg",
    tag: "Transmisión",
  },
  {
    title: "Filtros y Aceites",
    description: "Filtros y lubricantes para acompañar el mantenimiento periódico del vehículo.",
    image: "/img/REPUESTOS/filtrosyaceites.png",
    tag: "Mantenimiento",
  },
  {
    title: "Amortiguadores",
    description: "Soluciones para recuperar estabilidad, confort y respuesta en la conducción.",
    image: "/img/REPUESTOS/amortiguadores.jpg",
    tag: "Suspensión",
  },
  {
    title: "Frenos",
    description: "Pastillas, discos y componentes para el sistema de frenado. Seguridad ante todo.",
    image: "/img/REPUESTOS/frenos.jpeg",
    tag: "Seguridad",
  },
  {
    title: "Bombas de Agua",
    description: "Componentes para el circuito de refrigeración y mantenimiento preventivo del motor.",
    image: "/img/REPUESTOS/bombadeagua.jpeg",
    tag: "Refrigeración",
  },
  {
    title: "Autopartes Multimarca",
    description: "Variedad de piezas y accesorios para distintas marcas y modelos. Consultanos.",
    image: "/img/REPUESTOS/optica.png",
    tag: "General",
  },
];

function waUrl(title) {
  const msg = `Hola FRGREPUESTOS 👋 Busco cotización de un repuesto. Te paso los datos:\n- Vehículo (marca / modelo / año):\n- Pieza que necesito: ${title}\n- ¿Retiro en Mariano Fragueiro 653 (B° Ducasse) o envío? (Horario: lun. a vie. de 9 a 16 hs)`;
  return `https://wa.me/5493517368376?text=${encodeURIComponent(msg)}`;
}

export default function Products() {

  return (
    <>
      <Seo
        title="Productos"
        description="FRGREPUESTOS: repuestos multimarca en Córdoba Capital. Tren delantero, distribución, embrague, filtros, aceites, amortiguadores, frenos, bombas de agua y autopartes."
        path="/productos"
      />

      {/* HERO */}
      <section className={styles.pageHero}>
        <div className={`container-frg ${styles.pageHeroInner}`}>
          <span className={styles.eyebrow}>Catálogo</span>
          <h1 className={styles.pageTitle}>Repuestos para cada necesidad</h1>
          <p className={styles.pageSubtitle}>
            Una selección de nuestras principales categorías. Consultanos por marca, modelo, año
            y motorización — te ayudamos a encontrar la opción adecuada con retiro en local o envíos.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-slate-200 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
            <span>⏰ <strong>Horario de atención:</strong> Lunes a viernes de 9:00 a 16:00 hs (mensajes fuera de horario se responden el siguiente día hábil).</span>
          </div>
        </div>
      </section>

      {/* GRID DE PRODUCTOS */}
      <section className="container-frg section-pad">
        <div className={styles.grid}>
          {products.map((product, index) => (
            <article
              key={product.title}
              id={`product-card-${index}`}
              className={cardStyles.card}
              style={{ "--delay": `${index * 60}ms` }}
            >
              <div className={cardStyles.imageWrap}>
                <img
                  src={product.image}
                  alt={product.title}
                  className={cardStyles.image}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = "/img/placeholder.svg"; }}
                />
                <span className={cardStyles.number}>{String(index + 1).padStart(2, "0")}</span>
                <span className={cardStyles.tag}>{product.tag}</span>
              </div>
              <div className={cardStyles.content}>
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                {/* CTA explícito — único punto de disparo, evita taps accidentales en mobile */}
                <a
                  href={waUrl(product.title)}
                  target="_blank"
                  rel="noreferrer"
                  className={cardStyles.ctaLink}
                  aria-label={`Consultar por WhatsApp: ${product.title}`}
                  onClick={() => console.log(`click: product-wa-${product.title}`)}
                >
                  <FaWhatsapp className={cardStyles.ctaIcon} />
                  Consultar por WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* CARRUSEL DE MARCAS */}
        <div className={styles.carouselWrapper}>
          <Carousel />
        </div>
      </section>
    </>
  );
}