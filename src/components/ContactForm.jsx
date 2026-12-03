import { useState } from "react";
export default function ContactForm({ careers = false }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const fields = [
    ["nombre", "Nombre*", "Nombre Apellido", "text"],
    ["email", "Email*", "nombre@email.com", "email"],
    ["telefono", "Teléfono*", "+56 912 345 678", "tel"],
    careers
      ? ["ciudad", "Ciudad*", "Ciudad donde resides", "text"]
      : ["empresa", "Empresa*", "Nombre de la empresa", "text"],
  ];
  async function submit(event) {
    event.preventDefault();
    const endpoint = careers
      ? import.meta.env.VITE_CAREERS_ENDPOINT
      : import.meta.env.VITE_CONTACT_ENDPOINT;
    if (!endpoint) {
      setStatus(
        "Formulario en modo local. Configura el servicio de envío para recibir estos datos. No se ha enviado ningún mensaje.",
      );
      return;
    }
    setBusy(true);
    setStatus("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(event.currentTarget),
      });
      if (!response.ok)
        throw new Error(
          "No se pudo enviar el formulario. Inténtalo nuevamente.",
        );
      setStatus("Tu mensaje fue enviado correctamente.");
      event.target.reset();
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} encType="multipart/form-data">
      <div className="row">
        {fields.map(([name, label, placeholder, type]) => (
          <div className="col-sm-6 mb-3" key={name}>
            <label htmlFor={name} className="form-label">
              {label}
            </label>
            <input
              className="form-control"
              id={name}
              name={name}
              type={type}
              placeholder={placeholder}
              required
            />
          </div>
        ))}
        {careers && (
          <div className="col-12 mb-3">
            <label htmlFor="especialidad" className="form-label">
              Especialidad / Área de Interés*
            </label>
            <input
              className="form-control"
              id="especialidad"
              name="especialidad"
              placeholder="Puesto al que postula"
              required
            />
          </div>
        )}
        <div className="col-12 mb-3">
          <label
            className="form-label"
            htmlFor={careers ? "presentacion" : "mensaje"}
          >
            {careers ? "Presentación" : "Mensaje"}
          </label>
          <textarea
            className="form-control"
            id={careers ? "presentacion" : "mensaje"}
            name={careers ? "presentacion" : "mensaje"}
            rows="5"
            placeholder={
              careers
                ? "Escríbenos un breve mensaje sobre ti"
                : "Escríbenos tu mensaje"
            }
            required
          />
        </div>
        {careers && (
          <div className="col-12 mb-2">
            <label className="form-label" htmlFor="cv">
              Carga tu CV*
            </label>
            <input
              className="form-control"
              id="cv"
              name="cv"
              type="file"
              accept=".pdf,.doc,.docx"
              required
              onChange={(event) =>
                event.target.setCustomValidity(
                  event.target.files[0]?.size > 10 * 1024 * 1024
                    ? "El archivo debe pesar menos de 10 MB."
                    : "",
                )
              }
            />
          </div>
        )}
        <div className="col-12">
          <div className="d-flex align-items-center mt-3">
            <button type="submit" className="btn btn-simple" disabled={busy}>
              {busy ? "ENVIANDO..." : "ENVIAR MENSAJE"}
            </button>
          </div>
          {status && (
            <p className="form-status" role="status">
              {status}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
