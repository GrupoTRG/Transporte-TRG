import { lazy, Suspense, useCallback, useState } from "react";
import { certifications } from "../data/certifications";
import CertificateModal from "./CertificateModal";
import "./certifications.css";

const CertificatePreview = lazy(() => import("./CertificatePreview"));

export default function Certifications() {
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section
      id="certificaciones"
      className="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="container">
        <header className="certifications-heading">
          <div>
            <p className="certifications-eyebrow">CERTIFICACIONES SGS</p>
            <h2 id="certifications-title">
              Sistema de Gestión Integrado <strong>certificado.</strong>
            </h2>
          </div>
          <p className="certifications-intro">
            Calidad, medioambiente y seguridad: tres compromisos que respaldan
            nuestro servicio de transporte de carga terrestre y almacenaje de
            contenedores dry y reefer.
          </p>
        </header>

        <div className="certifications-layout">
          <figure className="certifications-banner">
            <img
              src="/certificaciones/pendon-trg.webp"
              width="640"
              height="1600"
              loading="lazy"
              decoding="async"
              alt="Pendón de Transportes TRG: Sistema de Gestión Integrado Certificado, con las certificaciones SGS ISO 9001, ISO 14001 e ISO 45001."
            />
          </figure>
          <div className="certifications-list">
            {certifications.map((certificate) => (
              <article
                className="certification"
                key={certificate.id}
                aria-labelledby={`${certificate.id}-title`}
              >
                <img
                  className="certification-logo"
                  src={certificate.logo}
                  width="116"
                  height="114"
                  loading="lazy"
                  alt={`Certificación SGS ${certificate.standard}`}
                />
                <div className="certification-copy">
                  <p className="certification-standard">
                    {certificate.standard}
                  </p>
                  <h3 id={`${certificate.id}-title`}>{certificate.title}</h3>
                  <p>{certificate.description}</p>
                  <button
                    className="certification-button"
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`Ver certificado ${certificate.standard}`}
                    onClick={() => setSelected(certificate)}
                  >
                    <DocumentIcon /> Ver certificado
                  </button>
                </div>
              </article>
            ))}
            <p className="certifications-note">
              Certificados emitidos por SGS para Transportadora TRG Limitada.
            </p>
          </div>
        </div>
      </div>
      {selected && (
        <CertificateModal certificate={selected} onClose={close}>
          <Suspense
            fallback={
              <p className="certificate-loading" role="status">
                Cargando visor del certificado…
              </p>
            }
          >
            <CertificatePreview key={selected.id} certificate={selected} />
          </Suspense>
        </CertificateModal>
      )}
    </section>
  );
}

export function DocumentIcon({ download = false }) {
  return (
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
      {download ? (
        <>
          <path d="M12 3v12m-5-5 5 5 5-5" />
          <path d="M5 16v5h14v-5" />
        </>
      ) : (
        <>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M8 13h8m-8 4h6" />
        </>
      )}
    </svg>
  );
}
