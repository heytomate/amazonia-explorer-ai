import type { Photo } from "./photos";
import { photos } from "./photos.ts";

export const categories = ["Naturaleza", "Aventura", "Cultura", "Gastronomía"] as const;
export type Category = (typeof categories)[number];
export type Coordinates = {
  latitude: number;
  longitude: number;
  /** Lugar que representa el punto; no siempre es la entrada del atractivo. */
  reference: string;
  source: { name: string; url: string };
};
export type Destination = {
  slug: string;
  name: string;
  locality: string;
  categories: readonly Category[];
  description: string;
  activities: readonly string[];
  access: string;
  source: { name: string; url: string };
  reviewedOn: string;
  coordinates: Coordinates | null;
  photo: Photo | null;
};

export const destinations: readonly Destination[] = [
  {
    slug: "iquitos", name: "Iquitos", locality: "Maynas, Loreto",
    categories: ["Cultura", "Gastronomía"],
    description: "Una ciudad amazónica para descubrir espacios históricos, sabores regionales y la vida junto al río.",
    activities: ["Recorrer el Malecón Tarapacá", "Descubrir la arquitectura y gastronomía regional"],
    access: "Consulta las conexiones aéreas o fluviales y los servicios locales antes de viajar.",
    source: { name: "PROMPERÚ · Loreto", url: "https://www.peru.travel/es/destinos/loreto" },
    reviewedOn: "2026-11-28", coordinates: { latitude: -3.74814, longitude: -73.2529, reference: "ciudad de Iquitos", source: { name: "GeoNames", url: "https://www.geonames.org/3696183" } }, photo: photos.iquitosSunset,
  },
  {
    slug: "pacaya-samiria", name: "Pacaya Samiria", locality: "Loreto, Perú",
    categories: ["Naturaleza", "Aventura"],
    description: "Reserva nacional de bosques inundables, lagunas y una notable diversidad de fauna amazónica.",
    activities: ["Observación de fauna con guía", "Recorridos por sectores turísticos autorizados"],
    access: "SERNANP indica que se debe contratar un operador turístico o grupo local autorizado. Confirma el sector, condiciones y tarifas vigentes con la fuente oficial.",
    source: { name: "SERNANP · Pacaya Samiria", url: "https://visitaareasnaturales.sernanp.gob.pe/anps/reserva-nacional-pacaya-samiria/" },
    reviewedOn: "2026-11-28", coordinates: null, photo: photos.pacayaMirror,
  },
  {
    slug: "quistococha", name: "Quistococha", locality: "San Juan Bautista, Maynas",
    categories: ["Naturaleza"],
    description: "Parque turístico situado al sureste de Iquitos, en un entorno de laguna y vegetación amazónica.",
    activities: ["Conocer el entorno de la laguna si está habilitado"],
    access: "El inventario registra acceso terrestre desde Iquitos. Existen obras de mejoramiento; no se ha confirmado apertura actual. Consulta antes de desplazarte.",
    source: { name: "MINCETUR · Inventario turístico", url: "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=151" },
    reviewedOn: "2026-11-28", coordinates: { latitude: -3.82873, longitude: -73.3188, reference: "laguna de Quistococha", source: { name: "OpenStreetMap", url: "https://www.openstreetmap.org/way/45067649" } }, photo: photos.quistocochaBeach,
  },
  {
    slug: "nauta", name: "Nauta", locality: "Provincia de Loreto",
    categories: ["Cultura", "Aventura"],
    description: "Localidad portuaria desde la que se organizan desplazamientos fluviales hacia comunidades y otros sectores de Loreto.",
    activities: ["Conocer el entorno portuario", "Consultar opciones de recorridos fluviales"],
    access: "El inventario turístico registra conexiones desde el puerto de Nauta. Confirma transporte y condiciones con operadores locales.",
    source: { name: "MINCETUR · Inventario turístico (Comunidad Nativa Amazonas)", url: "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=14106" },
    reviewedOn: "2026-11-28", coordinates: { latitude: -4.50561, longitude: -73.58026, reference: "localidad de Nauta", source: { name: "GeoNames", url: "https://www.geonames.org/3694436" } }, photo: photos.nautaPort,
  },
  {
    slug: "fundo-pedrito", name: "Fundo Pedrito", locality: "Barrio Florido, Punchana",
    categories: ["Naturaleza"],
    description: "Atractivo turístico del centro poblado Barrio Florido, en el entorno fluvial de Iquitos.",
    activities: ["Consultar las actividades de interpretación de fauna disponibles"],
    access: "El inventario registra un tramo a pie desde Barrio Florido. Confirma el traslado al centro poblado y las condiciones de visita.",
    source: { name: "MINCETUR · Fundo Pedrito", url: "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=10957" },
    reviewedOn: "2026-11-28", coordinates: { latitude: -3.63983, longitude: -73.21573, reference: "centro poblado Barrio Florido", source: { name: "GeoNames", url: "https://www.geonames.org/3827827" } }, photo: null,
  },
  {
    slug: "isla-de-los-monos", name: "Isla de los Monos", locality: "Entorno fluvial de Iquitos",
    categories: ["Naturaleza"],
    description: "Santuario y centro de rescate dedicado a la rehabilitación de primates en la Amazonía peruana.",
    activities: ["Conocer el trabajo de rescate y conservación, siguiendo las indicaciones del centro"],
    access: "Consulta directamente al centro sobre visitas y traslado fluvial. Respeta sus protocolos y evita el contacto no autorizado con fauna.",
    source: { name: "La Isla de los Monos · Centro de rescate", url: "https://laisladelosmonos.org/es/" },
    reviewedOn: "2026-11-28", coordinates: null, photo: null,
  },
];

export function getDestination(slug: string) {
  return destinations.find((destination) => destination.slug === slug);
}

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function filterDestinations(query: string, category: Category | "Todos") {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return destinations.filter((destination) => {
    const searchable = normalize([destination.name, destination.locality, destination.description, ...destination.categories].join(" "));
    return (category === "Todos" || destination.categories.includes(category)) &&
      terms.every((term) => searchable.includes(term));
  });
}
