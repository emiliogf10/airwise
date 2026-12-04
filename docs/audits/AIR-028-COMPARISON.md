# AIR-028 — evolución del comparador inteligente

Implementación autorizada por adjunto54bdecda el30/11/2026; verificada el1/12 y cierre documental2/12/2026. **Hecha el2/12/2026.** IMP-011 implementada; F001/F002/F003 de la revisión post-AIR-027 se verifican abajo, sin reescribir sus evidencias originales. HEAD `ea774f9aa0c4e3a0482fa62e2698760ad210b128`, árbol modificado previamente por AIR-027 y su revisión: se preservó ese trabajo mediante baseline de276archivos. [Plan y aceptación](../../planning/AIR-028-PLAN.md).

## Resultado y decisiones

ComparisonPanel presenta selección con ruta/modalidad/fechas/precio/moneda/duración/conexiones y referencias técnicas secundarias. La selección por offerId, límites2–4, persistencia al filtrar/ordenar/paginar y reinicio por consulta/dataset permanecen en App, sin modificarlo. Las observaciones siguen fuera de selección.

Criterio seleccionado, cambios pendientes, operación en curso y última respuesta válida tienen texto propio. El resultado y cada grupo muestran result.primary; se oculta la respuesta invalidada mientras se edita o espera, sin consultas automáticas. El botón **Añadir estimaciones de traslado** descubre el modo terrestre y enfoca su primer control. No elige importes ni componentes por el usuario.

Métrica principal destacada una sola vez por alternativa; las demás conservan importe exacto, moneda y duración acreditada. Tarjetas paralelas desde42rem; tres columnas solo con tres alternativas desde65rem; cuatro en2×2. Subgrid progresivo alinea filas con fallback grid, sin altura fija. En móvil lectura vertical. Se reutilizan capas/tokens/foco/paleta AIR-026/027, sin librerías o recursos externos.

Solo recommendationIds/rank/reasons del servidor determinan recomendación y clasificación; no se reordena ni recalcula. Se conservan empates, líderes de ranking parcial, no evaluables, grupos incompatibles y moneda original. Subtotal del servidor, vuelo y estimaciones manuales se distinguen; componentes requeridos ausentes quedan desconocidos, nunca cero. No hay ahorro/deltas/FX, tiempo terrestre, coste final o disponibilidad real inventados.

Archivos de producto cambiados: [ComparisonPanel](../../frontend/src/components/ComparisonPanel.tsx) y [styles.css](../../frontend/src/styles.css), solo comparador/selección y sus medias. Pruebas: doce casos en [comparison-design](../../frontend/src/test/comparison-design.test.tsx) y un caso HTTP503sanitizado/reintento manual en [app.test](../../frontend/src/test/app.test.tsx). Sin cambios de App productivo, cliente/tipos/fixtures/backend/contratos/dependencias/CI/Docker.

## Evidencias y ejecución real

IDs de esta tabla usan prefijo AIR-028-. Las fechas exactas de cada captura, navegador, viewport, query, filtros, selección, detalles, criterio y estimaciones constan en [evidence.json](assets/air-028/evidence.json), junto a huellas de código antes/después, comandos/cwd/fechas/duraciones y49PNG auténticos. Misma revisión Git modificada indicada arriba; no confundir HEAD limpio con código examinado. Sin fuentes externas E7.

