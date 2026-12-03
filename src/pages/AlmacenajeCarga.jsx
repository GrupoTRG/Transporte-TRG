function AlmacenajeCargaSection0() {
  return (
    <div id="servicios-header">
      <div className="container-xl">
        <div className="row">
          <div className="col-md-6">
            <header>
              <small>{"SERVICIOS"}</small>
              <h1>
                <strong>{"Almacenaje"}</strong>
                {" de carga general"}
              </h1>
            </header>
            <p>
              {"\n          Disponemos de "}
              <strong>{"bodegas propias"}</strong>
              {
                " para el almacenaje de carga general, ubicadas estratégicamente cerca de los puertos de Valparaíso y San Antonio."
              }
              <br />
              <br />
              {
                "\nNuestros espacios están diseñados para brindar seguridad, orden y control, permitiendo a nuestros clientes contar con soluciones de almacenaje confiables y flexibles.\n        "
              }
            </p>
            <a href="/contacto" className="btn btn-primary mx-lg-0 mx-auto">
              <span>{"Contáctanos"}</span>
              <svg
                className=""
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.20742 12.4713L6.26675 11.5286L9.79275 7.99996L6.26675 4.47129L7.21009 3.52863L10.7334 7.05729C10.9834 7.30733 11.1238 7.64641 11.1238 7.99996C11.1238 8.35351 10.9834 8.69259 10.7334 8.94262L7.20742 12.4713Z"
                  fill="currentColor"
                ></path>
              </svg>
            </a>
          </div>
          <div className="col-xl-5 offset-xl-1 col-md-6 slide">
            <div className="swiper galeria">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <img
                    src="/storage/servicios/almacenaje-de-carga-general-1.jpeg"
                    alt="*Almacenaje* de carga general"
                  />
                </div>
                <div className="swiper-slide">
                  <img
                    src="/storage/servicios/almacenaje-de-carga-general-2.jpeg"
                    alt="*Almacenaje* de carga general"
                  />
                </div>
                <div className="swiper-slide">
                  <img
                    src="/storage/servicios/almacenaje-de-carga-general-4.jpeg"
                    alt="*Almacenaje* de carga general"
                  />
                </div>
                <div className="swiper-slide">
                  <img
                    src="/storage/servicios/almacenaje-de-carga-general-5.jpeg"
                    alt="*Almacenaje* de carga general"
                  />
                </div>
              </div>
              <div className="swiper-button-next">
                <svg
                  className=""
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.20742 12.4713L6.26675 11.5286L9.79275 7.99996L6.26675 4.47129L7.21009 3.52863L10.7334 7.05729C10.9834 7.30733 11.1238 7.64641 11.1238 7.99996C11.1238 8.35351 10.9834 8.69259 10.7334 8.94262L7.20742 12.4713Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
              <div className="swiper-button-prev">
                <svg
                  className=""
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.20742 12.4713L6.26675 11.5286L9.79275 7.99996L6.26675 4.47129L7.21009 3.52863L10.7334 7.05729C10.9834 7.30733 11.1238 7.64641 11.1238 7.99996C11.1238 8.35351 10.9834 8.69259 10.7334 8.94262L7.20742 12.4713Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="swiper thumbs">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <img
                    src="/storage/servicios/almacenaje-de-carga-general-1.jpeg"
                    alt="*Almacenaje* de carga general"
                  />
                </div>
                <div className="swiper-slide">
                  <img
                    src="/storage/servicios/almacenaje-de-carga-general-2.jpeg"
                    alt="*Almacenaje* de carga general"
                  />
                </div>
                <div className="swiper-slide">
                  <img
                    src="/storage/servicios/almacenaje-de-carga-general-4.jpeg"
                    alt="*Almacenaje* de carga general"
                  />
                </div>
                <div className="swiper-slide">
                  <img
                    src="/storage/servicios/almacenaje-de-carga-general-5.jpeg"
                    alt="*Almacenaje* de carga general"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function AlmacenajeCargaSection1() {
  return (
    <div id="servicios-beneficios">
      <div className="container-xxl">
        <header>
          <h2>
            <strong>
              <span>{"Beneficios"}</span>
            </strong>
            {" para el cliente"}
          </h2>
        </header>
        <div className="swiper-cuadros no-swiper" id="">
          <div className="swiper items">
            <div className="swiper-wrapper">
              <div className="swiper-slide item">
                <h3>{"Infraestructura"}</h3>
                <p>{"propia."}</p>
              </div>
              <div className="swiper-slide item">
                <h3>{"Seguridad 24/7"}</h3>
                <p>{"(guardias y CCTV)."}</p>
              </div>
              <div className="swiper-slide item">
                <h3>{"Ubicación"}</h3>
                <p>{"estratégica."}</p>
              </div>
              <div className="swiper-slide item">
                <h3>{"Control"}</h3>
                <p>{"y gestión de stock."}</p>
              </div>
            </div>
            <div className="swiper-pagination"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
function AlmacenajeCargaSection2() {
  return (
    <div id="servicios-explora">
      <div className="container-xxl">
        <header>
          <h2>
            {"Explora otros "}
            <strong>
              <span>{"servicios"}</span>
            </strong>
          </h2>
        </header>
        <div className="row items">
          <a
            href="/servicios/transporte-de-contenedores"
            className="col-xl-3 col-md-6 mb-xl-0 mb-5"
          >
            <h3>
              <span>{"→"}</span>
              <strong>{"Transporte"}</strong>
              {" de contenedores\n            "}
            </h3>
          </a>
          <a
            href="/servicios/transporte-de-contenedores-refrigerados."
            className="col-xl-3 col-md-6 mb-xl-0 mb-5"
          >
            <h3>
              <span>{"→"}</span>
              <strong>{"Transporte"}</strong>
              {" de contenedores refrigerados.\n            "}
            </h3>
          </a>
          <a
            href="/servicios/almacenaje-y-conexi%C3%B3n-de-contenedores"
            className="col-xl-3 col-md-6 mb-xl-0 mb-5"
          >
            <h3>
              <span>{"→"}</span>
              <strong>{"Almacenaje"}</strong>
              {" y conexión de contenedores\n            "}
            </h3>
          </a>
          <a
            href="/servicios/consolidado-y-desconsolidado-de-contenedores"
            className="col-xl-3 col-md-6 mb-xl-0 mb-5"
          >
            <h3>
              <span>{"→"}</span>
              <strong>{"Consolidado"}</strong>
              {" y desconsolidado de contenedores\n            "}
            </h3>
          </a>
        </div>
      </div>
    </div>
  );
}
function AlmacenajeCargaSection3() {
  return (
    <div id="cta-contacto">
      <div className="over">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mx-auto">
              <header>
                <h2>
                  {"¿Tu operación necesita un "}
                  <strong>
                    {"transporte con "}
                    <span>{"experiencia?"}</span>
                  </strong>
                </h2>
              </header>
              <div className="botones">
                <a href="/contacto" className="btn btn-primary">
                  <span>{"Contáctanos"}</span>
                  <svg
                    className=""
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.20742 12.4713L6.26675 11.5286L9.79275 7.99996L6.26675 4.47129L7.21009 3.52863L10.7334 7.05729C10.9834 7.30733 11.1238 7.64641 11.1238 7.99996C11.1238 8.35351 10.9834 8.69259 10.7334 8.94262L7.20742 12.4713Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </a>
                <a
                  href="https://wa.me/56952130924"
                  target="_blank"
                  className="btn btn-secondary hover-verde"
                >
                  <span>{"Whatsapp"}</span>
                  <svg
                    className=""
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.20742 12.4713L6.26675 11.5286L9.79275 7.99996L6.26675 4.47129L7.21009 3.52863L10.7334 7.05729C10.9834 7.30733 11.1238 7.64641 11.1238 7.99996C11.1238 8.35351 10.9834 8.69259 10.7334 8.94262L7.20742 12.4713Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function AlmacenajeCarga() {
  return (
    <>
      <AlmacenajeCargaSection0 />
      <AlmacenajeCargaSection1 />
      <AlmacenajeCargaSection2 />
      <AlmacenajeCargaSection3 />
    </>
  );
}
