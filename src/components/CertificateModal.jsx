import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function CertificateModal({ certificate, onClose, children }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    closeButton.current?.focus();
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus();
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialog}
      className="certificate-modal"
      aria-labelledby="certificate-modal-title"
      aria-describedby="certificate-modal-description"
      data-lenis-prevent="true"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <div className="certificate-modal-content">
        <header className="certificate-modal-header">
          <div>
            <p className="certifications-eyebrow">CERTIFICACIÓN SGS</p>
            <h2 id="certificate-modal-title">{certificate.standard}</h2>
            <p id="certificate-modal-description">
              {certificate.title} · Certificado {certificate.number}
            </p>
          </div>
          <button
            ref={closeButton}
            className="certificate-close"
            type="button"
            aria-label="Cerrar certificado"
            onClick={onClose}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        {children}
        <footer className="certificate-modal-footer">
          <p>Documento original en PDF</p>
          <a
            className="certificate-download"
            href={certificate.pdf}
            download={`TRG-${certificate.standard.replaceAll(":", "-")}.pdf`}
            aria-label={`Descargar certificado ${certificate.standard}`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" />
            </svg>
            Descargar certificado
          </a>
        </footer>
      </div>
    </dialog>,
    document.body,
  );
}