| ID | Tipo / responsable | Artefacto y resultado | Límite |
|---|---|---|---|
| EV-001 | E1 / Backend, Orchestrator | Contratos API/Travel Cost Engine, tipos/cliente/ComparisonPanel/App/CSS y baseline; backend revisó elegibilidad/grupos/rank/primary/subtotales | Inspección, no nuevo PASS de280tests backend |
| EV-002 | E4 / Orchestrator, QA | Before:82CLI correctos,5PNG y10medidas2/4, antes de editar; carpeta before y metadatos | Baseline30nov; zoom1/DPR1, cinco anchos |
| EV-003 | E2 / Orchestrator | npm.cmd run typecheck/lint/build exit0; npm.cmd test -- --reporter=dot exit0,93PASS/1SKIPPED/0fallos, cwd frontend,20.83s de proceso de suite | Integración opt-in omitida en suite ordinaria, ejecutada aparte |
| EV-004 | E3 / Orchestrator | node scripts/verify-demo.mjs0:12HTTP,3endpoints/4criterios/estimaciones; node scripts/verify-ui.mjs0:1test/6HTTP | UI usa jsdom, no navegador; URLs solo loopback |
| EV-005 | E4 / Orchestrator, QA | After-final:615CLI exit0,37PNG, escenarios2/3/4/cuatrocriterios/ground/errores/tie/EURUSD | Una versión Chromium, sin mocks o setters DOM |
| EV-006 | E4 / Orchestrator, QA | Supplement:91CLI exit0,7PNG mini-selección2/4 e importes terrestres, lectura directa de las capturas | Acotado a la evidencia visual faltante, no repite suite |
| EV-007 | E5 / QA, Orchestrator |51estados+5medidas de resultados;3110evaluaciones de contraste/32pares, mínimo5.138:1,0fallos/no verificables; cinco axe0violaciones/1incomplete cada uno | Contraste incompleto de decorativos●/→, no PASS automático ni certificación WCAG |
| EV-008 | E6 / especialistas reales | air028_frontend implementó/tests/revisó22after+3before; air028_backend solo contrato; air028_docs diseño/manual y22enlaces; air028_qa revisión independiente de fuentes/JSON/capturas | Reanudaciones por límite de uso registradas localmente; Orchestrator integra, sin fingir ejecución de otros |
| EV-009 | E2 / Orchestrator | Primer verify-ui exit1 por nombre accesible sin espacio; corrección en fuente y getByRole exacto, final integración0 | Intento fallido no llegó al navegador; logs conservados en .local/air028/live-after |

Comandos de validación frontend se ejecutaron offline con Node24.21.0, herramientas ya instaladas, entorno hijo sin variables de proveedores y sin instalar dependencias. Los logs extensos quedan en .local/air028/checks y live-after-final; el manifiesto versionado conserva lo necesario para interpretar los resultados sin esos logs. Perfil backend demo, JVM DevTools restart desactivado, bind127.0.0.1:8080, CORS exacto http://127.0.0.1:5173 y proxy Vite. Receta existente en [DEMO_RUNTIME](../developer-guide/DEMO_RUNTIME.md).

HTTP real: GET /api/v1/demo/airports200/demo-v1; POST /api/v1/demo/flight-searches200 para OPO/SCQ→MAD10–17feb2027, idaOPO12feb8ofertas,14febvacío,11–18febparcial,13feb503 y versiónretirada409; POST /api/v1/demo/comparisons200 por4primarias y subtotal con estimaciones. Entradas y assertions completas en [verify-demo](../../frontend/scripts/verify-demo.mjs); originales y tipos inalterados. No peticiones a proveedores o endpoints de cuenta.

Escenario de aceptación real en navegador: precio OPO100EUR/SCQ110EUR recomiendaOPO dentro del grupo. Estimaciones de ida OPO40/SCQ0 producen subtotales140/110 y recomiendaSCQ, sin alterar el precio del vuelo. Retorno requerido vacío deja subtotal desconocido y sin recomendación. Dos ofertas100EUR empatadas reciben#1/recomendación ambas. Selección de esas dos y95USD produce dos grupos: EURempatado y USDsingleton sin recomendación, sin conversión ni ganador global.

Navegador también acreditó cuatro criterios, invalidación sinHTTP, añadir/quitar, validación1e2 con otro campo40válido (solo el inválido marcado), foco/resumen/error/corrección0, selección máxima/persistente/página/contexto, vacío/parcial/error de búsqueda, observaciones, null/0 y regresión de portada/resultados. Las doce regresiones nuevas cubren contexto4ofertas, ida/vuelta/importe único, response.primary distinto del borrador, invalidación, CTA/foco, errores por control, orden/empates/ranking parcial, monedas/importes largos, subtotal caducado con ranknull y operación pendiente. App añade503 de comparación sanitizado y reintento; respuestas tardías ya estaban cubiertas.

