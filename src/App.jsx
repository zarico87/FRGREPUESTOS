import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFAB from "./components/WhatsAppFAB";
import Home from "./pages/Home";
import Nosotros from "./pages/Nosotros";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

/**
 * ScrollHandler — reemplaza ScrollToTop.
 *
 * Lógica:
 *  - Si la URL tiene hash (ej. /#frgred): espera a que el elemento exista
 *    en el DOM usando un polling de 50ms (máx. 20 intentos = ~1s) y luego
 *    hace scrollIntoView suave. No usa setTimeout fijo.
 *  - Si no hay hash: scroll al tope como antes.
 *
 * Se dispara con cada cambio de pathname + hash.
 */
function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = hash.slice(1); // quita el "#"
    let attempts = 0;

    const timer = setInterval(() => {
      const el = document.getElementById(id);
      if (el) {
        // Offset para compensar el header sticky (~64px)
        const headerH = document.querySelector("header")?.offsetHeight ?? 64;
        const top = el.getBoundingClientRect().top + window.scrollY - headerH - 8;
        window.scrollTo({ top, behavior: "smooth" });
        clearInterval(timer);
      }
      if (++attempts >= 20) clearInterval(timer); // abandona tras ~1s
    }, 50);

    return () => clearInterval(timer);
  }, [pathname, hash]);

  return null;
}

export default function App({ dark, onToggleTheme }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] transition-colors duration-300 overflow-x-hidden w-full relative">
      <Header dark={dark} onToggleTheme={onToggleTheme} />
      <ScrollHandler />
      <main className="flex-1">
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/nosotros"   element={<Nosotros />} />
          <Route path="/productos"  element={<Products />} />
          <Route path="/servicios"  element={<Services />} />
          <Route path="/contacto"   element={<Contact />} />
          <Route path="/404"        element={<NotFound />} />
          <Route path="*"           element={<Navigate to="/404" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}