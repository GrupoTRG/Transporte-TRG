import { useEffect, useRef, useState } from "react";

export default function CertificatePreview({ certificate }) {
  const canvas = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    let observer;

    async function render() {
      const { default: source } = await certificate.loadPreview();
      if (!active) return;
      const image = new Image();
      image.src = source;
      await image.decode();
      if (!active) return;

      const element = canvas.current;
      let lastWidth = 0;
      observer = new ResizeObserver(([entry]) => {
        const width = Math.round(
          entry.contentRect.width * window.devicePixelRatio,
        );
        if (!width || width === lastWidth) return;
        lastWidth = width;
        element.width = width;
        element.height = Math.round(
          (width * image.naturalHeight) / image.naturalWidth,
        );
        const context = element.getContext("2d");
        context.imageSmoothingQuality = "high";
        context.drawImage(image, 0, 0, width, element.height);
      });
      observer.observe(element);
      setStatus("ready");
    }

    render().catch(() => {
      if (active) setStatus("error");
    });
    return () => {
      active = false;
      observer?.disconnect();
    };
  }, [certificate]);

  return (
    <>
      <div
        className="certificate-toolbar"
        role="group"
        aria-label="Controles del documento"
      >
        <span>Página 1 de 1</span>
        <div className="certificate-zoom">
          <button
            type="button"
            aria-label="Reducir zoom"
            disabled={zoom <= 0.75 || status !== "ready"}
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
            disabled={zoom >= 2 || status !== "ready"}
            onClick={() => setZoom((value) => Math.min(2, value + 0.25))}
          >
            +
          </button>
        </div>
      </div>
      <div
        className="certificate-preview"
        tabIndex="0"
        aria-label={`Vista del certificado ${certificate.standard}`}
        aria-busy={status === "loading"}
      >
        {status === "loading" && (
          <p className="certificate-loading" role="status">
            Cargando certificado…
          </p>
        )}
        {status === "error" && (
          <p className="certificate-error" role="alert">
            No pudimos mostrar el certificado. Cierra el visor y vuelve a
            intentarlo.
          </p>
        )}
        <div className="certificate-paper" hidden={status !== "ready"}>
          <canvas
            ref={canvas}
            style={{ "--zoom": zoom }}
            onContextMenu={(event) => event.preventDefault()}
            role="img"
            aria-label={`Certificado SGS ${certificate.standard}, ${certificate.number}, de Transportadora TRG Limitada.`}
          />
        </div>
      </div>
    </>
  );
}
