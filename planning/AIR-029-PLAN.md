# AIR-029 — descubrimiento de escenarios demo

**Estado: Hecha.** Implementación autorizada el2/12/2026 por adjunto daa8c299; promoción de IMP-012. Dependencias AIR-028/IMP-011 Hechas verificadas; sus93pruebas/280backend son históricas hasta nueva ejecución. Este plan concreta la petición, no autoriza otra fase.

## Alcance y decisión inicial

Resolver REV-POST-AIR027-20261130-F004 con «Explora Airwise»: acceso nativo compacto en el buscador y tres consultas principales distintas: ida sencilla OPO→MAD10feb2027, comparar aeropuertos OPO+SCQ→MAD10–17feb, explorar precios/conexiones OPO→MAD12feb. El segundo permite también Travel Cost Engine; no duplicar tarjetas para la misma consulta. Parcial11–18feb, vacío14feb y fallo13feb solo como estados separados y explícitos. Inventario estático del Backend contrastado con corpus vigente; la ejecución real aún pendiente.

Una definición frontend central de cada preset enlazada a claves del corpus y pruebas de coherencia. Reutilizar Cargar ejemplo demo por la misma función de carga. Gate por demo-v1, descriptor/capacidades, aeropuertos, modalidad/calendario/referencia/reloj y versión no retirada. No endpoint nuevo, generación de código ni datos externos.

Cargar solo prepara campos/editables, no genera HTTP ni borra selección/filtros/estimaciones/contexto confirmado. Buscar válido aplica los resets y cancelaciones existentes. Aviso explícito de borrador distinto frente a búsqueda enviada; etiqueta de escenario no permanece válida después de edición incompatible. Confirmación accesible, controles bloqueados durante petición según semántica actual. Acceso desde vacío real puede abrir/enfocar la sección explícitamente, sin consulta o redirección. No atribuir una lista filtrada vacía a falta de cobertura.

Colocar sección plegable compacta conservando inicio de formulario a375×844; sin modal/carrusel/tutorial automático. Usar tokens/foco/breakpoints existentes, tarjetas fluidas sin alturas fijas. Instrucciones breves para seleccionar/comparar/estimar;40/0solo ejemplo ilustrativo manual, nunca precargado/real ni recomendación hardcodeada.

## Propiedad y pasos

1. Orchestrator registra baseline328archivos/HEAD y captura portada antes de fuente; mantiene checkpoint, planificación, informe, VALIDATION, servicios/navegador y guard.
2. Backend Agent solo inspección de corpus/contratos/POM; notas `.local/air029/backend/INVENTORY.md`, sin Maven o producto editado. Frontend Agent implementa SearchForm, componente/definición de escenarios, App mínimo para contexto/vacío, CSS acotado y tests. Esperar confirmación de baseline antes de editar.
3. Security & QA revisa independientemente exactitud/contexto/regresiones/accesibilidad/evidencias; solo `.local/air029/qa` de su propiedad. Orchestrator ejecuta browser para evitar sesiones/puertos simultáneos. Documentation Agent actualiza manual, DESIGN_SYSTEM y guía de escenarios; no comparte escritores de esos archivos.
4. Checks frontend completos, integraciones existentes y reales de cada preset, navegador cinco anchos y recorrido; corregir regresiones dentro de alcance. Luego documentación, hallazgos/DoD/enlaces/diff/guard/limpieza.

## Aceptación verificable

