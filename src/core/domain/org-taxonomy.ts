/**
 * Taxonomía organizacional de la plataforma.
 *
 * Los servidores se asocian a una unidad mediante la etiqueta `secretaria`
 * (mismo mecanismo de siempre). Este catálogo describe esas unidades con una
 * categoría de entidad (Secretarías Municipales, Subalcaldías, Empresas
 * Públicas…) y etiquetas libres que permiten ordenar, filtrar y que el agente
 * distinga categorías y etiquetas.
 *
 * La fuente de verdad en runtime es la base de datos (`org_categories` y
 * `org_units`); estas semillas solo poblaron la migración inicial y sirven de
 * autocura si las tablas están vacías.
 */

export interface OrgCategorySeed {
  slug: string;
  name: string;
  description: string;
  color: string;
  sortOrder: number;
}

export interface OrgUnitSeed {
  name: string;
  categorySlug: string;
  tags: string[];
  sortOrder: number;
}

export const ORG_CATEGORY_SEEDS: OrgCategorySeed[] = [
  {
    slug: "despacho",
    name: "Despacho Municipal",
    description: "Despacho del Alcalde y equipo de gabinete directo.",
    color: "#dc2626",
    sortOrder: 5,
  },
  {
    slug: "secretarias-municipales",
    name: "Secretarías Municipales",
    description: "Secretarías del Gobierno Autónomo Municipal de El Alto.",
    color: "#6366f1",
    sortOrder: 10,
  },
  {
    slug: "subalcaldias",
    name: "Subalcaldías",
    description: "Subalcaldías distritales y sus equipos técnicos.",
    color: "#0ea5e9",
    sortOrder: 20,
  },
  {
    slug: "empresas-publicas",
    name: "Empresas Públicas",
    description: "Empresas y entidades descentralizadas del municipio.",
    color: "#14b8a6",
    sortOrder: 30,
  },
  {
    slug: "direcciones-unidades",
    name: "Direcciones y Unidades",
    description: "Direcciones, unidades de apoyo y equipos operativos.",
    color: "#f59e0b",
    sortOrder: 40,
  },
];

/**
 * Catálogo oficial de unidades (Secretarías municipales de El Alto) con su
 * categoría y etiquetas sugeridas. El orden institucional se conserva.
 */
export const ORG_UNIT_SEEDS: OrgUnitSeed[] = [
  {
    name: "DESPACHO MUNICIPAL",
    categorySlug: "despacho",
    tags: [
      "Alcaldía",
      "Gabinete",
      "Despacho",
      "Dirección General de Asesoría Legal",
      "Dirección de Planificación",
      "Dirección de Comunicación",
      "Dirección de Relaciones Internacionales",
    ],
    sortOrder: 5,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE GESTIÓN INSTITUCIONAL",
    categorySlug: "secretarias-municipales",
    tags: [
      "Institucional",
      "Talento humano",
      "Planificación",
      "Dirección de Atención Ciudadana",
      "Dirección de Alumbrado Público",
    ],
    sortOrder: 10,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE ADMINISTRACIÓN Y FINANZAS",
    categorySlug: "secretarias-municipales",
    tags: [
      "Finanzas",
      "Compras",
      "Presupuesto",
      "Dirección del Tesoro Municipal",
      "Dirección de Talento Humano",
      "Dirección de Administración Tributaria Municipal",
      "Dirección de Contrataciones",
      "Dirección Administrativa",
    ],
    sortOrder: 20,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE MOVILIDAD URBANA",
    categorySlug: "secretarias-municipales",
    tags: [
      "Transporte",
      "Tránsito",
      "Vías",
      "Dirección de Regulación de la Movilidad Urbana",
    ],
    sortOrder: 30,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE EDUCACIÓN Y CULTURA",
    categorySlug: "secretarias-municipales",
    tags: [
      "Educación",
      "Cultura",
      "Juventud",
      "Dirección de Cultura",
      "Dirección de Atención Servicios de Educación",
      "Dirección de Adm. y Mejora de la Infraestructura y Equipamiento Educativo",
    ],
    sortOrder: 40,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE DESARROLLO HUMANO Y SOCIAL INTEGRAL",
    categorySlug: "secretarias-municipales",
    tags: [
      "Social",
      "Atención ciudadana",
      "Género",
      "Dirección de Niñez, Género y Atención Social",
      "Dirección de Desarrollo Integral",
      "Dirección de Deportes",
    ],
    sortOrder: 50,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE SEGURIDAD CIUDADANA",
    categorySlug: "secretarias-municipales",
    tags: [
      "Seguridad",
      "Emergencias",
      "Prevención",
      "Dirección de Seguridad Pública, Programas de Seguridad Ciudadana y Soluciones Tecnológicas",
      "Dirección de Ferias y Mercados",
    ],
    sortOrder: 60,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE SALUD",
    categorySlug: "secretarias-municipales",
    tags: [
      "Salud",
      "Atención ciudadana",
      "Epidemiología",
      "Dirección de Gestión en Salud",
      "Dirección de Establecimientos de Salud de Primer Nivel",
      "Dirección de Gestión Servicios de Salud Nivel Desconcentrado",
    ],
    sortOrder: 70,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE INFRAESTRUCTURA PÚBLICA",
    categorySlug: "secretarias-municipales",
    tags: [
      "Infraestructura",
      "Obras",
      "Supervisión",
      "Dirección de Proyectos Municipales",
      "Dirección de Fiscalización de Obras",
      "Dirección de Supervisión de Obras",
      "Dirección de Obras Municipales",
      "Dirección de Administración Territorial y Catastro",
    ],
    sortOrder: 80,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE AGUA, SANEAMIENTO, GESTIÓN AMBIENTAL Y RIESGOS",
    categorySlug: "secretarias-municipales",
    tags: [
      "Servicios básicos",
      "Ambiente",
      "Riesgos",
      "Dirección de Saneamiento Básico, Recursos Hídricos y Control Ambiental",
      "Dirección de Gestión Integral de Residuos",
      "Dirección de Gestión de Riesgos",
      "Dirección de Forestación y Áreas Protegidas",
    ],
    sortOrder: 90,
  },
  {
    name: "SECRETARÍA MUNICIPAL DE DESARROLLO ECONÓMICO",
    categorySlug: "secretarias-municipales",
    tags: [
      "Economía",
      "Emprendimiento",
      "Mercados",
      "Dirección de Desarrollo Productivo de Pequeñas y Medianas Empresas",
      "Dirección de Desarrollo Productivo Artesanal",
      "Dirección de Agropecuaria y Seguridad Alimentaria",
      "Dirección de Servicios Municipales e Iniciativas Económicas",
      "Dirección Municipal de Transporte Público - Bus Municipal",
    ],
    sortOrder: 100,
  },
];

