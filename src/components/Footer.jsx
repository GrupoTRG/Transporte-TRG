export default function Footer() {
  return (
    <footer id="main">
      <div className="container">
        <div className="row">
          <div className="col-xl-3 text-xl-start text-center mb-xl-0 mb-5">
            <a href="/">
              <img
                src="/assets/img/logo-trg-blanco.svg"
                alt="Logo TR"
                className="logo"
              />
            </a>
          </div>
          <div className="col-xl-9">
            <div className="row">
              <div className="col-md-3 order-md-0 order-1 mb-md-0 mb-4">
                <h4>{"NAVEGACIÓN"}</h4>
                <ul>
                  <li>
                    <a href="/" className="active">
                      {"INICIO"}
                    </a>
                  </li>
                  <li>
                    <a href="/nosotros" className="">
                      {"NOSOTROS"}
                    </a>
                  </li>
                  <li>
                    <a href="/#home-nuestros-servicios">{"SERVICIOS"}</a>
                  </li>
                  <li>
                    <a href="/nosotros#certificaciones">{"CERTIFICACIONES"}</a>
                  </li>
                  <li>
                    <a href="/clientes-y-testimonios" className="">
                      {"CLIENTES Y TESTIMONIOS"}
                    </a>
                  </li>
                  <li>
                    <a href="/#home-terminales">{"DÓNDE ESTAMOS"}</a>
                  </li>
                  <li>
                    <a href="/trabaja-con-nosotros" className="">
                      {"TRABAJA CON NOSOTROS"}
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-md-3 order-md-1 order-2 mb-md-0 mb-4">
                <h4>{"TELÉFONO"}</h4>
                <a href="tel:+56952130924">{"+569 5213 0924"}</a>
              </div>
              <div className="col-md-3 order-md-2 order-3 mb-md-0 mb-4">
                <h4>{"CORREO"}</h4>
                <a href="mailto:contacto@trg.cl">{"contacto@trg.cl"}</a>
              </div>
              <div className="col-md-3 order-md-3 order-0 mb-md-0 mb-4">
                <h4>{"SÍGUENOS"}</h4>
                <p>
                  {"\n                Horario de atención Terminal de Carga"}
                  <br />
                  {"\nLun 9:00 -19:00"}
                  <br />
                  {"\nSáb 9:00-13.30"}
                  <br />
                  {"\nDom: Cerrado.\n              "}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom">
          <p>
            {"\n        © 2026 TRG. Todos los derechos reservados.\n      "}
          </p>
          <a href="/">{"Política de Privacidad"}</a>
          <a href="/">{"Términos del Servicio"}</a>
          <a href="/">{"Configuración de Cookies"}</a>
          <p>
            {"\n        Diseñado y desarrollado por "}
            <a href="https://vanilla.cl">{"vanilla.cl"}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