| ID | Criterio y evidencia necesaria |
|---|---|
| AC01 |3principales distintos y3estados separados respaldados por corpus actual; inventario con rutas/fechas/ofertas/observaciones/monedas/propósito, tests y HTTP real de todos.|
| AC02 |Carga correcta de cada query/modo/fechas/aeropuertos, edición libre/validación y único mecanismo ejemplo; tests.|
| AC03 |Prefill sin HTTP/reset; contexto anterior explícito, invalidación al Buscar válido, filtro/selección/comparación/estimaciones y respuestas tardías preservados; tests/integración/browser.|
| AC04 |Gate descriptor incompatible/retirada conservador sin fallback; parcial/vacío/error/validación distintos; pruebas.|
| AC05 |Recorrido real búsqueda→filtro→selección→comparación→estimaciones40/0ilustrativas:100/110→140/110servidor, desconocido≠0; no selecciones/comparaciones automáticas.|
| AC06 |Transparencia sintética/reloj/calendario/no reservas/equipaje desconocido y observaciones preservadas; no afirmaciones comerciales.|
| AC07 |320/375/768/1024/1440sin overflow observado; antes/después375y1440equivalentes, primer formulario no deteriorado significativamente; fotos reales inspeccionadas.|
| AC08 |Teclado/foco/nombres/encabezados/táctil/contraste/anuncio/errores revisados; declarar límites AT/WCAG, sin certificación parcial.|
| AC09 |Typecheck/lint/suite/build, HTTP/UI locales, validador documental ydiff-check satisfactorios; backend no repetido si bytes idénticos y revisión proporcional lo justifica.|
| AC10 |F004resuelto solo con evidencia; IDs estables, inventario/plan/manual/diseño/validación/backlog/roadmap/mejoras/changelog sincronizados.|
| AC11 |Backend/contratos/fixtures/motores/admisión/persistencia/POM/wrapper/deps/CI/Docker/validadores/global intactos; archivos/evidencias históricas conservados y guardSHA.|
| AC12 |QA real, procesos/sesiones propios cerrados, archivos AIR023/024 recuperables yBloqueadas; AIR022aplazada; siguiente incremento solo propuesta, no commit/push.|

## Verificación y límites

Skills aplicadas task-planning, testing-and-review, documentation-sync yagent-browser/core instalado. modern-web-guidance descubierto/leído pero sin caché operativa según evidencia previa ENOTCACHED; petición actual exige no repetir intentos innecesarios. No nueva instalación ni auditoría integral. Graphify sin grafo: análisis focal rg, sin generación.

Node/Java/cachés existentes y receta [DEMO_RUNTIME](../docs/developer-guide/DEMO_RUNTIME.md), sin bootstrap limpio acreditado. Perfil demo loopback, CORS/proxy exactos y entorno hijo sin variables de proveedores; nada de llamadas comerciales. Guardas de archivos, evidencias nuevas aisladas y revisión [REVIEW_PROTOCOL](../docs/developer-guide/REVIEW_PROTOCOL.md). No usar280histórico como PASSnuevo, ni jsdom como navegador.

Cierre requiere AC01–12 + DoD [BACKLOG](BACKLOG.md#definition-of-done), transición En curso→En revisión→Hecha con comandos/resultados, riesgos/omisiones explícitos y mensaje de commit listo sin ejecutarlo. Conservar `.local/ACTIVE_TASK.md` mientras haya trabajo y borrarlo solo al cierre completo.

## Entrega en revisión — 2/12/2026

Implementación y evidencias en [informe](../docs/audits/AIR-029-DEMO-DISCOVERY.md). AC01–12 satisfechos por fuentes, pruebas, HTTP, navegador, revisión y comprobaciones finales de documentos/preservación.113PASS/1opt-inSKIPPED, integración optativa separada PASS, typecheck/lint/build0,12HTTP+6UIHTTP+10presetsHTTP correctos.275CLI posteriores correctos/18PNG aceptados;2PNG antes y7parciales del intento fallido conservados. QA independiente favorable; F001 corregido y también reverificado en navegador. Backendtests no repetidos por alcance/bytes/HTTP actual. No bootstrap limpio o certificaciónWCAG. Conservar archivo AIR-024; siguiente AIR-030 únicamente Propuesta.

## Cierre de DoD — 2/12/2026

QA favorable y adenda de F001 en navegador. Validador documental0:653destinos/27tareas/6roles/5skills; guard0:328baseline,315protegidos idénticos incluidos117backend,27PNG conSHA/metadata, historial post027 conservado como prefijo34565bytes. Archivo de recuperación AIR024 presente e íntegro; HEAD sin cambios, puertos8080/5173 liberados y todas sesiones/procesos propios detenidos. Diff-check0; búsqueda acotada de secretos/rutas privadas sin nuevas incidencias, sin auditoría integral. Las rutas históricas de VALIDATION no se reescriben y la comprobación de paths se limita a su sección nuevaAIR029.

Transición En curso→En revisión→Hecha tras cumplir criterios, no por editar documentos. El checkpoint activo se retira al terminar la última reverificación; archivos locales de evidencia y recuperación AIR024 se conservan. AIR030/IMP015 queda Propuesta, sin ejecutar; AIR022aplazada yAIR023/024Bloqueadas. Sin commit/push.