/** Catálogo oficial: nombres de unidad en orden institucional. */
export const SECRETARIA_CATALOG: string[] = ORG_UNIT_SEEDS.map((unit) => unit.name);

export const SECRETARIA_TAG_KEY = "secretaria";
export const UNTAGGED_SECRETARIA_ID = "_sin_secretaria";
export const UNTAGGED_SECRETARIA_NAME = "Sin secretaría asignada";

/** Etiquetas máximas por unidad y longitud de cada etiqueta (validación UI/API). */
export const MAX_UNIT_TAGS = 16;
export const MAX_UNIT_TAG_LENGTH = 120;

/**
 * Etiquetas históricas o libres que se agrupan bajo un nombre del catálogo
 * (datos registrados antes de existir el catálogo oficial).
 */
export const SECRETARIA_ALIASES: Record<string, string> = {
  hacienda: "SECRETARÍA MUNICIPAL DE ADMINISTRACIÓN Y FINANZAS",
  "secretaria de hacienda": "SECRETARÍA MUNICIPAL DE ADMINISTRACIÓN Y FINANZAS",
};

/** Clave de comparación: mayúsculas, sin acentos, sin símbolos. */
export function normalizedSecretariaKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, " ")
    .trim();
}

/** Clave de etiqueta normalizada para tolerar mayúsculas y acentos. */
export function normalizedTagKey(key: string): string {
  return key.trim().toLowerCase().replace(/í/g, "i");
}

/** Convierte un nombre en slug estable para una categoría. */
export function slugifyOrgCategory(value: string): string {
  return normalizedSecretariaKey(value).toLowerCase().replace(/\s+/g, "-");
}

/**
 * Normaliza una lista de etiquetas: recorta, descarta vacías, elimina
 * duplicados sin distinguir mayúsculas/acentos y limita cantidad/longitud.
 */
export function normalizeOrgTags(tags: readonly unknown[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const raw of tags) {
    if (typeof raw !== "string") continue;
    const tag = raw.trim().replace(/\s+/g, " ");
    if (!tag || tag.length > MAX_UNIT_TAG_LENGTH) continue;
    const key = normalizedSecretariaKey(tag);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(tag);
    if (result.length >= MAX_UNIT_TAGS) break;
  }

  return result;
}

/**
 * Índice de unidades por clave normalizada, incluyendo alias históricos.
 * Permite resolver el valor de la etiqueta `secretaria` de un servidor.
 */
export function buildOrgUnitIndex<T extends { name: string }>(units: readonly T[]): Map<string, T> {
  const index = new Map<string, T>();

  for (const unit of units) {
    index.set(normalizedSecretariaKey(unit.name), unit);
  }

  for (const [alias, target] of Object.entries(SECRETARIA_ALIASES)) {
    const targetUnit = index.get(normalizedSecretariaKey(target));
    if (targetUnit) {
      index.set(normalizedSecretariaKey(alias), targetUnit);
    }
  }

  return index;
}

/** Resuelve un valor de etiqueta `secretaria` contra una lista de unidades. */
export function resolveOrgUnit<T extends { name: string }>(
  units: readonly T[],
  value: string
): T | null {
  return buildOrgUnitIndex(units).get(normalizedSecretariaKey(value)) ?? null;
}