Backend **NOT RUN** en AIR-028: las280pruebas son del cierre anterior, no una ejecución nueva. Backend recomendó no repetirlas con sus bytes y contratos intactos; integraciones actuales verifican lo afectado. Bootstrap sin caché, JAR/spring-boot:run, lector de pantalla, otros navegadores y fallback subgrid en un motor que no lo soporte **NOT RUN**. Carga transitoria no observada en navegador (busy=false al leer), prueba unitaria de carga/pending sí PASS; no se inventó captura o demora.

## Comparación visual y densidad

| Caso | Antes | Después |
|---|---|---|
|2alternativas escritorio | [Before1440](assets/air-028/before/comparison-2-1440.png) | [After1440](assets/air-028/after/comparison-2-1440.png) |
|4alternativas escritorio | [Before1440](assets/air-028/before/comparison-4-1440.png) | [After1440](assets/air-028/after/comparison-4-1440.png) |
|2alternativas móvil | [Before375](assets/air-028/before/comparison-2-375.png) | [After375](assets/air-028/after/comparison-2-375.png) |
| Selección nueva | Medición/DOM previo en manifiesto | [2móvil](assets/air-028/supplement/selection-2-375.png), [2escritorio](assets/air-028/supplement/selection-2-1440.png), [4móvil](assets/air-028/supplement/selection-4-375.png), [4inferior](assets/air-028/supplement/selection-4-bottom-375.png), [4escritorio](assets/air-028/supplement/selection-4-1440.png) |
| Subtotal y desconocido | Evidencia histórica post-AIR027 conservada | [Importes375](assets/air-028/supplement/comparison-ground-values-375.png), [1440](assets/air-028/supplement/comparison-ground-values-1440.png), [faltante](assets/air-028/after/comparison-ground-missing-375.png) |
| Estados | Metadata conserva query/criterio/expansión | [Validación](assets/air-028/after/comparison-validation-375.png), [corregido](assets/air-028/after/comparison-validation-fixed-375.png), [empate](assets/air-028/after/comparison-tie-375.png), [incompatibles](assets/air-028/after/comparison-incompatible-1440.png) |

Orchestrator inspeccionó personalmente before4desktop, after4desktop, mini2móvil y subtotalmóvil; especialistas revisaron muestras adicionales. No se generaron imágenes ficticias ni se alteraron las históricas.49PNG:5before+37after+7supplement, todos con contexto y SHA256 en manifiesto. UA HeadlessChrome155.0.0.0 reducida, tool agent-browser0.39.1; no se conoce versión completa de build. Viewports320/375/768/1024/1440×844, escala1/DPR1.

| Altura del bloque de resultados | Antes px | Después px |
|---|---:|---:|
|2ofertas,375 |978.03|1445.13|
|2ofertas,1440 |642.83|849.63|
|4ofertas,375 |1668.86|2361.73|
|4ofertas,1440 |1088.06|1370.63|

Condiciones equivalentes comprobadas automáticamente: mismo dataset/consulta/offerIds, filtros vacíos, orden/página, criterio precio, detalles cerrados, viewport/zoom/DPR; DOMRect. Dos ofertas roundtrip10–17feb y cuatro primeras one-way12feb. El manifiesto incluye los10pares y alturas de selección. **No se ha reducido la altura:** se añade contexto de selección, fechas, criterio y mayor jerarquía. La mejora es interpretación y alineación, con más desplazamiento; no se presenta como compactación o benchmark general. Fricción móvil restante AIR-028-F003 abajo, sin ocultar avisos o forzar alturas.

