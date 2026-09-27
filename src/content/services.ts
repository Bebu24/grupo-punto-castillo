import type { StaticImageData } from "next/image";
import { slugify } from "@/lib/slugify";

import radiosMastil from "@/assets/fotos/radios-mastil.webp";
import radioAzotea from "@/assets/fotos/radio-azotea.webp";
import radioTorre from "@/assets/fotos/radio-torre.webp";
import antenaPanel from "@/assets/fotos/antena-panel.webp";
import almacen from "@/assets/fotos/almacen.webp";
import cambioRru from "@/assets/fotos/cambio-rru.webp";
import cleanUp from "@/assets/fotos/clean-up.webp";
import gabinete from "@/assets/fotos/gabinete.webp";
import monopolo from "@/assets/fotos/monopolo.webp";
import baseTorre from "@/assets/fotos/base-torre.webp";
import barrasTierra from "@/assets/fotos/barras-tierra.webp";
import escalerillaCables from "@/assets/fotos/escalerilla-cables.webp";
import rectificadores from "@/assets/fotos/rectificadores.webp";
import gabineteFuerza from "@/assets/fotos/gabinete-fuerza.webp";
import tablero from "@/assets/fotos/tablero.webp";
import racksBaterias from "@/assets/fotos/racks-baterias.webp";
import bancoBaterias from "@/assets/fotos/banco-baterias.webp";
import cableadoFuerza from "@/assets/fotos/cableado-fuerza.webp";
import barrasCd from "@/assets/fotos/barras-cd.webp";
import transformadorPoste from "@/assets/fotos/transformador-poste.webp";
import subestacionPoste from "@/assets/fotos/subestacion-poste.webp";
import lineaAerea from "@/assets/fotos/linea-aerea.webp";
import equipoEmbalado from "@/assets/fotos/equipo-embalado.webp";
import camionGrua from "@/assets/fotos/camion-grua.webp";
import subestacionPedestal from "@/assets/fotos/subestacion-pedestal.webp";
import chillerValvulas from "@/assets/fotos/chiller-valvulas.webp";
import airePrecision from "@/assets/fotos/aire-precision.webp";
import difusorDuctos from "@/assets/fotos/difusor-ductos.webp";
import equipoAzotea from "@/assets/fotos/equipo-azotea.webp";
import chillerTuberia from "@/assets/fotos/chiller-tuberia.webp";
import condensadores from "@/assets/fotos/condensadores.webp";
import porton from "@/assets/fotos/porton.webp";
import deshierbe from "@/assets/fotos/deshierbe.webp";
import impermeabilizacion from "@/assets/fotos/impermeabilizacion.webp";
import azotea from "@/assets/fotos/azotea.webp";
import limpiezaPatio from "@/assets/fotos/limpieza-patio.webp";
import plafones from "@/assets/fotos/plafones.webp";
import instalacionesPlafon from "@/assets/fotos/instalaciones-plafon.webp";
import muroDivisorio from "@/assets/fotos/muro-divisorio.webp";

export type Photo = {
  src: StaticImageData;
  alt: string;
  position?: string;
};

export type ItemGroup = {
  title?: string;
  items: string[];
};

export type Service = {
  slug: string;
  name: string;
  intro?: string;
  stats?: { value: string; label: string }[];
  groups: ItemGroup[];
  photos: Photo[];
};

