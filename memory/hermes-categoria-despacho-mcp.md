---
type: project
title: Hermes respondía "no existe esa categoría" — causa raíz y reparación (Despacho)
date: 2026-11-28
---

## Síntoma
En Telegram, al pedir "Hermes, muéstrame los servidores asignados a Despacho y qué servicios…",
el agente respondía: "No existe esa categoría en el monitoreo. Solo datos técnicos:
nombre, IP, salud, servicios."

## Causas raíz (dos, encadenadas)
1. **Los filtros del MCP se descartaban.** `AgentToolsService.execute(name, rawArgs)` solo
   parseaba `rawArgs` cuando era un string JSON. El servidor MCP (`mcp.service.ts`) ya entrega
   `params.arguments` como **objeto**, así que `args` quedaba `{}` y
   `consultar_inventario(categoria="despacho")` devolvía TODO el inventario sin filtrar.
   El chat web no lo sufría porque `llm-chat.service.ts` pasa `call.arguments` como string.
2. **Despacho Municipal no existía en la BD.** La migración `20261118000000_org_taxonomy`
   solo sembró 4 categorías (sin `despacho`). `OrgTaxonomyService.ensureSeed()` solo sembraba
   si la tabla estaba **vacía**, así que en bases ya existentes (dev y producción) nunca se
   agregó la categoría ni la unidad DESPACHO MUNICIPAL. Resultado: aunque el filtro llegara,
   no había categoría que mapear.

## Reparación (commit `5019876`, desplegado en Coolify)
- `execute()` acepta argumentos como objeto además de string JSON (causa raíz 1).
- `ensureSeed()` ahora es **aditivo**: crea categorías/unidades del catálogo que falten sin
  sobrescribir ediciones. Al primer request, producción creó `despacho` + `DESPACHO MUNICIPAL`.
- Migración de paridad `20261128000000_org_despacho_seed` (idempotente).
- Fallback: si la etiqueta `secretaria` no coincide con una unidad, se resuelve la categoría
  por nombre (p. ej. tag "Despacho" → categoría "Despacho Municipal").
- Las tools, cuando un filtro devuelve 0, listan `categorias_disponibles` y el prompt prohíbe
  afirmar que la categoría no existe.
- Test de regresión: `tests/unit/services/agent-tools-args.test.ts`.

## Verificación en vivo (2026-11-28)
- `GET /api/v1/org-categories` → `despacho | Despacho Municipal | unitCount=1`.
- `GET /api/v1/secretarias` → DESPACHO MUNICIPAL con 1 servidor (`repo-img`; `SIGET` retirado).
- `tools/call consultar_inventario {"categoria":"despacho"}` vía MCP → 2 servidores con su
  lista de servicios y `categoria: "Despacho Municipal"`. Clave temporal revocada después.

## Actualización 2026-11-30 — Despacho como taxonomía con varias unidades
- `ORG_UNIT_SEEDS` ahora incluye las **21 unidades del Despacho Alcaldesa** (asesoramiento y
  control, D.M. 195/2024) además de `DESPACHO MUNICIPAL`: Asesoría Legal, Auditoría Interna,
  Transparencia, Sumariante, Gestión Social, Relaciones Públicas y Protocolo, Relaciones
  Internacionales, Asuntos Jurisdiccionales, Normas Municipales, Bienes de Dominio Municipal,
  Límites, Planificación (y sus unidades), Comunicación (Prensa, Imagen, Comunicación Digital).
  Total: **22 unidades** bajo la categoría `despacho`.
- Las tools `consultar_inventario` y `consultar_organizacion` aceptan el filtro **`unidad`**
  (nombre completo o parte), además de `categoria` y `etiqueta`. Ejemplo:
  `consultar_inventario(categoria="despacho", unidad="comunicación")`.
- Migración de paridad `20261130000000_org_despacho_units` (idempotente, `ON CONFLICT name`).
- La migración de paridad antigua `20261128000000_org_despacho_seed` se mantiene.
- Verificado en producción (deploy `9dfztl2mav3mvyrqredzxmuz`):
  `GET /api/v1/org-units` → 32 unidades totales, **22 de Despacho**;
  MCP `consultar_organizacion(categoria="despacho")` → 22 unidades;
  MCP `consultar_organizacion(categoria="despacho", unidad="comunicacion")` → solo
  Dirección de Comunicación y Unidad de Comunicación Digital.
- Las unidades nuevas se crean por `ensureSeed()` aditivo al primer request; no requieren
  aplicar migraciones en producción (el contenedor usa `db push`).

## Corrección 2026-12-01 — se revirtió la sub-estructura
- A pedido del dueño, **se eliminaron las 21 sub-unidades de Despacho**: el tablero de
  Secretarías debe mostrar solo **DESPACHO MUNICIPAL** y las **Secretarías Municipales**.
- `ORG_UNIT_SEEDS` volvió a tener solo `DESPACHO MUNICIPAL` en la categoría `despacho`;
  se borró la migración `20261130000000_org_despacho_units` y se eliminaron las filas en dev
  y producción (32 → 11 unidades; Despacho quedó con 1).
- El filtro `unidad` de las tools se mantiene (sirve para secretarías), pero el prompt ya no
  menciona sub-unidades de Despacho.
- Verificado en producción tras el deploy: una segunda consulta no vuelve a crear las
  unidades, porque `ensureSeed()` ya no las conoce.

## Notas de operación
- El dominio del panel (`panel.elalto.gob.bo`) devuelve **503**, pero la API de Coolify
  responde en **`http://172.16.100.22:8000`** (usar esa base para deploy/consultas).
- La app responde por **HTTPS** (`https://nexocontrol.elalto.gob.bo`). `http://` ahora
  devuelve **307** hacia HTTPS; desde local se puede usar `curl -k https://172.16.100.22`
  con `Host: nexocontrol.elalto.gob.bo`.
- El healthcheck del contenedor usa `curl`, que no existe en la imagen (`curl: not found`)
  y aun así reporta exit 0 → contenedores "healthy" falsos. Pendiente de corregir.
