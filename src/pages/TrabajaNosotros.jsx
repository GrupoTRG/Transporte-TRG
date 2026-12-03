import ContactForm from "../components/ContactForm";
function TrabajaNosotrosSection0() {
  return (
    <div id="trabaja-hero-form">
      <div className="contenedor">
        <div className="container-lg">
          <div className="row">
            <div className="col-lg-5 col-md-6 mb-md-0 mb-5">
              <h3>{"TRABAJA CON NOSOTROS"}</h3>
              <header>
                <h2>
                  {"En TRG creemos en el "}
                  <strong>
                    {"valor de las "}
                    <span>{"personas."}</span>
                  </strong>
                </h2>
                <p>
                  <strong>{"Buscamos conductores y profesionales"}</strong>
                  {
                    "\n              comprometidos con la seguridad, el trabajo en equipo y el servicio.\n            "
                  }
                </p>
              </header>
            </div>
            <div className="col-lg-5 col-md-6 offset-lg-2">
              <ContactForm careers />
            </div>
          </div>
        </div>
      </div>
      <footer>
        <div></div>
      </footer>
    </div>
  );
}
export default function TrabajaNosotros() {
  return (
    <>
      <TrabajaNosotrosSection0 />
    </>
  );
}
