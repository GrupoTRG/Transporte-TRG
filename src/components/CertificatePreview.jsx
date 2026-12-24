import { useEffect, useRef, useState } from "react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = workerUrl;

export default function CertificatePreview({ certificate }) {
  const canvas = useRef(null);
  const viewport = useRef(null);
  const [pdf, setPdf] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [width, setWidth] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const task = getDocument({ url: certificate.pdf, isEvalSupported: false });
    task.promise
      .then((document) => {
        if (active) setPdf(document);
      })
      .catch(() => {
        if (active) {
          setError(
            "No pudimos cargar la vista previa. Puedes abrir el PDF original en otra pestaña.",
          );
          setLoading(false);
        }
      });
    return () => {
      active = false;
      void task.destroy();
    };
  }, [certificate.pdf]);

  useEffect(() => {
    const observer = new ResizeObserver((entries) =>
      setWidth(Math.floor(entries[0].contentRect.width)),
    );
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!pdf || !width) return;
    let active = true;
    let renderTask;
    setLoading(true);
    setError("");
    async function render() {
      try {
        const page = await pdf.getPage(1);
        if (!active) return;
        const original = page.getViewport({ scale: 1 });
        const scale =
          (Math.min(Math.max(width - 40, 200), 820) / original.width) * zoom;
        const pageViewport = page.getViewport({ scale });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const element = canvas.current;
        element.width = Math.ceil(pageViewport.width * pixelRatio);
        element.height = Math.ceil(pageViewport.height * pixelRatio);
        element.style.width = `${pageViewport.width}px`;
        element.style.height = `${pageViewport.height}px`;
        renderTask = page.render({
          canvasContext: element.getContext("2d"),
          viewport: pageViewport,
          transform: [pixelRatio, 0, 0, pixelRatio, 0, 0],
        });
        await renderTask.promise;
        if (active) setLoading(false);
      } catch (error) {
        if (active && error.name !== "RenderingCancelledException") {
          setError(
            "No pudimos mostrar el documento. Puedes abrir el PDF original en otra pestaña.",
          );
          setLoading(false);
        }
      }
    }
    void render();
    return () => {
      active = false;
      renderTask?.cancel();
    };
  }, [pdf, width, zoom]);

  return (
    <>
      <div className="certificate-toolbar" aria-label="Controles del documento">
        <span>
          PDF{" "}
          <span className="certificate-page-count">
            · Página 1 de {pdf?.numPages || 1}
          </span>
        </span>
        <div className="certificate-zoom">
          <button
            type="button"
            aria-label="Reducir zoom"
            disabled={zoom <= 0.75 || !pdf}
            onClick={() => setZoom((value) => Math.max(0.75, value - 0.25))}
          >
            −
          </button>
          <output aria-live="polite" aria-label="Nivel de zoom">
            {Math.round(zoom * 100)}%
          </output>
          <button
            type="button"
            aria-label="Aumentar zoom"
            disabled={zoom >= 2 || !pdf}
            onClick={() => setZoom((value) => Math.min(2, value + 0.25))}
          >
            +
          </button>
        </div>
        <a href={certificate.pdf} target="_blank" rel="noopener noreferrer">
          Abrir PDF
        </a>
      </div>
      <div
        ref={viewport}
        className="certificate-preview"
        tabIndex="0"
        aria-label={`Vista del certificado ${certificate.standard}`}
        aria-busy={loading}
      >
        {loading && (
          <p className="certificate-loading" role="status">
            Cargando certificado…
          </p>
        )}
        {error && (
          <p className="certificate-error" role="alert">
            {error}
          </p>
        )}
        <div
          className="certificate-paper"
          style={{ visibility: loading || error ? "hidden" : "visible" }}
        >
          <canvas
            ref={canvas}
            role="img"
            aria-label={`Certificado SGS ${certificate.standard}, ${certificate.number}, de Transportadora TRG Limitada. Puedes consultar el documento original en «Abrir PDF».`}
          />
        </div>
      </div>
    </>
  );
}
