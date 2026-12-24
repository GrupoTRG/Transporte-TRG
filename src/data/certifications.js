const base = "/certificaciones";

export const certifications = [
  {
    id: "iso-9001",
    standard: "ISO 9001:2015",
    title: "Gestión de la calidad",
    description:
      "Un sistema de gestión orientado a la calidad de nuestros servicios.",
    logo: `${base}/sgs-iso-9001.svg`,
    loadPreview: () =>
      import("../assets/certificaciones/iso-9001-2015.jpg?inline"),
    number: "CL26/00000142",
  },
  {
    id: "iso-14001",
    standard: "ISO 14001:2015",
    title: "Gestión ambiental",
    description:
      "Nuestro compromiso con una operación responsable con el medioambiente.",
    logo: `${base}/sgs-iso-14001.svg`,
    loadPreview: () =>
      import("../assets/certificaciones/iso-14001-2015.jpg?inline"),
    number: "CL26/00000170",
  },
  {
    id: "iso-45001",
    standard: "ISO 45001:2018",
    title: "Seguridad y salud en el trabajo",
    description:
      "La seguridad y la salud de las personas como parte de nuestra gestión.",
    logo: `${base}/sgs-iso-45001.svg`,
    loadPreview: () =>
      import("../assets/certificaciones/iso-45001-2018.jpg?inline"),
    number: "CL26/00000174",
  },
];
