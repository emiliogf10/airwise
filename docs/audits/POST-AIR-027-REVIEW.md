# Revisión post-AIR-027 y decisión del siguiente incremento

Revisión **REV-POST-AIR027-20261130**,30/11/2026, cerrada como revisión y planificación; ninguna implementación nueva aprobada. HEAD `ea774f9aa0c4e3a0482fa62e2698760ad210b128`, con AIR-027 sin commit al inicio. El código examinado incluye esos cambios: huella de producto y condiciones completas en [evidence.json](assets/post-air-027/2026-11-30/evidence.json). No atribuir el checkout al HEAD limpio.

## Dictamen y estado real

Airwise es operativa en este Windows con las dependencias/cachés existentes, perfil demo y loopback. Backend Java21.0.12+8/Boot4.1.2, WrapperMaven3.10.0 (instalado3.9.16); Node24.21.0/npm11.19.0, Vite8.3.8. No requiere PostgreSQL, Docker, claves de proveedores o servicios de pago. Java arrancó con argsfile generado realmente en PowerShell y devolvió catálogo200/demo-v1/cuatro aeropuertos; Vite5173/proxy8080 y origen CORS exacto funcionaron en HTTP/UI/navegador. [Pasos completos para PowerShell](../developer-guide/DEMO_RUNTIME.md#arranque-conjunto-desde-powershell--revisión-post-air-027).

**No se confirmaron defectos funcionales nuevos ni regresiones de AIR-027 en el alcance revisado.** No es garantía de ausencia de defectos o vulnerabilidades. No se repitió auditoría integral de seguridad ni recuperación Docker. AIR-022 permanece aplazada/Propuesta; AIR-023/AIR-024 Bloqueadas, con evidencias y archivo recuperable intactos.

Se recomienda preparar **AIR-028, Propuesta**, centrada en IMP-011. El principal problema de experiencia es interpretar la recomendación y contrastar métricas, no un cálculo incorrecto. No se autoriza implementación por registrar esta decisión. [Plan ejecutable y aceptación](../../planning/AIR-028-PLAN.md).

## Registro de evidencia

Todos los EV siguientes usan el prefijo `REV-POST-AIR027-20261130-`. Fecha de obtención30/11/2026 salvo las capturas históricas expresamente fechadas; revisión Git y árbol anteriores aplican a todos. Entradas/valores son sintéticos; logs extensos quedan en .local. E1–E7 y estados según [protocolo](../developer-guide/REVIEW_PROTOCOL.md). No se emplearon fuentes externas E7.

| ID | Tipo / responsable | Qué se comprobó y artefacto revisable | Resultado / límite | Hallazgos |
|---|---|---|---|---|
| EV-001 | E1 / Orchestrator, Frontend, Backend | [ComparisonPanel](../../frontend/src/components/ComparisonPanel.tsx), [CSS](../../frontend/src/styles.css), [SearchForm](../../frontend/src/components/SearchForm.tsx), [contrato](../api/API_DESIGN.md), [motor](../architecture/TRAVEL_COST_ENGINE.md), POM, cliente/tipos, diseño y documentación | Inspección estática y huella; no prueba ejecución por sí sola | F001–F008 |
| EV-002 | E2 / Backend | Wrapper offline `test`, cwd backend, caché existente AIR-011;280tests/28clases/0fallos/0errores/0omitidas, exit0,52.731s; comandos/versiones en tabla inferior | PASS; compiler/testCompile actualizados, no compilación limpia | F007 |
| EV-003 | E2 / Orchestrator | Checks frontend exactos y fecha/duración/cwd/exit en evidence.json;80PASS/1SKIPPED, typecheck/lint/build0 | PASS de suite ordinaria, integración omitida ejecutada aparte; aviso preexistente jsdom/search no ocultado | F001–F003,F006 |
| EV-004 | E3 / Orchestrator | Scripts versionados [HTTP](../../frontend/scripts/verify-demo.mjs) y [UI/HTTP](../../frontend/scripts/verify-ui.mjs); escenarios y respuestas de tabla inferior | 12HTTP por cliente +6HTTP de UI; no son navegador real | F003,F004 |
| EV-005 | E4 / Orchestrator, revisión visual Frontend | 21PNG actuales con navegador/versión/viewport/fecha/query/filtros/selección/expansión/zoom en [manifiesto](assets/post-air-027/2026-11-30/evidence.json); enlaces abajo | 326comandos CLI exit0, sin mocks ni setters DOM; una versión Chromium | F001–F005 |
| EV-006 | E5 / Orchestrator, QA | Cinco alturas actuales y comparativa AIR-027 en evidence.json,31estados de métricas y tres axe; método DOMRect/sRGB sobre fondos efectivos | Sin overflow observado; no benchmark representativo ni certificación WCAG | F005 |
| EV-007 | E6 / agentes Frontend, Backend, Security & QA, Documentation | Dictámenes integrados en este informe y plan; notas extensas .local/post-air027 por rol | Backend contratos/tests; Frontend12PNG históricos+14actuales; QA21PNG/JSON; Documentation protocolo sin duplicación. Sin bloqueadores nuevos confirmados | F001–F008 |
| EV-008 | E2 / Backend, Orchestrator | Argsfile generado con PowerShell y ejecutado `java @.local/post-air027/backend/demo-java.args`, cwd raíz; GET /api/v1/demo/airports200, demo-v1,4items; proceso propio detenido | PASS actual sin BD; no acredita clon nuevo, JAR o spring-boot:run | F007 |
| EV-009 | E2 / Backend | Mismo Wrapper offline con `spring-boot:help`: exit1 por dependencias no cacheadas del plugin | BLOCKED disponibilidad del goal; launcher de diagnóstico0 no equivale PASS Maven. Sin descargas | F007 |
| EV-010 | E1 / Orchestrator, Documentation | Guía frontend inventario actual y escala general backlog; resolución documental contrastada con archivos/protocolo | Correcciones documentales, sin producto; validación final resumida en VALIDATION | F006,F008 |

### Registro de pruebas actuales

| Comando exacto / cwd | Perfil y resultado | Alcance / omisiones |
|---|---|---|
| `java -version`, `mvn.cmd -version`, `node --version`, `npm.cmd --version` / raíz; Wrapper `--version` / backend | PASS exit0; versiones arriba | No instala herramientas |
| `.\mvnw.cmd -o -B -ntp "-Dmaven.repo.local=$airwiseCache/repository" test` / backend; MAVEN_USER_HOME=$airwiseCache/maven-home | PASS280/0/0/0, exit0,52.731s | $airwiseCache es ruta absoluta a .local/air011; caché previa, sin clean |
| mismo Wrapper/cache con `spring-boot:help` / backend | BLOCKED, exit1 | No se ejecutó run/package, no se reintentó descarga |
| `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run build` / frontend | PASS exit0 cada uno | Node24.21.0; build es compilación, no tiempo de carga |
| `npm.cmd test -- --reporter=dot` / frontend | PASS80,SKIPPED1,fallos0/errores0,exit0,19.408s | Vitest5.1.1; caso opt-in se ejecutó aparte |
| `node scripts/verify-demo.mjs` / frontend, servicios8080/5173 activos | PASS exit0,12HTTP | Contratos reales, no mocks/proveedores |
| `node scripts/verify-ui.mjs` / frontend | PASS1test,exit0,6HTTP | jsdom funcional, no layout de navegador |
| `py -3.14 .local/post-air027/live_checks.py` / raíz | PASS exit0,326CLI,21PNG | Java/Vite existentes, agent-browser0.39.1; script local de evidencia, no requisito de un clon |
| `py -3.14 .local/post-air027/startup_check.py` / raíz | PASS exit0,catalog200 | Ejecutó el argsfile generado en PowerShell, limpieza comprobada |

HTTP real usa Origin http://127.0.0.1:5173 y solo tres rutas demo. Entradas sanitizadas: datasetVersion=demo-v1,1adulto/ECONOMY, consulta OPO+SCQ→MAD10/02/2027–17/02/2027; filtros vacíos y páginas explícitas. GET `/api/v1/demo/airports` espera200/v1/4items. POST `/api/v1/demo/flight-searches` espera200/dos ofertas ida/vuelta y una observación; ida OPO→MAD12feb devuelve8ofertas, incluido0EUR/null/USD;14feb200/vacío;11–18feb200/PARTIAL;13feb503/PROVIDERS_FAILED y versión demo-retired409. POST `/api/v1/demo/comparisons` con los dos offerIds obtenidos y cada una de las4primarias espera200/2filas/grupos/alcance EVALUABLE_GROUP; KNOWN_SUBTOTAL con20EUR por oferta espera120/130EUR. Fuente de entradas/asserts completa en verify-demo.mjs; no se publican volcados privados.

En navegador se reprodujo además: filtroSCQ/aplicar/reset, edición sin solicitud, PRICE_ASC aplicado explícitamente, selección porSpace/Enter, máximo4/liberación, página2 conservando selección, nueva consulta borrándola, detalles y observaciones, vacío/error/parcial. Cinco Tab desde summary siguieron OPO→SCQ→D1→D2→conexiones. Comparación de vuelo100/110EUR recomiendaOPO; estimaciones de ida40/0EUR producen140/110EUR y recomendaciónSCQ; retorno requerido vacío produce subtotal desconocido y ninguna recomendación. Ver manifiesto con filas leídas, sin recalcular el ranking en frontend.

Carga transitoria en navegador **NO OBSERVADA**: la lectura inmediata encontró busy=false; no se simularon retrasos ni se acredita captura de carga. El test unitario de carga sí pasó. Empates y no evaluables tienen cobertura de dominio/tests, no se afirma haber visto todos los empates en UI real. No se ejecutó lector de pantalla, otros navegadores, zoom nativo exhaustivo, instalación desde clon sin caché, publicación o seguridad integral.

## Revisión visual y tres perfiles de uso

AIR-023 histórico muestra cabecera e introducción altas y el formulario fuera del primer viewport375×844; AIR-026 concentra explicación y hace visible el primer control. AIR-027 mejora horarios, IATA, conexiones, precio y selección conservando identidad. Se inspeccionaron las capturas directamente, no solo JSX/CSS. [Histórico375 AIR-023](assets/air-023/home-375.png), [AIR-026](assets/air-026/primary-375.png), [AIR-027](assets/air-027/verified/after-results-375.png); fechas/contextos históricos separados en sus informes. No se modifica la evidencia anterior ni se atribuye al código actual el defecto plural ya resuelto AIR023-V01/IMP-009/AIR-025.

| Perfil (evaluación heurística, no estudio con personas) | Capacidad entendible | Fricción fundamentada |
|---|---|---|
| Viajero que busca vuelo económico | Ejemplo/búsqueda, importe/moneda y orden por grupo compatible | Criterio y razones poco visibles al mirar el resultado del comparador; F001 |
| Viajero que compara aeropuertos/tiempo/coste | OPO/SCQ, duración acreditada y estimaciones manuales funcionan | Selección con pocos atributos y transporte oculto hasta elegir subtotal; F002/F003 |
| Reclutador que llega por primera vez | Marca/eslogan/transparencia y controles iniciales claros | Un único ejemplo no descubre variedad del dataset ni el diferencial terrestre; F003/F004 |

Los tokens/capas/paleta/foco y breakpoints42/65rem están presentes. El comparador conserva sus estilos anteriores (p.ej. selection-box #e8eee7/radio1rem, styles234; grupo243) frente a panel1.25rem de AIR-027: excepción heredada, no segunda identidad ni defecto probado. AIR-028 deberá reutilizar tokens y armonizar sus componentes, sin reescribir todo el CSS ni introducir librería.

| Métrica SCQ b7b45378 | AIR-027 | Actual | Variación |
|---|---:|---:|---:|
| Tarjeta320px | 777.0625px | 777.0625px | 0px |
| Tarjeta375px | 709.1875px | 709.1875px | 0px |
| Tarjeta768px | 656.625px | 656.625px | 0px |
| Tarjeta1024/1440px | 415.625px | 415.625px | 0px |

Condiciones EV-006: misma oferta/dataset/consulta OPO+SCQ→MAD10–17feb, filtros vacíos, sin selección, detalles cerrados, viewport altura844, zoom/escala1/DPR1, DOMRect. Una tarjeta375 consume84.03% de un viewport844: es extensa, pero presenta dos trayectos y garantías de precio. La lectura es razonable; reducción adicional es oportunidadP3, no bloqueante ni razón para quitar advertencias. Frente al baseline anterior aAIR-027807.9375px, la reducción histórica sigue siendo12.22%; no es una mejora nueva de esta revisión ni benchmark de todos los vuelos.

Accesibilidad parcial actual:31estados+5medidas de resultados, sin overflow ni controles sin etiqueta en la muestra;1717evaluaciones/34pares únicos de contraste, mínimo5.080:1,0fallos/0no verificables. Tres axe4.12.1:0violaciones y1incomplete cada uno (caracteres decorativos●/→), no convertidos en PASS. Inputs/labels cortos D1/D2:112partes con espaciado revisado, distancia mínima26.55px; Enter/Space/foco3px+offset4 y cinco Tabs acreditados, no recorrido exhaustivo. Un Chromium Headless con UA155.0.0.0/Windows (UA reducida; versión completa del binario no comprobada), no conformidad WCAG completa.

Capturas actuales seleccionadas (todas en [manifiesto](assets/post-air-027/2026-11-30/evidence.json)): [resultados375](assets/air-027/verified/after-results-375.png), [768](assets/air-027/verified/after-results-768.png), [1440](assets/air-027/verified/after-results-1440.png), [filtros cerrados](assets/air-027/verified/after-filters-closed-375.png)/[abiertos](assets/air-027/verified/after-filters-open-375.png), [comparador375](assets/air-027/verified/after-comparison-375.png), [subtotal1440](assets/post-air-027/2026-11-30/comparison-ground-1440.png), [subtotal375](assets/post-air-027/2026-11-30/comparison-ground-375.png), [formulario terrestre](assets/post-air-027/2026-11-30/comparison-ground-form-375.png), [retorno desconocido](assets/post-air-027/2026-11-30/comparison-ground-missing-375.png). Portada, selección, detalles, precio0/null y vacío/error/parcial también están en el manifiesto con contexto real.

## Hallazgos consolidados

Los IDs de las filas y fichas llevan el prefijo `REV-POST-AIR027-20261130-`. Gravedad **No aplicable** en estas mejoras/documentación/bloqueo de entorno: no se transforman en defectos de producto. Fecha/revisión/entorno comunes son los de EV-001/EV-005; cada ficha concreta su evidencia y condiciones. Confianza Alta salvo donde se indica; verificación de una oportunidad significa que se observó la fricción, no que se haya demostrado un daño con usuarios. Estado de resolución separado de verificación. No se registran vulnerabilidades ni regresiones nuevas confirmadas.

| ID | Hallazgo | Tipo | Gravedad | Prioridad | Esfuerzo | Confianza | Evidencia | Verificación / resolución |
|---|---|---|---|---|---|---|---|---|
| F001 | Criterio y métricas difíciles de contrastar | Mejora visual/UX | No aplicable | P2 | M | Alta | EV-001/005/007 | Confirmado / Propuesto |
| F002 | Selección con poco contexto de viaje | Mejora UX | No aplicable | P2 | S | Alta | EV-001/005/007 | Confirmado / Propuesto |
| F003 | Estimaciones poco descubribles | Mejora UX | No aplicable | P2 | M | Alta | EV-001/004/005/007 | Confirmado / Propuesto |
| F004 | Un ejemplo no descubre escenarios demo | Mejora UX | No aplicable | P2 | S | Alta | EV-001/004/005 | Confirmado / Propuesto |
| F007 | Goal plugin no disponible offline | Bloqueo de entorno | No aplicable | P2 | M | Alta | EV-002/008/009 | Confirmado / Bloqueado para ese canal |
| F005 | Densidad móvil aún elevada | Mejora visual | No aplicable | P3 | S | Alta | EV-005/006 | Confirmado / Aplazado |
| F006 | Inventario frontend de pruebas antiguo | Documentación | No aplicable | P3 | XS | Alta | EV-001/010 | Confirmado / Resuelto documentalmente |
| F008 | Escala general de prioridad incompleta | Documentación | No aplicable | P3 | XS | Alta | EV-001/010 | Confirmado / Resuelto documentalmente |

### REV-POST-AIR027-20261130-F001 — Criterio y métricas difíciles de contrastar

- **Metadatos:** revisión/fecha/HEAD comunes de este informe; responsable Frontend. Tipo/gravedad/prioridad/esfuerzo/confianza/verificación/resolución: fila F001 de la matriz. Categoría: presentación/uso para F001–005, documentación para F006/F008, entorno para F007.
- **Componente:** `frontend/src/components/ComparisonPanel.tsx:56–68; frontend/src/styles.css:245–246`; pantalla/contrato comparador y API_DESIGN para F001–003, búsqueda demo para F004/F005; no aplicable contrato de producto para F006–008.
- **Condiciones y reproducción:** Comparador de dos ofertas OPO/SCQ, primero precio y luego subtotal40/0. Comparar, cambiar a subtotal y mirar la cabecera del resultado.
- **Observado y esperado propuesto:** El grupo no repite result.primary; filas verticales y subtotal menos destacado exigen volver al selector para explicar SCQ110 sobre OPO100. Se propone criterio visible y métricas alineadas; los importes actuales son correctos.
- **Causa e impacto:** Presentación heredada confirmada; impacto heurístico de mayor esfuerzo de lectura, no error de cálculo.
- **Recomendación:** Cabecera con criterio respondido por servidor; métrica principal destacada; columnas solo cuando sean legibles y lectura móvil lineal.
- **Aceptación verificable:** Poder explicar el cambio de recomendación140/110 sin volver al selector; conservar motivos, grupos y no evaluables.
- **Evidencia:** EV-001, EV-005, EV-007, prefijo común de revisión. No existe evidencia de implementación/resolución para propuestas.
- **Restricciones/trazabilidad:** IMP-011 / AIR-028 Propuesta. Cambios de producto pendientes de autorización; no requiere nuevo backend para F001–003. Hallazgos relacionados: F001/F002/F003 entre sí; F004/F005 independientes. Commit de resolución: no realizado. Para F006/F008 la evidencia de resolución es la documentación actual y sus verificaciones, no una prueba de producto.

### REV-POST-AIR027-20261130-F002 — Selección con poco contexto

- **Metadatos:** revisión/fecha/HEAD comunes de este informe; responsable Frontend. Tipo/gravedad/prioridad/esfuerzo/confianza/verificación/resolución: fila F002 de la matriz. Categoría: presentación/uso para F001–005, documentación para F006/F008, entorno para F007.
- **Componente:** `frontend/src/components/ComparisonPanel.tsx:38–40`; pantalla/contrato comparador y API_DESIGN para F001–003, búsqueda demo para F004/F005; no aplicable contrato de producto para F006–008.
- **Condiciones y reproducción:** Selección de dos o más ofertas, incluso de la misma ruta. Seleccionar y bajar a la lista antes de comparar.
- **Observado y esperado propuesto:** Lista muestra ruta, ID corto y precio, sin fecha/duración/conexiones. Se propone resumen reconocible para distinguir ofertas sin volver a resultados.
- **Causa e impacto:** Campos ya existen en FlightOffer; omisión de presentación confirmada, no pérdida del ID funcional.
- **Recomendación:** Mini-resumen con fechas/modalidad/duración y precio; ID en trazabilidad; acción quitar nativa.
- **Aceptación verificable:** Distinguir dos ofertas de igual ruta sin usar el ID; 2–4 y persistencia/contexto sin cambios.
- **Evidencia:** EV-001, EV-005, EV-007, prefijo común de revisión. No existe evidencia de implementación/resolución para propuestas.
- **Restricciones/trazabilidad:** IMP-011 / AIR-028 Propuesta. Cambios de producto pendientes de autorización; no requiere nuevo backend para F001–003. Hallazgos relacionados: F001/F002/F003 entre sí; F004/F005 independientes. Commit de resolución: no realizado. Para F006/F008 la evidencia de resolución es la documentación actual y sus verificaciones, no una prueba de producto.

### REV-POST-AIR027-20261130-F003 — Estimaciones poco descubribles

- **Metadatos:** revisión/fecha/HEAD comunes de este informe; responsable Frontend. Tipo/gravedad/prioridad/esfuerzo/confianza/verificación/resolución: fila F003 de la matriz. Categoría: presentación/uso para F001–005, documentación para F006/F008, entorno para F007.
- **Componente:** `frontend/src/components/ComparisonPanel.tsx:43–48`; pantalla/contrato comparador y API_DESIGN para F001–003, búsqueda demo para F004/F005; no aplicable contrato de producto para F006–008.
- **Condiciones y reproducción:** Modo precio inicial y luego KNOWN_SUBTOTAL. Comparar por vuelo; elegir subtotal; añadir40aOPO y0aSCQ; requerir retorno vacío.
- **Observado y esperado propuesto:** El formulario terrestre solo aparece al elegir la cuarta opción. El valor diferencial queda escondido; backend demuestra cambio de recomendación y unknown correcto.
- **Causa e impacto:** Condicional de interfaz confirmado; no falta una capacidad backend.
- **Recomendación:** Explicar/mostrar entrada al modo estimaciones junto a criterios; mantener envío explícito, desglose y componentes faltantes.
- **Aceptación verificable:** Usuario puede descubrir el modo y entender140/110 y retorno desconocido; ningún total final o precio real inventado.
- **Evidencia:** EV-001, EV-004, EV-005, EV-007, prefijo común de revisión. No existe evidencia de implementación/resolución para propuestas.
- **Restricciones/trazabilidad:** IMP-011 / AIR-028 Propuesta. Cambios de producto pendientes de autorización; no requiere nuevo backend para F001–003. Hallazgos relacionados: F001/F002/F003 entre sí; F004/F005 independientes. Commit de resolución: no realizado. Para F006/F008 la evidencia de resolución es la documentación actual y sus verificaciones, no una prueba de producto.

### REV-POST-AIR027-20261130-F004 — Escenarios demo poco descubribles

- **Metadatos:** revisión/fecha/HEAD comunes de este informe; responsable Frontend. Tipo/gravedad/prioridad/esfuerzo/confianza/verificación/resolución: fila F004 de la matriz. Categoría: presentación/uso para F001–005, documentación para F006/F008, entorno para F007.
- **Componente:** `frontend/src/components/SearchForm.tsx:30–37; dataset demo existente`; pantalla/contrato comparador y API_DESIGN para F001–003, búsqueda demo para F004/F005; no aplicable contrato de producto para F006–008.
- **Condiciones y reproducción:** Primera visita y calendario2027 que admite más consultas que las fixtures cubiertas. Cargar ejemplo; buscar cómo descubrir ida con8ofertas, parcial y error desde la interfaz.
- **Observado y esperado propuesto:** Un ejemplo10–17feb es accesible; no hay selector visible para12/11/13/14feb. Un reclutador puede no descubrir diversidad. Se proponen presets documentados/visibles.
- **Causa e impacto:** Única acción example confirmada; no es bug que una consulta válida devuelva vacío.
- **Recomendación:** Proponer por separado accesos a escenarios existentes, sin fabricar cobertura ni cambiar fixtures.
- **Aceptación verificable:** Escenarios de ida/partial/empty/error identificables y rotulados sintéticos; no ampliar automáticamente AIR-028.
- **Evidencia:** EV-001, EV-004, EV-005, prefijo común de revisión. No existe evidencia de implementación/resolución para propuestas.
- **Restricciones/trazabilidad:** IMP-012 Propuesta; tarea AIR no asignada. Cambios de producto pendientes de autorización; no requiere nuevo backend para F001–003. Hallazgos relacionados: F001/F002/F003 entre sí; F004/F005 independientes. Commit de resolución: no realizado. Para F006/F008 la evidencia de resolución es la documentación actual y sus verificaciones, no una prueba de producto.

### REV-POST-AIR027-20261130-F005 — Densidad de tarjeta móvil

- **Metadatos:** revisión/fecha/HEAD comunes de este informe; responsable Frontend. Tipo/gravedad/prioridad/esfuerzo/confianza/verificación/resolución: fila F005 de la matriz. Categoría: presentación/uso para F001–005, documentación para F006/F008, entorno para F007.
- **Componente:** `frontend/src/components/FlightCard.tsx:50–76; frontend/src/styles.css:181–217`; pantalla/contrato comparador y API_DESIGN para F001–003, búsqueda demo para F004/F005; no aplicable contrato de producto para F006–008.
- **Condiciones y reproducción:** SCQ b7b45378,375×844, demás condiciones EV-006. Buscar ejemplo y medir tarjeta contraída.
- **Observado y esperado propuesto:** 709.1875px,84.03%viewport; se leen dos trayectos/alcance/evidencia. Sigue habiendo desplazamiento para comparar varias ofertas.
- **Causa e impacto:** Distribución vertical y metadatos visibles confirmados; no se afirma defecto ni ahorro posible sin prototipo.
- **Recomendación:** Aplazar experimento acotado de compactación con medición equivalente; no alturas fijas ni ocultar moneda/unknown/avisos.
- **Aceptación verificable:** Solo aprobar cambio si reduce desplazamiento manteniendo legibilidad/garantías/targets en5anchos.
- **Evidencia:** EV-005, EV-006, prefijo común de revisión. No existe evidencia de implementación/resolución para propuestas.
- **Restricciones/trazabilidad:** IMP-013 Propuesta; IMP-010/AIR-027 antecedentes, sin reabrirlos. Cambios de producto pendientes de autorización; no requiere nuevo backend para F001–003. Hallazgos relacionados: F001/F002/F003 entre sí; F004/F005 independientes. Commit de resolución: no realizado. Para F006/F008 la evidencia de resolución es la documentación actual y sus verificaciones, no una prueba de producto.

### REV-POST-AIR027-20261130-F006 — Inventario frontend de pruebas antiguo

- **Metadatos:** revisión/fecha/HEAD comunes de este informe; responsable Orchestrator/Documentation. Tipo/gravedad/prioridad/esfuerzo/confianza/verificación/resolución: fila F006 de la matriz. Categoría: presentación/uso para F001–005, documentación para F006/F008, entorno para F007.
- **Componente:** `docs/developer-guide/FRONTEND.md:72`; pantalla/contrato comparador y API_DESIGN para F001–003, búsqueda demo para F004/F005; no aplicable contrato de producto para F006–008.
- **Condiciones y reproducción:** Lectura de estructura actual frente a archivos presentes. Contar src/test/*.test.* y comparar con la guía que decía cuatro.
- **Observado y esperado propuesto:** Hay siete archivos de pruebas más dos de soporte. La descripción presente de cuatro no cubría homepage/dynamic-text/results-design.
- **Causa e impacto:** Documentación no sincronizada tras nuevos incrementos; no afecta ejecución.
- **Recomendación:** Actualizar exclusivamente inventario actual y enlazar resultados vigentes; mantener53tests como histórico AIR-018.
- **Aceptación verificable:** Guía enumera siete ficheros y conserva el histórico; validador de enlaces correcto.
- **Evidencia:** EV-001, EV-010, prefijo común de revisión. No existe evidencia de implementación/resolución para propuestas.
- **Restricciones/trazabilidad:** Revisión actual; sin nueva tarea o IMP; resolución aún sin commit. Cambios de producto pendientes de autorización; no requiere nuevo backend para F001–003. Hallazgos relacionados: F001/F002/F003 entre sí; F004/F005 independientes. Commit de resolución: no realizado. Para F006/F008 la evidencia de resolución es la documentación actual y sus verificaciones, no una prueba de producto.

### REV-POST-AIR027-20261130-F007 — Canal Maven plugin no cacheado

- **Metadatos:** revisión/fecha/HEAD comunes de este informe; responsable Backend. Tipo/gravedad/prioridad/esfuerzo/confianza/verificación/resolución: fila F007 de la matriz. Categoría: presentación/uso para F001–005, documentación para F006/F008, entorno para F007.
- **Componente:** `backend/pom.xml; DEMO_RUNTIME.md; caché local no versionada`; pantalla/contrato comparador y API_DESIGN para F001–003, búsqueda demo para F004/F005; no aplicable contrato de producto para F006–008.
- **Condiciones y reproducción:** Wrapper -o y repositorio AIR-011. Ejecutar spring-boot:help offline con el mismo repositorio del test.
- **Observado y esperado propuesto:** Exit1 por buildpack-platform4.1.2/loader-tools4.1.2/shade3.6.0/commons-logging1.3.5/micrometer-observation1.16.8 no cacheados. Java directo funciona; clon nuevo no acreditado.
- **Causa e impacto:** Ausencia de artefactos en caché confirmada. No se deduce fallo de Spring, instalación o Docker.
- **Recomendación:** Mantener receta Java verificada y advertencia de prerrequisitos; validar bootstrap limpio en alcance futuro autorizado.
- **Aceptación verificable:** Para cerrar limitación: probar desde caché/clon controlado y registrar goal arrancado/HTTP/limpieza; no basta launcher0.
- **Evidencia:** EV-002, EV-008, EV-009, prefijo común de revisión. No existe evidencia de implementación/resolución para propuestas.
- **Restricciones/trazabilidad:** Sin tarea nueva autorizada; distinto del bloqueo Docker AIR-024. Cambios de producto pendientes de autorización; no requiere nuevo backend para F001–003. Hallazgos relacionados: F001/F002/F003 entre sí; F004/F005 independientes. Commit de resolución: no realizado. Para F006/F008 la evidencia de resolución es la documentación actual y sus verificaciones, no una prueba de producto.

### REV-POST-AIR027-20261130-F008 — Prioridades generales incompletas

- **Metadatos:** revisión/fecha/HEAD comunes de este informe; responsable Documentation/Orchestrator. Tipo/gravedad/prioridad/esfuerzo/confianza/verificación/resolución: fila F008 de la matriz. Categoría: presentación/uso para F001–005, documentación para F006/F008, entorno para F007.
- **Componente:** `planning/BACKLOG.md:7; REVIEW_PROTOCOL.md`; pantalla/contrato comparador y API_DESIGN para F001–003, búsqueda demo para F004/F005; no aplicable contrato de producto para F006–008.
- **Condiciones y reproducción:** Comparar escala general P0–P2 con uso históricoP3 y protocoloP4. Leer definiciones y tarea AIR-025/IMP-009.
- **Observado y esperado propuesto:** P3 ya usado pero no definido en escala general. Se completa P0–P4 sin reclasificar tareas antiguas.
- **Causa e impacto:** Omisión documental confirmada, sin impacto funcional de producto.
- **Recomendación:** Aclarar escala general y enlazar protocolo; no convertir prioridad en gravedad o aprobación.
- **Aceptación verificable:** P0–P4 definidos y estados previos intactos; comprobación documental.
- **Evidencia:** EV-001, EV-010, prefijo común de revisión. No existe evidencia de implementación/resolución para propuestas.
- **Restricciones/trazabilidad:** Revisión actual; resolución documental sin commit. Cambios de producto pendientes de autorización; no requiere nuevo backend para F001–003. Hallazgos relacionados: F001/F002/F003 entre sí; F004/F005 independientes. Commit de resolución: no realizado. Para F006/F008 la evidencia de resolución es la documentación actual y sus verificaciones, no una prueba de producto.

## Capacidades y límites del comparador

El servidor reconstruye2–4IDs de la consulta completa, no solo la página visible. Ofrece precio de vuelo, duración, conexiones y subtotal conocido con estimaciones; clasifica dentro de grupos por contexto, evidencia, moneda, ámbito y condiciones. Rank, primaryKnown, rankingComplete, recommendationIds, missingFields y reasons tienen significados distintos: primaryKnown=true no garantiza rank ni elegibilidad. Empates completos pueden recomendar varios; bloque líder irresoluble o menos de2evaluables no recomienda. Importes caducados/no evaluables permanecen visibles con motivos.

El subtotal usa BigDecimal y solo componentes requeridos presentes/compatibles; ida y regreso no se duplican implícitamente. No hay tiempo terrestre ni duración total de puerta a puerta. La respuesta no expone una traza individual de cada desempate: explicar criterio/motivos disponibles, sin inventar esa traza. La diferencia de duración posible es de vuelo acreditado, nunca estancia/transporte. Dinero y compatibilidad no se reducen a que ambos precios digan EUR.

AIR-028 no necesita backend nuevo. Deltas monetarios/gráficos no son necesarios para su MVP y se excluyen por ahora; requerirían guardas de grupo/elegibilidad/ámbito/moneda y aritmética decimal exacta, sin generar otro ranking. Autoridad y recomendaciones siguen en el servidor.

## Coordinación, preservación y decisión

Delegación real: post027_frontend (Frontend) UX/fuentes/capturas; post027_backend (Backend) contratos/versiones/tests/receta; post027_qa (Security & QA) checks y dictamen independiente; post027_docs (Documentation) procedimiento permanente. Orchestrator ejecutó servicios/navegador, integró y decidió. No Database/DevOps: sin cambio de persistencia/infraestructura ni bloqueo de arranque que lo exigiera.

Skills aplicadas: task-planning, testing-and-review, documentation-sync y agent-browser0.39.1/core leído. Catálogos global/sistema/local inspeccionados; modern-web-guidance instalado pero sin caché operativa según ENOTCACHED previo, sin nueva información: no repetido ni aplicado. Graphify sin grafo: búsquedas focales rg; review-agent evaluada, no elegida porque se limita a defectos introducidos en un diff, frente al alcance técnico/UX más amplio. No herramientas/dependencias instaladas ni auditoría integral security-audit.

No se crea una jerarquía paralela de hallazgos: REVIEW_PROTOCOL completa lo que faltaba a TESTING_STRATEGY/DoD y se referencia desde AGENTS/CONTRIBUTING/guía. Las skills locales siguen intactas; testing-and-review ya remite a CONTRIBUTING, que enlaza el protocolo. No requiere alterar configuración global o skills protegidas.

Preparación de IMP-011 como AIR-028 Propuesta justificada por F001–003. F004/F005 quedan propuestas aparte, sin convertirse en requisitos obligatorios. Descargar dependencias de bootstrap, modificar producción, implementar AIR-028/IMP-012/IMP-013, recuperar Docker o publicar requieren autorización específica; nada de ello se ejecuta en esta revisión.

Verificaciones documentales y de preservación finales en [VALIDATION](../developer-guide/VALIDATION.md). Sin commit/push. Sesión post027-review y procesos Java/Vite propios cerrados; comprobación de receta Java también detenida. El seguimiento activo se elimina solo al finalizar todas las verificaciones, conservando el archivo AIR-024.

Cierre de revisión30/11/2026: validador documental0 (558destinos/25tareas), diff-check0 y guard0 (251archivos al inicio,240protegidos intactos,21PNG con metadatos/8IDs de hallazgo/10IDs de evidencia válidos). Búsqueda acotada de patrones de secretos/rutas privadas en adiciones y archivos nuevos sin incidencias; no es un escáner exhaustivo ni reescribe referencias históricas. Ninguna implementación AIR-028 autorizada.

## Resolución mediante AIR-028 — 2/12/2026

La petición posterior54bdecda autorizó implementar IMP-011. Los hallazgos REV-POST-AIR027-20261130-F001/F002/F003 pasan a Resuelto con criterio explícito, selección reconocible y estimaciones/desglose, verificados por93tests y ejecuciónHTTP/UI/navegador reales. Detalle, evidencia AIR-028-EV-001–009, limitaciones y nuevos hallazgos en [AIR-028-COMPARISON](AIR-028-COMPARISON.md). Se mantiene íntegro este informe como historia de la revisión anterior; esta adenda no transforma su propuesta original en implementación retroactiva.

F004/F005/F007 siguen pendientes: escenarios demo, densidad de resultados y bootstrap. No hay cambios en backend/contratos ni cierre de AIR-023/AIR-024. El siguiente incremento se propone en AIR-029, sin autorización de implementación. La mayor altura del comparador y su recorrido móvil están documentados, no se atribuye una reducción inexistente.

## Resolución de F004 mediante AIR-029 — 2/12/2026

La petición posterior daa8c299 autorizó IMP-012/AIR-029. REV-POST-AIR027-20261130-F004 pasa a Resuelto al cierre: tres consultas principales y tres estados explícitos, carga sin HTTP/contexto anterior identificado, fuente central ligada al corpus, pruebas e integraciones reales y navegador. Evidencias AIR-029-EV-001–008, resultados y límites en [AIR-029-DEMO-DISCOVERY](AIR-029-DEMO-DISCOVERY.md). No se altera el informe histórico ni su propuesta original. F005 y F007 siguen pendientes; AIR-030/IMP-015 propone resolver bootstrap sin iniciarlo. AIR-023/AIR-024 permanecen Bloqueadas.

## Resolución de F007 mediante AIR-030 — 6/12/2026

La autorización a1b03266 permitió resolver dependencias declaradas desde sus repositorios oficiales con caches vacías propias. El4/12 clean verify, JAR y runtime demo sin classpath Surefire fueron satisfactorios, también en comprobaciones posteriores offline. REV-POST-AIR027-20261130-F007 queda resuelto para este procedimiento; su fallo offline histórico no se reescribe. Evidencia, límites y reserva del target original aceptada por el usuario en [AIR-030-BOOTSTRAP](AIR-030-BOOTSTRAP.md). No clon remoto o ejecución nuevaLinux/CI; AIR-023/AIR-024 siguen Bloqueadas.
