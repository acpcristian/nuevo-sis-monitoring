-- Taxonomía Despacho Municipal: agrega las unidades del Despacho Alcaldesa
-- (nivel de asesoramiento y control, D.M. 195/2024) que falten.
-- Idempotente: se puede aplicar varias veces sin duplicar filas.

INSERT INTO "org_categories" ("id", "slug", "name", "description", "color", "sort_order", "created_at", "updated_at")
VALUES (
  'orgcat-despacho',
  'despacho',
  'Despacho Municipal',
  'Despacho del Alcalde y equipo de gabinete directo.',
  '#dc2626',
  5,
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
)
ON CONFLICT ("slug") DO NOTHING;

INSERT INTO "org_units" ("id", "name", "category_id", "tags", "sort_order", "active", "created_at", "updated_at")
SELECT v.id, v.name, c."id", v.tags, v.sort_order, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM (VALUES
  ('orgunit-despacho-municipal', 'DESPACHO MUNICIPAL', ARRAY['Alcaldía', 'Gabinete', 'Despacho']::TEXT[], 5),
  ('orgunit-despacho-asesoria-legal', 'DIRECCIÓN GENERAL DE ASESORÍA LEGAL', ARRAY['Asesoría legal', 'Jurídica']::TEXT[], 6),
  ('orgunit-despacho-auditoria-interna', 'UNIDAD DE AUDITORÍA INTERNA', ARRAY['Auditoría', 'Control interno']::TEXT[], 7),
  ('orgunit-despacho-transparencia', 'UNIDAD DE TRANSPARENCIA Y LUCHA CONTRA LA CORRUPCIÓN', ARRAY['Transparencia', 'Anticorrupción']::TEXT[], 8),
  ('orgunit-despacho-sumariante', 'UNIDAD SUMARIANTE', ARRAY['Sumarios', 'Jurídica']::TEXT[], 9),
  ('orgunit-despacho-gestion-social', 'UNIDAD DE GESTIÓN SOCIAL', ARRAY['Social', 'Gestión social']::TEXT[], 10),
  ('orgunit-despacho-relaciones-publicas', 'UNIDAD DE RELACIONES PÚBLICAS Y PROTOCOLO', ARRAY['Relaciones públicas', 'Protocolo']::TEXT[], 11),
  ('orgunit-despacho-relaciones-internacionales', 'DIRECCIÓN DE RELACIONES INTERNACIONALES', ARRAY['Internacional', 'Cooperación']::TEXT[], 12),
  ('orgunit-despacho-asuntos-jurisdiccionales', 'UNIDAD DE ASUNTOS JURISDICCIONALES', ARRAY['Jurídica', 'Asuntos jurisdiccionales']::TEXT[], 13),
  ('orgunit-despacho-normas-municipales', 'UNIDAD DE NORMAS MUNICIPALES Y ASUNTOS ADMINISTRATIVOS', ARRAY['Normas', 'Administrativo']::TEXT[], 14),
  ('orgunit-despacho-bienes-municipales', 'UNIDAD DE DEFENSA Y REGULARIZACIÓN DE BIENES DE DOMINIO MUNICIPAL', ARRAY['Bienes municipales', 'Regularización']::TEXT[], 15),
  ('orgunit-despacho-limites', 'UNIDAD DE LÍMITES', ARRAY['Límites', 'Territorio']::TEXT[], 16),
  ('orgunit-despacho-planificacion', 'DIRECCIÓN DE PLANIFICACIÓN', ARRAY['Planificación', 'Estratégica']::TEXT[], 17),
  ('orgunit-despacho-desarrollo-organizacional', 'UNIDAD DE DESARROLLO ORGANIZACIONAL', ARRAY['Organización', 'Procesos']::TEXT[], 18),
  ('orgunit-despacho-programacion-operaciones', 'UNIDAD DE PROGRAMACIÓN DE OPERACIONES', ARRAY['Operaciones', 'POA']::TEXT[], 19),
  ('orgunit-despacho-inversion-publica', 'UNIDAD DE INVERSIÓN PÚBLICA Y SEGUIMIENTO', ARRAY['Inversión', 'Seguimiento']::TEXT[], 20),
  ('orgunit-despacho-planificacion-estrategica', 'UNIDAD DE PLANIFICACIÓN ESTRATÉGICA', ARRAY['Planificación', 'Estratégica']::TEXT[], 21),
  ('orgunit-despacho-ordenamiento-territorial', 'UNIDAD DE ORDENAMIENTO TERRITORIAL', ARRAY['Territorio', 'Ordenamiento']::TEXT[], 22),
  ('orgunit-despacho-comunicacion', 'DIRECCIÓN DE COMUNICACIÓN', ARRAY['Comunicación', 'Difusión']::TEXT[], 23),
  ('orgunit-despacho-prensa', 'UNIDAD DE PRENSA', ARRAY['Prensa', 'Medios']::TEXT[], 24),
  ('orgunit-despacho-imagen-corporativa', 'UNIDAD DE IMAGEN CORPORATIVA', ARRAY['Imagen', 'Marca']::TEXT[], 25),
  ('orgunit-despacho-comunicacion-digital', 'UNIDAD DE COMUNICACIÓN DIGITAL', ARRAY['Digital', 'Redes']::TEXT[], 26)
) AS v(id, name, tags, sort_order)
CROSS JOIN "org_categories" c
WHERE c."slug" = 'despacho'
ON CONFLICT ("name") DO NOTHING;