Foco visible3px/offset4, Tab de filtros, Enter/Space/quitar, CTA enfoca componente y error enfoca resumen; etiquetas con nombre preciso y campos inválidos asociados.31estados previos más2/3/4/EURUSD completan51estados runtime, sin overflow/controles sin etiqueta en la muestra;112partes D1/D2 con espaciado mínimo26.55px. Las capturas suplementarias añaden siete estados sin overflow, no se suman a los3110contrastes del run principal. Axe es parcial y no acredita WCAG completa.

## Hallazgos y resolución

Metadatos comunes: AIR-028, código sin commit bajo HEAD/huellas del manifiesto, perfil/demo-v1/Windows/navegador/fechas anteriores; responsable Orchestrator con Frontend y QA. Fuentes: ComparisonPanel/estilos/tests. Prioridad, gravedad y resolución son dimensiones separadas conforme a REVIEW_PROTOCOL. Commit de resolución: no realizado.

| ID estable | Naturaleza / impacto | Gravedad / prioridad / esfuerzo | Verificación / resolución | Evidencia y aceptación |
|---|---|---|---|---|
| REV-POST-AIR027-20261130-F001 | MejoraUX/visual: criterio/métricas difíciles de contrastar | N/A/P2/M | Confirmado / Resuelto | EV003–008; result.primary y métrica principal visibles,4criterios y paralelo real |
| REV-POST-AIR027-20261130-F002 | MejoraUX: selección con poco contexto | N/A/P2/S | Confirmado / Resuelto | EV003/005/006/008; ruta/modalidad/fechas/precio/duración/conexiones/quitar/IDs y2/4reales |
| REV-POST-AIR027-20261130-F003 | MejoraUX: estimaciones poco descubribles | N/A/P2/M | Confirmado / Resuelto | EV003–006/008; CTA/foco/desglose,100/110→140/110 y missing→unknown |
| AIR-028-F001 | Regresión introducida en primera iteración: nombre accesible del importe/moneda perdió espacio | Baja/P2/S | Confirmado / Resuelto | EV009/003/004; getByRole exacto e integración original pasan sin debilitar assertions |
| AIR-028-F002 | Defecto de accesibilidad preexistente: error marcaba todas entradas no vacías | Baja/P3/S | Confirmado / Resuelto dentro del formulario autorizado | EV001/003/005;40válida y1e2inválida, solo control erróneo marcado/descrito, sinHTTP; corrección0 válida |
| AIR-028-F003 | MejoraUX: preámbulo móvil y repetición dejan el primer importe bajo el viewport al alinear resultados | N/A/P3/S | Confirmado / Propuesto | EV005/006/007; evaluar una presentación más breve sin ocultar criterio/grupo/avisos; pendiente IMP-014 |

### AIR-028-F001 — nombre accesible

Condición: formulario de subtotal con2seleccionadas, control de importe cuya etiqueta separa visualmente el ID en span oculto. Reproducción de la iteración fallida: abrir modo/seleccionar ida y buscar textbox por nombre `Traslado al aeropuerto de ida · ID`. Se observó `ida· ID`, por recorte de espacio inicial dentro del span. Afectó al contrato accesible y falló verify-ui antes de navegador. Solución: espacio explícito fuera del span en importe y moneda. Confianza Alta, causa reproducida en test por getByRole; aceptación nombre exacto y suite/integración vigentes PASS. Sin nueva dependencia o regla de negocio; trazabilidad AIR-028/EV009→EV003/004, sin commit.

### AIR-028-F002 — errores por campo

Condición: dos importes requeridos, uno40válido y otro1e2inválido. Código anterior usaba errorglobal+campo-no-vacío para aria-invalid, marcando ambos. Causa/impacto: asociación demasiado amplia que dificultaba corregir el control adecuado. Se introdujo mapa porID al reorganizar este formulario de accesibilidad ya autorizado, manteniendo las reglas monetarias. Confianza Alta por fuente previa y prueba actual; solo importe/moneda incorrecto recibe error, resumen se enfoca, no hay petición inválida y tras0explícito el servidor responde. EV001/003/005. No implica corrección general fuera del comparador.

