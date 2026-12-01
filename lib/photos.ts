export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
  license: string;
  /** null cuando la obra es de dominio público. */
  licenseUrl: string | null;
  sourceUrl: string;
};

const commons = "https://commons.wikimedia.org/wiki/File:";
const by3 = "https://creativecommons.org/licenses/by/3.0/deed.es";
const bySa4 = "https://creativecommons.org/licenses/by-sa/4.0/deed.es";

/** Fotos de Wikimedia Commons, reducidas a 1920 px; la interfaz puede recortarlas. Consultadas el 28/11/2026. */
export const photos = {
  pacayaRiver: {
    src: "/photos/pacaya-samiria-rio.jpg", width: 1920, height: 1080,
    alt: "Proa de un bote sobre un río en calma que refleja la selva y las nubes en Pacaya Samiria",
    credit: "Verlic Redclaw", license: "CC BY 3.0", licenseUrl: by3,
    sourceUrl: `${commons}Pacaya_Samiria_Mara%C3%B1on_River_(66217327).jpeg`,
  },
  pacayaMirror: {
    src: "/photos/pacaya-samiria-reflejos.jpg", width: 1920, height: 1440,
    alt: "Árboles de bosque inundable reflejados en agua oscura en Pacaya Samiria",
    credit: "Yndira Hildaura Tornero Cruzatt", license: "CC BY-SA 4.0", licenseUrl: bySa4,
    sourceUrl: `${commons}Reserva_Pacaya_Samiria-%22La_Selva_de_los_Espejos%22.jpg`,
  },
  iquitosSunset: {
    src: "/photos/iquitos-atardecer.jpg", width: 1920, height: 1440,
    alt: "Atardecer en Iquitos con casas de techo de palma junto al agua",
    credit: "Gabymuaa", license: "Dominio público", licenseUrl: null,
    sourceUrl: `${commons}Atardecer.JPG`,
  },
  nautaPort: {
    src: "/photos/nauta-puerto.jpg", width: 1920, height: 1280,
    alt: "Embarcaciones y casas en la orilla del río Marañón en Nauta",
    credit: "Maurice Chédel", license: "CC BY 3.0", licenseUrl: by3,
    sourceUrl: `${commons}Nauta-Loreto-Peru.JPG`,
  },
  quistocochaBeach: {
    src: "/photos/quistococha-playa.jpg", width: 1920, height: 1440,
    alt: "Playa de arena con bañistas y una caseta con techo de palma en Quistococha",
    credit: "Ibrehaut", license: "CC BY-SA 4.0", licenseUrl: bySa4,
    sourceUrl: `${commons}Reserva_y_Zoologico_de_Quistococha,_Iquitos_02.jpg`,
  },
} as const satisfies Record<string, Photo>;
