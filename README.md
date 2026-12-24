# TRG Transporte — React + Vite

Reproducción local del sitio público https://trg.cl/, con imágenes, estilos, textos y estructura originales. React 19, React Router, Vite, Swiper, Bootstrap y Lenis.

## Ejecutar

Requiere Node.js 20.19+ o 22.12+.

```sh
npm install
npm run dev
```

Abre la URL que imprime Vite, normalmente http://127.0.0.1:5173.

```sh
npm run build
npm run preview
```

`dist/` contiene la versión de producción. El alojamiento debe redirigir las rutas desconocidas a `index.html` para soportar React Router.

## Incluye

- Inicio, nosotros, cinco servicios, clientes y testimonios, dos terminales, contacto y empleo.
- Diseño responsive, imágenes y tipografía Archivo almacenadas localmente.
- Menú móvil, submenús, transiciones, portada con diapositivas y desplazamiento suave.
- Carruseles y galería ampliable con navegación por teclado y cierre con Escape.
- Formularios React con validación, adjunto de CV y estados de envío.
- Asistente original con su interfaz React, árbol de conversación y opciones de WhatsApp.

## Servicios de envío

El backend original, sus credenciales y reCAPTCHA no forman parte del HTML público. Los formularios se muestran y validan, pero **no envían datos sin configurar servicios propios**.

Copia `.env.example` a `.env`, configura los endpoints y reinicia Vite:

- `VITE_CONTACT_ENDPOINT`: POST multipart/form-data con `nombre`, `email`, `telefono`, `empresa`, `mensaje`.
- `VITE_CAREERS_ENDPOINT`: POST multipart/form-data con `nombre`, `email`, `telefono`, `ciudad`, `especialidad`, `presentacion`, `cv`.
- `VITE_CHAT_ENDPOINT`: POST JSON con `{ type, data, files }`; archivos en base64.

El backend debe validar campos, procesar los datos y aceptar CORS cuando corresponda. Los formularios consideran un HTTP 2xx como envío correcto. No pongas secretos en variables `VITE_`: son públicas.

El asistente está en `public/vendor/trg-chatbot.js` (bundle React original con su interfaz y árbol de conversación). Su servicio original se reemplazó por configuración propia. En modo local el envío se intercepta con un aviso: no se contacta el servidor original.

## Estructura

- `src/pages/`: componentes JSX de cada página.
- `src/components/`: cabecera, pie, formularios, galería y asistente.
- `src/useSiteInteractions.js`: carruseles, portada y scroll.
- `src/routes.json`: rutas y títulos.
- `public/assets/`, `public/storage/`: imágenes y fuentes.
- `public/build/assets/`: estilos originales con recursos locales.

Los enlaces de políticas y cookies apuntan al inicio, tal como en el sitio de referencia. Mapas, WhatsApp y destinos externos requieren internet. Se excluyeron los scripts externos de analítica del sitio original.

## Verificación y alcance

Compilación de producción y comprobación visual de portada en escritorio y móvil, menú, submenús, navegación, formulario y galería. Se conservan los recursos y estilos originales; no se ha realizado una auditoría pixel a pixel de todas las páginas y resoluciones. El backend privado requiere acceso y configuración adicionales.

## Certificaciones SGS

La sección `/nosotros#certificaciones` muestra los tres logos oficiales y el pendón entregado, optimizado en WebP. Al abrir el diálogo se carga la vista del certificado en un canvas con controles de zoom. El sitio no sirve los PDF originales.

- ISO 9001:2015 — CL26/00000142.
- ISO 14001:2015 — CL26/00000170.
- ISO 45001:2018 — CL26/00000174.

Las vistas de una página están en `src/assets/certificaciones/`. Al renovar un certificado, genera su vista en JPG y mantén el PDF original fuera de `public/` y del repositorio. Los contenidos se configuran en `src/data/certifications.js`. Los componentes son `Certifications`, `CertificateModal` y `CertificatePreview`; sus estilos están en `src/components/certifications.css`. El modal admite Escape, cierre con botón, navegación por teclado y retorno del foco al botón que lo abrió.

Fuente: carpeta de certificaciones compartida por el usuario: https://drive.google.com/drive/folders/1fEqsou5dkC3pdzCYv4Ix1B9k2Ic4o1XG

Las certificaciones están integradas como una sección de Nosotros. Se accede desde el hero de inicio y el pie de página. La dirección anterior `/certificaciones` redirige a `/nosotros#certificaciones`.