### AIR-028-F003 — recorrido móvil

Reproducir:375×844, comparación de subtotal con2ofertas y alinear `.comparison-results` al inicio. Criterio, explicación, advertencia y cabecera de grupo ocupan el primer viewport antes del importe. Datos presentes y legibles al desplazar, sin cálculo incorrecto o bloqueo. Causa confirmada: repetición/contexto añadido; confianza Alta, impacto heurístico de mayor recorrido, no estudio con personas. Recomendar experimento de síntesis/posicionamiento y medición equivalente; aceptación futura: acceder antes a métrica manteniendo avisos/semántica/foco/targets en5anchos. IMP-014 Propuesta, sin implementación ni tarea autorizada.

Los F004/005/007 de la revisión previa (escenarios demo, tarjetas de resultados y bootstrap) permanecen pendientes, no se cierran por mejorar el comparador. No hay regresión funcional bloqueante confirmada pendiente dentro del alcance final. Esto no es una auditoría de seguridad ni garantiza ausencia de defectos.

## Documentación, coordinación y siguiente incremento

Agentes reales: air028_frontend (implementación/tests/revisiónvisual), air028_backend (lectura acotada), air028_qa (helpers/revisión independiente) y air028_docs (diseño/manual). Orchestrator ejecutó servicios/pruebas/navegador y consolida. Hubo interrupciones por cuotas de agentes; se conservaron estado y resultados, sin atribuirles ejecuciones no realizadas. No DevOps/Database: no se necesitó infraestructura o persistencia.

Skills aplicadas: task-planning, testing-and-review, documentation-sync y agent-browser/core existente. Catálogos locales/globales/sistema descubiertos; modern-web-guidance sin caché utilizable conocida, no reintentada sin información nueva ni aplicada. Sin instalación o security-audit integral. Diseño/manual/plan/backlog/roadmap/mejoras/changelog/VALIDATION actualizados y adenda fechada al informe anterior.

Siguiente recomendado: IMP-012 como AIR-029 Propuesta, accesos a escenarios demo existentes. P2/S: hace descubribles ocho ofertas, monedas/unknown/parcial y el diferencial del motor a quien llega por primera vez; menor riesgo/esfuerzo que infraestructura o otra revisión estética. Seleccionar preset solo rellenaría el formulario, sinHTTP ni borrar selección hasta envío válido. Datos/consultas existentes y gate demo-v1, sin backend/fixtures/nuevos resultados. Alcance y aceptación en backlog, **implementación no autorizada**. Pulido móvil IMP-014P3 y resultados IMP-013 siguen propuestas; bootstrap limpio y seguridad son puertas separadas antes de publicación. AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas, recuperables.

Verificaciones documentales y de integridad finales en VALIDATION. No commit/push/publicación. Sesiones/procesos propios de todas las etapas detenidos; se conserva el archivo recuperable AIR-024 y se elimina solo ACTIVE_TASK al concluir la DoD.

Revisión suplementaria independiente completada: air028_qa inspeccionó las7PNG adicionales y confirmó mini-resúmenes/importe/desglose/unknown; dictamen favorable sin bloqueadores nuevos.424contrastes adicionales sin fallo, mínimo5.234:1. Filtros abiertos en suplemento según metadata; esos PNG no se usan como par de medición canónica. Principal más suplemento:706CLI/44PNG/58estados/3534evaluaciones;5PNGbefore aparte.

DoD final2/12/2026: validador documental0 (595destinos/26tareas), diff-check0 y guard0 (276archivosbaseline/264protegidosintactos). Se verifican49PNG conSHA256/viewport y sus metadatos,3IDs de hallazgo y9de evidencia sin duplicados. Búsqueda acotada de patrones sensibles en adiciones/nuevos sin incidencias, no escáner exhaustivo. Informe anterior preservado como prefijo exacto. Sesiones/puertos propios cerrados; seguimiento activo retirado al finalizar.