const data: Omit<Service, "slug">[] = [
  {
    name: "Sitios celulares",
    intro:
      "Experiencia en planta externa. Instalación y puesta en operación de sitios celulares para tecnología One RAN y One Giga (GSM, WCDMA, LTE y SAO).",
    groups: [
      {
        title: "Planta externa",
        items: [
          "Montaje de radiobases Ericsson: One RAN, One Giga y otras",
          "Instalación de microondas (MW)",
          "Desinstalación de tecnologías 2G, GSM, SAO y otras",
          "Almacén para resguardar lo desmontado y prepararlo para entrega a sus almacenes",
        ],
      },
      {
        title: "Instalación y puesta en operación",
        items: [
          "Puesta en operación de radiobases One RAN y One Giga",
          "Modernización de redes celulares",
          "Adecuación de sitios",
          "Canalización y cableado eléctrico y óptico",
          "Grupos de trabajo disponibles para toda la República",
          "Generación de reportes y protocolos de entrega",
          "Consultoría especializada",
          "Personal certificado con DC-3 para trabajo en alturas",
          "Especialistas en equipo de los fabricantes líderes en el mercado",
        ],
      },
    ],
    photos: [
      { src: radiosMastil, alt: "Radios instalados en mástil al atardecer" },
      { src: radioAzotea, alt: "Unidad de radio con cableado instalada en azotea" },
      { src: radioTorre, alt: "Unidad de radio instalada en torre" },
      { src: antenaPanel, alt: "Antena de panel y equipo montados en mástil" },
      { src: almacen, alt: "Almacén con equipo desmontado en racks", position: "50% 65%" },
    ],
  },
  {
    name: "Trabajos en torre",
    groups: [
      {
        items: [
          "Cambio de RRU LTE (unidades de radio remotas)",
          "Trabajos de clean-up en sitios One RAN",
          "Montaje y desmontaje de gabinetes RBS, BBS y SSC-02",
          "Logística y maniobras para traslado de gabinetes One Giga",
        ],
      },
    ],
    photos: [
      { src: cambioRru, alt: "Técnicos cambiando unidades de radio en torre sobre azotea", position: "50% 35%" },
      { src: cleanUp, alt: "Técnico en torre roja y blanca con equipo de seguridad", position: "50% 40%" },
      { src: gabinete, alt: "Gabinete de equipo abierto en sitio" },
    ],
  },
  {
    name: "Mantenimiento de torre y sistema de tierras",
    groups: [
      {
        title: "Mantenimiento de torre",
        items: [
          "Pintura general",
          "Cambio de tornillería",
          "Torque de tornillería",
          "Refuerzo estructural",
          "Inventarios de antenas",
        ],
      },
      {
        title: "Reparación y adecuación de sistema de tierras",
        items: [
          "Estudio de resistividad",
          "Revisión de soldaduras, estado general de electrodos y pararrayos, con reporte gráfico y fotográfico",
          "Instalación de pararrayos",
          "Cálculo e implementación de mallas",
        ],
      },
    ],
    photos: [
      { src: monopolo, alt: "Técnico ascendiendo por un monopolo", position: "50% 40%" },
      { src: baseTorre, alt: "Base de torre con tornillería de anclaje" },
      { src: barrasTierra, alt: "Barras de tierra con conexiones" },
      { src: escalerillaCables, alt: "Escalerilla con cableado en sitio" },
    ],
  },
  {
    name: "Corriente directa",
    intro: "Mantenimiento de sistemas de corriente directa.",
    groups: [
      {
        items: ["Cableado", "Sistema de tierras", "Bancos de baterías", "Inversores", "Rectificadores", "UPS"],
      },
    ],
    photos: [
      { src: rectificadores, alt: "Técnicos trabajando en gabinete de rectificadores" },
      { src: gabineteFuerza, alt: "Técnico trabajando en gabinete de fuerza" },
      { src: tablero, alt: "Técnico junto a tablero eléctrico" },
      { src: racksBaterias, alt: "Racks para bancos de baterías" },
      { src: bancoBaterias, alt: "Banco de baterías conectado" },
      { src: cableadoFuerza, alt: "Cableado de fuerza dentro de gabinete" },
      { src: barrasCd, alt: "Barras y cableado de corriente directa" },
    ],
  },
  {
    name: "Sistemas eléctricos y subestaciones",
    intro: "Mantenimiento a sistemas eléctricos y subestaciones.",
    stats: [
      {
        value: "+120",
        label: "Subestaciones instaladas tipo poste, pedestal y azotea, de 15 kVA a 1000 kVA, en toda la República Mexicana",
      },
      { value: "+150", label: "Proyectos de ingeniería realizados" },
    ],
    groups: [
      {
        items: [
          "Instalaciones electromecánicas",
          "Ampliaciones de áreas y aumentos de carga",
          "Reubicación de equipos y máquinas con sus alimentadores",
          "Plantas de emergencia",
          "Sistemas de distribución aéreos y subterráneos en media y baja tensión",
          "Sistemas de tierras",
        ],
      },
    ],
    photos: [
      { src: transformadorPoste, alt: "Transformador de 15 kVA montado en poste" },
      { src: subestacionPoste, alt: "Técnico en poste con transformador", position: "50% 35%" },
      { src: lineaAerea, alt: "Técnico trabajando en línea aérea", position: "50% 30%" },
      { src: equipoEmbalado, alt: "Equipo eléctrico embalado bajo techumbre", position: "50% 55%" },
      { src: camionGrua, alt: "Camión grúa en camino con árboles", position: "50% 70%" },
      { src: subestacionPedestal, alt: "Subestación tipo pedestal" },
    ],
  },
  {
    name: "Aire acondicionado",
    intro: "Ingeniería, suministro, instalación y mantenimiento de equipos de aire acondicionado.",
    groups: [
      {
        items: ["Sistemas de paquete y divididos", "Sistemas tipo chiller", "Sistemas tipo precisión"],
      },
    ],
    photos: [
      { src: chillerValvulas, alt: "Tubería y válvulas de sistema tipo chiller" },
      { src: airePrecision, alt: "Equipo de aire acondicionado de precisión" },
      { src: difusorDuctos, alt: "Difusor y ductos de aire acondicionado" },
      { src: equipoAzotea, alt: "Equipo de aire acondicionado con ducto en azotea" },
      { src: chillerTuberia, alt: "Tubería de sistema tipo chiller" },
      { src: condensadores, alt: "Condensadores de aire acondicionado" },
    ],
  },
  {
    name: "Obra civil",
    groups: [
      {
        items: [
          "Reparación, pintura y cambio de portones de acceso del sitio",
          "Pintura general de predio",
          "Impermeabilización de superficies",
          "Limpieza y deshierbe de terreno",
          "Colocación e instalación de malla ciclónica",
          "Demoliciones",
          "Construcción de obras completas",
        ],
      },
    ],
    photos: [
      { src: porton, alt: "Pintura de portón de acceso" },
      { src: deshierbe, alt: "Trabajador deshierbando el terreno de un sitio", position: "50% 60%" },
      { src: impermeabilizacion, alt: "Azotea impermeabilizada con cableado" },
      { src: azotea, alt: "Azotea de sitio con cableado" },
    ],
  },
  {
    name: "Mantenimiento a sucursales",
    intro: "Mantenimientos preventivos y correctivos, hasta remodelaciones completas.",
    groups: [
      {
        items: [
          "Reparación de plafones dañados",
          "Cambio de pisos existentes: losetas, alfombras y otros",
          "Pintura exterior e interior e impermeabilizaciones",
          "Trabajos de plomería",
          "Carpintería en general",
          "Limpieza profunda a mobiliario",
          "Trabajos de aire acondicionado y UPS",
          "Mantenimiento a instalaciones eléctricas, hidráulicas y sanitarias",
          "Cambio de luminarias",
          "Habilitado de puertas de acceso de vidrio",
          "Creación de muros divisorios acústicos para cubículos",
          "Limpieza ruda y fina a instalaciones del sitio",
        ],
      },
    ],
    photos: [
      { src: limpiezaPatio, alt: "Limpieza con agua a presión en patio" },
      { src: plafones, alt: "Técnico reparando plafones", position: "50% 30%" },
      { src: instalacionesPlafon, alt: "Técnico trabajando en instalaciones sobre plafón", position: "50% 40%" },
      { src: muroDivisorio, alt: "Estructura metálica para muro divisorio" },
    ],
  },
];

export const services: Service[] = data.map((service) => ({
  ...service,
  slug: slugify(service.name),
}));
