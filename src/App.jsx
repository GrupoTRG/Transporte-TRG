import { useState, useCallback, lazy, Suspense } from "react";
import {
  BrowserRouter,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Lightbox from "./components/Lightbox";
import useSiteInteractions from "./useSiteInteractions";
import Chatbot from "./components/Chatbot";
const Home = lazy(() => import("./pages/Home"));
const Nosotros = lazy(() => import("./pages/Nosotros"));
const TransporteContenedores = lazy(
  () => import("./pages/TransporteContenedores"),
);
const TransporteRefrigerados = lazy(
  () => import("./pages/TransporteRefrigerados"),
);
const AlmacenajeCarga = lazy(() => import("./pages/AlmacenajeCarga"));
const ConexionContenedores = lazy(() => import("./pages/ConexionContenedores"));
const ConsolidadoContenedores = lazy(
  () => import("./pages/ConsolidadoContenedores"),
);
const ClientesTestimonios = lazy(() => import("./pages/ClientesTestimonios"));
const TerminalValparaiso = lazy(() => import("./pages/TerminalValparaiso"));
const TerminalSanAntonio = lazy(() => import("./pages/TerminalSanAntonio"));
const TrabajaNosotros = lazy(() => import("./pages/TrabajaNosotros"));
const Contacto = lazy(() => import("./pages/Contacto"));
import routes from "./routes.json";
const pages = {
  Home,
  Nosotros,
  TransporteContenedores,
  TransporteRefrigerados,
  AlmacenajeCarga,
  ConexionContenedores,
  ConsolidadoContenedores,
  ClientesTestimonios,
  TerminalValparaiso,
  TerminalSanAntonio,
  TrabajaNosotros,
  Contacto,
};
function PageContent({ Page, pageKey }) {
  useSiteInteractions(pageKey);
  return <Page />;
}
function Site() {
  const location = useLocation();
  const navigate = useNavigate();
  const [gallery, setGallery] = useState(null);
  const [index, setIndex] = useState(0);
  const close = useCallback(() => setGallery(null), []);
  const route = routes.find(
    (r) =>
      decodeURI(r.route) ===
      decodeURI(location.pathname.replace(/\/$/, "") || "/"),
  );
  const Page = route ? pages[route.name] : null;
  document.title = route?.title || "Página no encontrada — TRG";

  function handleClick(event) {
    const a = event.target.closest("a");
    if (
      !a ||
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      a.target === "_blank" ||
      a.hasAttribute("download")
    )
      return;
    const href = a.getAttribute("href");
    if (!href) return;
    if (a.closest(".galeria") && /\.(jpe?g|png|webp)$/i.test(href)) {
      event.preventDefault();
      const photos = [
        ...new Set(
          [...a.closest(".galeria").querySelectorAll("a[href]")].map((e) =>
            e.getAttribute("href"),
          ),
        ),
      ];
      setGallery(photos);
      setIndex(photos.indexOf(href));
      return;
    }
    if (a.hasAttribute("data-bs-toggle") || a.hasAttribute("data-bs-dismiss"))
      return;
    if (href.startsWith("/") && !href.startsWith("//")) {
      event.preventDefault();
      document.querySelector(".offcanvas.show .cerrar")?.click();
      navigate(href);
      window.scrollTo({ top: 0, behavior: "instant" });
      const hash = new URL(href, window.location.origin).hash;
      if (hash)
        requestAnimationFrame(() =>
          document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }),
        );
    }
  }
  return (
    <div onClick={handleClick}>
      <Header />
      <main key={location.pathname}>
        {location.pathname === "/certificaciones" ? (
          <Navigate to="/nosotros#certificaciones" replace />
        ) : Page ? (
          <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
            <PageContent Page={Page} pageKey={location.pathname} />
          </Suspense>
        ) : (
          <div className="not-found">
            <h1>Página no encontrada</h1>
            <a href="/">Volver al inicio</a>
          </div>
        )}
      </main>
      <Footer />
      <Chatbot />
      {gallery && (
        <Lightbox
          photos={gallery}
          index={index}
          setIndex={setIndex}
          close={close}
        />
      )}
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
