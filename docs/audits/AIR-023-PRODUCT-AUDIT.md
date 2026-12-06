> **Estado vigente —26/11/2026.** Consolidada la [recuperación controlada del25/11](#air-024--recuperación-controlada-de-docker-25112026): el único reinicio autorizado falló; el motor Linux sigue sin disponibilidad acreditada y AIR-024/AIR-023 permanecen Bloqueadas. No se ejecutaron los CLI Linux. La descarga ya está autorizada; otro reinicio requiere permiso expreso. Las notas y estados que siguen pertenecen a sus fechas históricas y se conservan íntegros.

> **Nota vigente — AIR-024, 25/11/2026.** La descarga y validación en Docker ya están autorizadas. El [intento del25/11](#air-024--intento-autorizado-en-docker-linux-25112026) no pudo superar la indisponibilidad del motor local: ambos CLI Linux siguen sin ejecutarse y AIR-024/AIR-023 permanecen Bloqueadas. Se conserva íntegro el informe anterior, incluidas sus notas/estados históricos.

> **Nota vigente — AIR-024, 24/11/2026.** El estado actual se recoge en [el diagnóstico AIR-024](#air-024--diagnóstico-de-los-validadores-oficiales-24112026): AIR-024 y AIR-023 quedan Bloqueadas, con ambos CLI oficiales sin PASS. Todo el informe anterior se conserva íntegro a continuación; sus estados y propuestas corresponden a las fechas históricas que indican.

> **Nota editorial — alcance temporal.** Todo el bloque que sigue, desde el título «AIR-023 — Auditoría de seguridad del producto» hasta el separador anterior a [la continuación integral](#continuación-integral-autorizada), es el informe histórico de la revisión estática del 20–21/11/2026 y se conserva íntegro. Sus referencias a ausencia de ejecución describen aquella pasada. Los resultados nuevos y el estado vigente de AIR-023 se documentan exclusivamente en la continuación entregada el 24/11/2026, que distingue las ejecuciones del 21/11 y las capturas del 22/11 de la recuperación final.

# AIR-023 — Auditoría de seguridad del producto

**Revisión parcial de fuentes, 20–21/11/2026.** No se confirmaron vulnerabilidades ni sobrevivieron hipótesis concretas que deban entregarse como `needs_validation`. Este resultado no acredita ausencia de vulnerabilidades ni comportamiento del producto en ejecución.

La ejecución del protocolo de la skill queda **`incomplete`**, con motivo `mandatory_validator_cli_unavailable_windows`: sus dos validadores CLI rechazan esta plataforma por falta de primitivas no-follow/nonblocking. Las pasadas de fuentes y los artefactos permitidos sí se han terminado. No se ha ejecutado código del proyecto ni aplicado correcciones al producto.

| Resultado final | Cantidad |
|---|---:|
| Vulnerabilidades confirmadas, con severidad | 0 |
| Hipótesis `needs_validation`, sin severidad | 0 |
| Candidatos rechazados o pendientes de verificador | 0 |
| Unidades con cobertura de fuente | 28 |
| Comprobaciones de fuente, todas con `artifact: null` | 39 |
| Unidades planned/in_progress/blocked/deferred/out_of_scope en el ledger final | 0 |

## Procedencia, alcance y adaptación del procedimiento

- **Base revisada:** HEAD `39d1ff0c2e5f0dd0dd653f7bea7a9d38dbafed40`, con árbol de trabajo sucio. Al iniciar había 15 documentos AIR-017 modificados o nuevos sin commit; forman parte del contexto documental revisado y se conservan. El informe no atribuye todo el árbol a una revisión Git distinta ni incorpora como producto los cambios de seguimiento de AIR-023.
- **Skill principal:** `C:/Users/Emilio/.agents/skills/security-audit/SKILL.md`, leída íntegramente; SHA-256 `2A68AB5531DFCCEDAC2B054E0814F2B6517DAAE9887B3EE40AFCC5D8A7063C3A`. No declara versión. Modo *full audit*, perfil **standard**, presupuesto de invocaciones no fijado (`null`); presupuesto de API de proveedores **0 €**.
- **Procedimientos leídos y aplicados:** RECONNAISSANCE, HUNTING, ATTACK-CLASSES y VALIDATION-AND-REPORTING, con los companions WEB-PROTOCOL-AND-AUTH, CLIENT-SIDE, SUPPLY-CHAIN-AND-RELEASE, CLOUD-AND-DEPLOYMENT y RESOURCE-EXHAUSTION-AND-AVAILABILITY. Se eligieron por las fronteras HTTP, navegador, recursos, construcción y configuración observadas.
- **Skills descubiertas:** catálogo de sesión y directorios globales, de sistema y locales contrastados. Las cinco locales son task-planning, testing-and-review, documentation-sync, api-integration y database-migrations. Security-audit dirigió esta auditoría; testing-and-review complementó la separación entre inspección y ejecución; la coordinación utilizó task-planning/documentation-sync. No se duplicaron workflows ni se instalaron skills. Agent-browser y las skills de integración/migración no se utilizaron. La presencia en disco de create-statusline/review-agent no se trató como disponibilidad ejecutable.
- **Dentro del alcance:** frontend React/TypeScript, `index.html`, configuración, scripts y lockfile; backend Java/Spring, recursos/perfiles, tests como fuente, POM y Wrapper; CI, `.gitignore`, SECURITY y políticas pertinentes. Hay 151 archivos identificados en los checks y tres árboles de búsqueda léxica. Cada unidad interna conserva sus rutas, propietario, bloques seleccionados/excluidos y evidencia.
- **Fuera de esta revisión:** historial Git completo, binarios y cachés instaladas, dependencias de terceros por dentro, salidas `target`/`dist`/`node_modules`, estado efectivo de procesos/navegadores/hosting/CI remoto, producción, cuentas y servicios externos. No se leyeron valores de `.env` o del entorno ni se imprimieron credenciales.

No se halló un `coverage-ledger.json`/`findings.json` previo compatible dentro del workspace. Los documentos de QA históricos aportaron contexto; no suprimieron cobertura ni sustituyeron pruebas nuevas.

El coordinador eligió `.local/air023/security-audit/run-1/`, comprobado como ignorado por Git, para respetar el límite de workspace. Es una desviación explícita del destino externo predeterminado de la skill: el usuario escogió el informe permanente y autorizó omitir acciones incompatibles, no seleccionó literalmente ese directorio interno. Este Markdown versionable es el destino solicitado; los demás artefactos quedan ignorados. Su ausencia en un clon no impide entender los resultados de este informe.

## Producto, principales y controles observados

El principal de menor confianza es el visitante anónimo de una **demo sintética local**. Puede consultar catálogo, buscar y comparar ofertas e introducir estimaciones transitorias. No hay cuentas, reservas, pagos, datos privados de negocio ni aislamiento entre tenants implementados. La dependencia Spring Security no demuestra autenticación o autorización de cuentas: aquí existe una política restrictiva de rutas públicas, sin login de negocio. Véanse [la cadena demo](../../backend/src/main/java/com/airwise/backend/http/DemoHttpConfiguration.java#L53) y [la composición demo](../../backend/src/main/java/com/airwise/backend/config/demo/DemoRuntimeConfiguration.java#L15).

| Entrada o recurso | Control visible en fuente | Límite de lo acreditado |
|---|---|---|
| `GET /api/v1/demo/airports` | [Controller](../../backend/src/main/java/com/airwise/backend/airport/api/AirportController.java#L25): parámetros únicos/cerrados, consulta de 64 puntos de código, paginación acotada y versión fijada en continuaciones | Catálogo público sintético; no se probaron solicitudes |
| `POST /api/v1/demo/flight-searches` | [Reader](../../backend/src/main/java/com/airwise/backend/flightsearch/api/SearchRequestReader.java#L18): esquema/tipos cerrados, 1–3 orígenes, adulto/cabina/fechas/monedas permitidos; [servicio](../../backend/src/main/java/com/airwise/backend/flightsearch/application/DemoSearchService.java#L44): fan-out secuencial acotado y estados explícitos | No hay transporte de proveedor real ni reserva |
| `POST /api/v1/demo/comparisons` | [Reader](../../backend/src/main/java/com/airwise/backend/flightcomparison/api/ComparisonRequestReader.java#L18): 2–4 IDs y hasta ocho estimaciones; [servicio](../../backend/src/main/java/com/airwise/backend/flightcomparison/application/DemoComparisonService.java#L25): reconstrucción completa desde dataset/consulta, rechazo de IDs ajenos y moneda incompatible | La selección del navegador no acredita pertenencia ni precio; no es autorización de usuario |
| Otras rutas, métodos y dispatchers; `/error` | [RoutePolicy](../../backend/src/main/java/com/airwise/backend/http/RoutePolicy.java#L13), [gate](../../backend/src/main/java/com/airwise/backend/http/PublicRouteGate.java#L20) y denyAll. Solo REQUEST puede entrar al negocio; ERROR exige atributos internos y URI original y devuelve error sanitizado | No se verificó el router/contenedor en ejecución ni un proxy externo |
| CSRF y CORS | [CSRF](../../backend/src/main/java/com/airwise/backend/http/DemoHttpConfiguration.java#L60) exceptúa únicamente los dos POST públicos sin autoridad ambiental. [CORS](../../backend/src/main/java/com/airwise/backend/http/DemoCors.java#L65) exige origen exacto, método/ruta conocidos y headers limitados; no concede credentials | No hay mutación de cuenta autenticada. No se deducen controles de un futuro login |
| Cuerpo, parser y recursos compartidos | [Representación](../../backend/src/main/java/com/airwise/backend/http/RepresentationFilter.java#L35): query de 4096 bytes, cuerpo real de 64 KiB, JSON UTF-8 sin compresión. [Jackson](../../backend/src/main/java/com/airwise/backend/http/DemoHttpConfiguration.java#L74): profundidad 12, 10.000 tokens y longitudes acotadas. [Limiter](../../backend/src/main/java/com/airwise/backend/http/AdmissionLimiter.java#L21): 8 activos globales/2 por peer y mapa máximo de 10.000 | Son límites de fuente por proceso. No se midieron heap, disponibilidad ni topología distribuida |
| Lectura lenta, rechazo y cleanup | [Deadline](../../backend/src/main/java/com/airwise/backend/http/BodyReadDeadline.java#L12) absoluto de cinco segundos; [transporte NIO](../../backend/src/main/java/com/airwise/backend/http/DemoDeadlineProtocol.java#L37) y [valve](../../backend/src/main/java/com/airwise/backend/http/BodyReadValve.java#L14) limitan lectura/drenaje; permiso liberado en finally | Transporte previsto HTTP/1.1 NIO; TLS/upgrade se rechazan. No hubo prueba de socket ni saturación |
| Errores y cabeceras | [ErrorWriter](../../backend/src/main/java/com/airwise/backend/http/ErrorWriter.java#L31) usa códigos/mensajes/punteros restringidos; [cabeceras](../../backend/src/main/java/com/airwise/backend/http/ResponseHeaders.java#L9) y contexto servidor cubren fallos tempranos | Las cabeceras de la API no acreditan las del HTML servido por un hosting frontend |
| Listeners y gestión | [Perfil demo](../../backend/src/main/resources/application-demo.properties#L2): loopback, Actuator web/JMX excluido y LiveReload desactivado; [Vite](../../frontend/vite.config.ts#L7): desarrollo/preview en loopback y proxy fijo | No se observaron sockets efectivos, flags externos, firewall, ingress ni exposición pública |

Los datos de API/formularios llegan a [JSX](../../frontend/src/components/FlightCard.tsx#L25), sin un escape hatch HTML, evaluación de cadenas o recorrido de navegación ejecutable identificado. Los enlaces observados son fragmentos fijos o claves internas de errores. El [cliente](../../frontend/src/api/client.ts#L85) usa rutas relativas fijas, `credentials: omit`, `cache: no-store`, `redirect: error` y validación de forma. [App](../../frontend/src/App.tsx#L67) cancela solicitudes anteriores y coteja fingerprint/dataset antes de aceptar comparaciones. No se identificaron service workers, postMessage, WebSockets o persistencia de cuentas en estos recorridos; no hubo prueba de renderer o políticas de navegador.

El [núcleo de admisión](../../backend/src/main/java/com/airwise/backend/flightprovider/admission/AdmissionService.java#L33) es una API Java sintética sin wiring Spring, HTTP o transporte de proveedor. Sus transiciones, handles, aritmética exacta y monitor de una instancia no autentican cuentas ni confirman cuota real. [El ledger](../../backend/src/main/java/com/airwise/backend/flightprovider/admission/InMemoryAdmissionLedger.java#L19) documenta sus límites de memoria y alcance. [AIR-017](../architecture/PERSISTENCE_STRATEGY.md#L3) es diseño durable; AIR-022 continúa Propuesta sin implementación. No se presenta esa ausencia como bypass actual.

## Cobertura y seis fases

| Grupo de unidades | Número | Clases y recorridos revisados |
|---|---:|---|
| HTTP | 9 | Rutas/dispatchers, CSRF, CORS, headers, representación/JSON, errores, deadline/starvation, cuota por peer y buffering/cardinalidad |
| Dominio, casos de uso y proveedores | 7 | Catálogo, Search, Comparison, contratos/proyecciones, estados y cuotas de admisión sintética, corpus/aislamiento demo |
| Frontend | 4 | Render/XSS/clobbering/prototipos, navegación/opener, contexto/estado, fetch/continuaciones/proxy |
| Construcción, secretos y configuración | 8 | Dependencias/procedencia, Wrapper/caché, autoridad CI, handoffs persistidos CI, búsqueda léxica de secretos, perfil, scripts y listeners/gestión |

1. **Reconocimiento:** cuatro agentes independientes para producto/stack, autoridad, entradas/sinks y límites de ejecución; metadata previa a la delegación, arquitectura y ledger determinista.
2. **Hunting y crítica:** seis hunters en dos ondas. La primera revisó 26 unidades; su crítico encontró dos tuplas de clase material que estaban agrupadas: buffering/cardinalidad y exposición de listeners/gestión. Se añadieron unidades y dos hunters frescos. El crítico posterior de la segunda onda y un **final-clean distinto** devolvieron `stop: true`, sin missing_units ni reassign_ids. Esto cierra la pasada de fuentes enumerada; no acredita cobertura dinámica ni exhaustividad del producto.
3. **Validación de candidatos:** conjunto vacío. No hubo candidatos que requirieran verificador fresco, ni candidatos pendientes ocultos o convertidos en riesgos genéricos.
4. **Salida estructurada:** `findings.json = []`, tras releer el schema. Las funciones puras exportadas de los validadores verificaron formato/semántica y consistencia del JSON propio: 28 unidades, cero registros, cero errores. **No equivale a PASS de los CLI.**
5. **Verificación independiente de registros:** conjunto vacío: no hay confirmados, needs_validation o rechazados que verificar. Los críticos de cobertura no se presentan como verificadores de hallazgos.
6. **Informe:** este documento y los artefactos internos se derivan de esos resultados. El protocolo completo sigue incompleto por el bloqueo de los CLI, aunque la entrega parcial permitida esté terminada.

Se utilizaron **13 agentes hijos distintos**: cuatro de reconocimiento, seis hunters y tres críticos. Dos hunters tuvieron sendas reanudaciones por límite de uso, manteniendo su asignación y sin repetir reconocimiento; son dos followups adicionales, no agentes nuevos. No hubo límite presupuestario fijado ni un tope silencioso de ondas. No había confirmaciones heredadas o revalidaciones previas que excluir.

Los dominios nativo/binario/kernel, IA/LLM, IPC móvil, brokers/RPC y stores persistentes multi-tenant se excluyeron por ausencia de sus fronteras implementadas. Los supuestos externos de hosting, identidad, CI alojada y proveedores quedan fuera de lo observado, nunca marcados como controles presentes o ausentes por inferencia.

## Hallazgos y riesgos pendientes

**Confirmados:** ninguno. Por tanto, no hay severidades, impacto demostrado, reproducción ejecutada o corrección de vulnerabilidad que describir.

**NEEDS VALIDATION:** ningún registro. No sobrevivió una hipótesis concreta con principal, entrada, frontera y resultado de seguridad posible que justificara un handoff. La falta de sandbox o el error de un validador son límites metodológicos, no vulnerabilidades del producto.

Estas condiciones futuras requieren validación propia antes de ampliar el escenario, sin ser hallazgos actuales ni tareas de implementación autorizadas:

| Cambio de escenario | Hecho que esta revisión no establece | Próxima evidencia segura |
|---|---|---|
| Publicación fuera de loopback | Bind efectivo, proxy/headers frontend, TLS, límites y recuperación reales | El propietario observa configuración/topología; pruebas de unos pocos casos con datos sintéticos en entorno aislado, sin tráfico de auditoría a producción |
| Cuentas o datos privados | Autenticación, autorización por recurso, sesiones/CSRF y aislamiento de negocio | Diseñar y validar esas políticas en una tarea autorizada; no reutilizar la política anónima como garantía |
| Proveedor real o ledger durable | Permisos, cuota/coste, reconciliación, recuperación y coordinación multiproceso | Mantener [las puertas de proveedor](../api/PROVIDER_POLICY.md) y el diseño AIR-017; cualquier API, infraestructura o implementación necesita autorización específica |
| Cadena remota de construcción | Configuración alojada, confianza efectiva de cachés/runners y protección de ramas | Revisión del propietario de esas políticas y procedencia; no inferirlas del YAML |

## Endurecimiento y recomendaciones priorizadas

Las siguientes prioridades ordenan mantenimiento/validación; **no son severidades de vulnerabilidad** y no autorizan cambios.

1. **P1 — Completar la validación omitida antes de una garantía de ejecución o publicación.** Preparar un sandbox OS con red externa bloqueada, entorno vacío allowlisted, target/toolchain de solo lectura, scratch exclusivo y límites de CPU/memoria/procesos/disco/archivo/tiempo. Allí podrán ejecutarse casos pequeños de rutas/dispatchers/JSON, frontera 65536/65537, cancelación y cleanup, aislamiento de proveedor y contexto del cliente. Las suites existentes se revisaron como fuente, no como resultados nuevos.
2. **P2 — Mejorar la integridad del Wrapper en una tarea autorizada.** [maven-wrapper.properties](../../backend/.mvn/wrapper/maven-wrapper.properties#L1) fija versión y URL HTTPS, pero no `distributionSha256Sum`. Los scripts comprueban el digest solo si se configura y reutilizan cachés existentes. La mejora mínima es fijar un digest obtenido de una raíz de confianza independiente y definir validación/renovación de cachés. No se demostró un actor de menor confianza que controle esa entrada y cruce a autoridad superior, por lo que no se eleva a hallazgo.
3. **P3 — Preservar el contrato de red del cliente en regresiones.** Las [pruebas de cliente](../../frontend/src/test/client.test.ts#L15) pueden comprobar explícitamente las tres opciones ya implementadas `omit`/`no-store`/`redirect: error`. Es protección adicional frente a cambios futuros, sin defecto demostrado y sin prueba ejecutada en esta auditoría.

Como patrones positivos de fuente destacan la denegación por defecto, los lectores cerrados compartidos, las comprobaciones de pertenencia desde reconstrucción servidor, la conservación de desconocidos/procedencia, los errores sanitizados y la composición explícita del proveedor demo. Su presencia no sustituye comprobar su comportamiento efectivo.

## Dependencias: evidencia y límites

Se revisaron POM/Wrapper, scripts, fuentes de resolución y el lockfile completo. Este declara 170 entradas, 169 no raíz resueltas por HTTPS desde registry.npmjs.org con integridad SHA512; el único `hasInstallScript` señalado es fsevents opcional de Darwin. El [workflow](../../.github/workflows/ci.yml#L3) usa permisos de lectura, acciones por SHA, checkout sin credenciales persistidas y comandos literales, sin publicación o handoff privilegiado definido.

La consulta pública oficial limitada del coordinador contrastó [GHSA-fx2h-pf6j-xcff / CVE-2026-53571](https://github.com/vitejs/vite/security/advisories/GHSA-fx2h-pf6j-xcff): el rango afectado de la rama 8 llega hasta 8.0.15, mientras el [lock revisado](../../frontend/package-lock.json#L2459) fija Vite 8.3.8. No se generó candidato por ese aviso ni se ejecutó su PoC. Este contraste no es un escaneo exhaustivo de advisories, no cubre todas las transitivas y no certifica versiones libres de vulnerabilidades. Las cifras históricas de instalación o tests del inventario no se reutilizaron como resultados de AIR-023.

## Verificaciones ejecutadas y omitidas

| Comprobación | Resultado real |
|---|---|
| Lectura de fuentes/configuración/lockfile/tests; identificación de entradas/controles; delegaciones y críticos | Ejecutada como inspección estática; 28 unidades/39 checks, sin artefactos generados por target |
| `git rev-parse HEAD`, `git status --porcelain`, `git check-ignore` del run y SHA-256 de SKILL.md | Ejecutados; ref, suciedad inicial, exclusión y huella registrados |
| `node <skill-dir>/validate-findings.cjs <run-dir>/findings.json` | **Exit 1:** `Failed to read findings JSON: OS no-follow and nonblocking input protection is unavailable` |
| `node <skill-dir>/validate-coverage-ledger.cjs <run-dir>/coverage-ledger.json` | **Exit 1:** `Failed to read coverage ledger: OS no-follow and nonblocking input protection is unavailable` |
| Funciones puras exportadas de ambos validadores, sobre JSON parent-authored | Comprobación adicional ejecutada: **PASS semántico**, 28 unidades/0 registros/0 errores; no sustituye los CLI ni sus protecciones de lectura |
| Maven, npm, builds, tests, scripts del repositorio, `scripts/validate_repository.py`, browser/fuzz/escáneres | **No ejecutados.** No se acreditan aislamiento OS completo ni límites de recursos/read-only/scratch-only requeridos por la skill |
| Proveedores, endpoints de cuenta/cuota, reintentos, producción o despliegues | **No llamados ni probados.** Sin credenciales reales, coste o cambios externos |

Los validadores confiables se inspeccionaron antes de ejecutarlos. Se lanzaron con Node ya instalado, entorno vacío y allowlist de valores seguros para SystemRoot y directorios propios HOME/USERPROFILE/TEMP/TMP; no se heredó o volcó el ambiente. No se quitaron sus guards para conseguir un PASS. La comprobación semántica adicional importa únicamente las funciones de la skill y procesa nuestros propios JSON; no importa código del producto.

La promoción Windows race-safe de ficheros target no está acreditada y **no se utilizó**: no hubo proceso target, salida suya ni copia/promoción de scratch. Tampoco hubo instalaciones, cambios globales, commits, push o publicaciones.

La evidencia local ignorada se conserva en `.local/air023/security-audit/run-1/`: metadata/arquitectura, ledger, mensajes estructurados de hunters y críticos, `findings.json`, resultados/historial de validadores, `REPORT.md`, `REPORT.json`, `FINDINGS-DETAIL.md` y `NEEDS-VALIDATION.md`. Metadata y reportes mantienen `incomplete` y el motivo exacto del bloqueo; no quedan candidatos sin validar ocultos en el ledger.


---

## Continuación integral autorizada

Autorizada el 21/11/2026 mediante el adjunto b64a9442; entrega consolidada el **24/11/2026**, tras recuperar el trabajo interrumpido. Las suites e integraciones backend/QA se ejecutaron el 21/11 y las cuatro capturas responsive son del 22/11. El coordinador completó el 24/11 tres escenarios adicionales reales de interfaz (vacío, parcial y fallo), sus estados de carga y una quinta captura de detalle. No se re-fechan ni repiten las suites anteriores. La petición permite ejecutar la demo local y sus pruebas existentes y revisar el producto renderizado, conservando la pasada estática anterior. Esta fase usa únicamente datos sintéticos y servicios loopback. La autorización nueva permite estas comprobaciones de producto, sin atribuirles el sandbox estricto de `security-audit` ni convertir sus CLI pendientes en PASS. No se modifica producto, tests, dependencias, configuración o infraestructura; no se instalan herramientas ni se llama a proveedores, cuentas o producción. Presupuesto externo: 0 €.

### Agentes y skills realmente utilizados (entregables 1–2)

El Orchestrator coordinó cuatro agentes hijos reales en la continuación inicial: Backend (`air023_runtime_backend`: servicios y HTTP), Frontend (`air023_runtime_frontend`: navegador), Security & QA (`air023_runtime_qa`: suites y build) y Documentation (`air023_runtime_docs`: consolidación). El 24/11 recuperó las asignaciones interrumpidas mediante `air023_finish_frontend` y `air023_finish_docs`; se conservan los resultados anteriores y se completan solo pendientes. El reintento de navegador del agente recuperado quedó pendiente de escalación y fue interrumpido por el coordinador; no se atribuye una denegación al usuario ni una ejecución nueva a ese agente. El coordinador obtuvo después acceso directo y ejecutó los tres casos del 24/11. Son distintos de los trece agentes de la pasada estática, que no se repite. No se invoca DevOps.

Se contrastan catálogo de sesión y skills en disco: cinco locales, globales `agent-browser`, `aws-emulator`, `find-skills`, `modern-web-guidance`, `security-audit`, sistema y paquetes de plugins del catálogo. La recuperación del 24/11 añade `graphify` a las descubiertas; no hay grafo previo y no se activa un pipeline nuevo para consolidar esta evidencia. `create-statusline`/`review-agent` solo encontrados en disco no prueban disponibilidad ejecutable. Se aplican `task-planning`, `testing-and-review`, `documentation-sync` y `agent-browser`, cada una para alcance, verificación, trazabilidad y navegador. `security-audit` se consulta únicamente para el diagnóstico acotado de sus CLI; su auditoría completa no se relanza. Frontend consulta la lista en caché de `modern-web-guidance`; su CLI encuentra `spawn EPERM` del logger, limitación de herramienta que no acredita ejecución completa de las guías. No se instalan skills ni herramientas.

### Arranque, integración y pruebas (entregables 3–4)

| Verificación ejecutada | Resultado y alcance |
|---|---|
| Backend demo | Java 21 existente, perfil `demo`, DevTools desactivado antes de main, `127.0.0.1:8080`; catálogo HTTP 200. Arranque desde classpath Surefire sin `test-classes`, receta de verificación local, no artefacto de producción |
| Frontend | Vite existente en `127.0.0.1:5173`, puerto estricto y proxy configurado; home HTTP 200 |
| Wrapper offline `test` | Exit 0 / BUILD SUCCESS; 280 pruebas / 28 clases, 0 fallos/errores/omitidos. Clases actualizadas; no se repite `clean`, compilación limpia ni empaquetado |
| `npm run test` | Exit 0; 53 pasadas / 1 omitida opt-in. React/Testing Library/jsdom con fetch simulado |
| `npm run test:integration` | Exit 0; 12 peticiones HTTP reales por Vite, tres endpoints, cuatro criterios y estados; cliente SSR+HTTP, sin navegador |
| `npm run test:integration:ui` | Exit 0; 1 test / 6 HTTP reales; React/jsdom+HTTP, sin navegador |
| Matriz HTTP directa | 17 respuestas conformes al contrato y 16 invariantes comprobadas sobre capturas; revisión exit 0 |

Recetas utilizadas: `python .local/air023/continuation-1/backend/runtime.py test`, `start` e `integration`; `py -3.14 .local/air023/continuation-1/qa/run_frontend.py <test|typecheck|lint|build|inventory>`. Son helpers locales ignorados, con argv/logs/JSON conservados, no comandos nuevos del producto. El backend usa `mvnw.cmd -o -B -ntp -Dmaven.repo.local=<workspace>/.local/air011/repository -Dlogging.level.org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration=ERROR test`; Vite usa `node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5173 --strictPort` desde frontend. El Java arranca la main existente mediante `@demo-java.args`, con perfil demo, bind/puerto anteriores y origen CORS exacto `http://127.0.0.1:5173`.

Los procesos hijos parten de entorno vacío con allowlist de sistema/toolchain/scratch; npm offline y Maven offline. No equivale a aislamiento de red del SO. Los fallos iniciales COMSPEC y de impresión cp1252 de los helpers se conservan separados de los exit 0 de las herramientas. La captura HTTP esperaba 400 en tres negativos semánticos; el contrato existente exige 422 y las respuestas 422 son correctas. La revisión corrigió solo el oráculo, sin reescribir capturas ni repetir HTTP. Ninguna de estas incidencias acredita defecto de producto.

### Producto renderizado, responsive y accesibilidad (entregables 5–7)

El navegador real Chrome 155, dirigido por `agent-browser` 0.39.1 en una sesión propia limitada a `127.0.0.1`, renderizó la demo conectada. Las capturas nuevas del **22/11/2026** son de viewport, con datos sintéticos: [inicio a 375 px](assets/air-023/home-375.png), [resultados a 768 px](assets/air-023/results-768.png), [comparación a 1440 px](assets/air-023/comparison-1440.png) y [comparación a 375 px](assets/air-023/comparison-375.png). El coordinador inspeccionó estas cuatro imágenes y las conservó con bytes/huellas idénticos a los originales.

La revisión de esas capturas observa jerarquía, paleta, tipografía y componentes consistentes; formulario en dos columnas a 768 px y comparador que refluye a 375 px sin solapes observados. Los indicadores demo y las advertencias de datos sintéticos permanecen visibles. Las mediciones conservadas del estado de comparación dan `scrollWidth` igual a viewport: 375/375, 768/768 y 1440/1440 px; no se observa desbordamiento horizontal en esos estados. No se extrapola a todos los estados, zooms o dispositivos. Son resultados nuevos de esta continuación, separados de AIR-018.

La comprobación automatizada con axe 4.12.1 registra cero violaciones en inicio, comparación y estado de validación; conserva un control de contraste incompleto con 1, 5 y 5 nodos respectivamente, correspondientes a símbolos decorativos ocultos con `aria-hidden`. Un resultado incompleto no es PASS de ese criterio. Las comprobaciones asistidas de teclado conservan el salto al H1 `contenido`, foco de 3 px en ese destino y en el origen BCN; el envío por teclado con vuelta anterior a la ida enfoca el resumen «Revisa la búsqueda», con enlace al campo. El snapshot conserva el mensaje junto al campo y los JSON registran su estado inválido. Se observan etiquetas y agrupaciones nativas y mensajes `role=status` para resultados y comparación; no se probó su anuncio con lector de pantalla. No se acredita navegación exhaustiva por teclado del comparador, todos los contrastes, zoom/reflow de WCAG o conformidad completa WCAG 2.2 AA.

El acceso directo del coordinador resolvió el bloqueo operativo del navegador el **24/11**. Mediante controles nativos se ejecutaron tres búsquedas reales de solo ida OPO → MAD: 14/02/2027 (vacío, HTTP 200), 19/02/2027 (parcial, HTTP 200) y 13/02/2027 (fallo demo, HTTP 503). Se conservaron snapshots, DOM vivo, trazas de red y una [captura del error](assets/air-023/failure-detail-2026-11-24.png) inspeccionada y copiada sin cambios. Un MutationObserver de auditoría solo leyó el DOM: registró aria-busy false → true → false, controles deshabilitados y el indicador «Buscando…», sin alterar estado de React, interceptar respuestas ni usar mocks. Son pruebas de interfaz conectada; no acreditan lector de pantalla ni toda la matriz WCAG.

### Flujo funcional por nivel de evidencia (entregable 8)

Los tres endpoints locales existentes respondieron: `GET /api/v1/demo/airports`, `POST /api/v1/demo/flight-searches` y `POST /api/v1/demo/comparisons`. La matriz HTTP acredita catálogo/filtro, ida e ida/vuelta con orígenes alternativos, paginación con 8 IDs distintos/fingerprint estable, parcial por unidades/origen, vacío completo, fallo 503 con causa preservada, fechas inválidas 422, dataset retirado 409, comparación insuficiente 422 y origen CORS ajeno 403. No se confunde fallo con vacío.

La matriz HTTP de comparación y estimaciones conserva recomendaciones por grupo y subtotal 130 EUR antes 160 EUR; EUR/USD permanecen separados sin conversión. `money:null` difiere de `0.00`, equipaje UNKNOWN y seller nulo. Las ofertas son DEMO/RECENT_SEARCH respecto al reloj sintético; la observación DEMO/OBSERVED_CACHE y OUTBOUND_ONLY queda separada de un viaje completo. Nada confirma disponibilidad, precio anunciado por vendedor o reserva real. Las 53 pruebas con mocks añaden cobertura de cancelación, contexto tardío, selección entre páginas y máximo de cuatro, validación y campos de estimación; no se presentan como E2E.

Los snapshots reales conservados acreditan ida/vuelta OPO+SCQ → MAD, 10–17/02/2027: dos ofertas completas, una observación separada, selección de ambas y comparación explicada por grupo. En ese navegador las estimaciones manuales de 20 EUR por oferta producen subtotales de 120 y 130 EUR; es otro caso, distinto del 130/160 de HTTP. Sin componentes terrestres seleccionados se muestra la petición de elegir al menos uno.

En un recorrido separado de ida OPO → MAD del 12/02/2027 se renderizan ocho alternativas, precio desconocido y cero EUR diferenciados. Ordenar por precio y paginar muestra 0/90 EUR en la página 1 y 100/100 EUR en la 2; la selección de la oferta de cero EUR se conserva al cambiar de página y al filtrar USD con máximo 100, que devuelve 95 USD y explica la exclusión por desconocidos. Esta evidencia acredita esos filtros/orden/páginas y persistencia de selección, sin afirmar que todas las variantes se recorrieran hasta comparación. La vuelta 09/02 anterior a ida 10/02 muestra validación por teclado. Los casos adicionales del 24/11 completan esos estados en navegador: el vacío muestra cero alternativas y el anuncio «0 alternativas. Búsqueda completada.»; el parcial conserva una oferta, la etiqueta DEMO · Parcial y una advertencia de cobertura incompleta; el fallo presenta role=alert, referencia sanitizada y Reintentar, con anuncio de búsqueda fallida. No se transforma el 503 en vacío ni se conservan ofertas anteriores como resultado de la nueva búsqueda. Los JSON de cada caso conservan fecha, última respuesta HTTP, textos y transición de carga. No se probaron todas las combinaciones posibles de filtros o todos los criterios de WCAG.

### Rendimiento y dependencias (entregable 9)

`npm run typecheck`, `npm run lint`, `npm run build` y `npm ls --depth=0 --json` terminaron 0: tipos sin errores, lint 0 avisos / 0 errores y 14 dependencias directas presentes sin faltantes/inválidas comunicados. El build procesó 25 módulos; 794 ms internos Vite y 2,609 s de proceso en esta máquina. No es tiempo de carga ni benchmark. Node observado 24.21.0; versiones de paquetes instaladas se contrastan con el [inventario](../developer-guide/TECHNOLOGY_INVENTORY.md), sin cambios de rangos, lockfile o versiones publicadas de Airwise. No se ejecuta nuevo npm audit ni escaneo exhaustivo de advisories.

| Recurso generado | Bytes locales | Gzip nivel 9 | Brotli calidad 11 |
|---|---:|---:|---:|
| JS `index-ZIYtLkXz.js` |276218|83166|71782|
| CSS `index-DUSzJQ4I.css` |13487|3548|3103|
| HTML |671|399|294|
| Total |290376|87113|75179|

Compresión teórica con `node:zlib` sobre dist, sin importar producto ni red; no es transferencia HTTP. El HTML generado referencia un JS y un CSS locales, sin chunks/fuentes/imágenes externos observados en dist. No se propone dividir el bundle por tamaño aislado sin presupuesto o evidencia causal.

La Performance API del navegador registra **una navegación de desarrollo Vite**: DOMContentLoaded 909,4 ms, load 913,7 ms y FCP 1804 ms; búsqueda HTTP 225,5 ms y comparación 66 ms en esa muestra local. Las métricas recogidas después de cambiar viewport conservan la misma navegación y no son tres cargas independientes ni una prueba de rendimiento móvil. Los recursos incluyen HMR/React de desarrollo; no se equiparan al bundle de producción ni acreditan LCP/INP/CLS, percentiles o SLA.

La captura de recursos de esa navegación contiene dos entradas de catálogo, una sin bytes transferidos, y una búsqueda y comparación; por sí sola no demuestra dos respuestas redundantes del servidor ni una regresión de producción. Las URL observadas son loopback. Las ocho alternativas y páginas se renderizan en los snapshots, pero no se midieron listas grandes, memoria, scroll bajo carga o coste por componente. Sin presupuesto de rendimiento ni evidencia causal, no se propone una optimización nueva ni una garantía de rendimiento. En la nueva sesión del 24/11, la captura de red enumera dos entradas de catálogo (una sin estado/ResourceTiming 0 y otra 200) y tres POST de búsqueda, uno por acción, con 200/200/503. Se registran como comportamiento de desarrollo observado, sin afirmar un defecto de duplicación en producción. El comando errors no devuelve excepciones JavaScript; console solo recoge conexión HMR e información de React DevTools. No se prueban carga masiva, estrés o listas grandes.

### Validadores de seguridad y bloqueo restante (entregable 10)

El diagnóstico de la continuación del 21/11 se conserva íntegro. El **24/11/2026** el coordinador volvió a ejecutar únicamente los dos CLI confiables ya existentes, con entorno allowlisted y los JSON preservados de `security-audit/run-1`; Node 24.21.0 informó `platform:win32`, `O_NOFOLLOW:null`, `O_NONBLOCK:null`. Los resultados nuevos se guardan separados en `validators-resume-2026-11-24/results.json`, sin repetir la auditoría estática ni las suites del producto.

| Comando real (rutas abreviadas) | Resultado |
|---|---|
| `node <skill-dir>/validate-findings.cjs <run-1>/findings.json` | Exit 1: `Failed to read findings JSON: OS no-follow and nonblocking input protection is unavailable` |
| `node <skill-dir>/validate-coverage-ledger.cjs <run-1>/coverage-ledger.json` | Exit 1: `Failed to read coverage ledger: OS no-follow and nonblocking input protection is unavailable` |

Los controles CLI de lectura protegida y validación integral no llegan a completarse. El PASS semántico histórico de funciones puras sigue siendo complementario. No se modifica código ni guards de los validadores ni se acredita alternativa race-safe en Windows.

`wsl.exe --list --quiet` falló en sandbox con `Wsl/EnumerateDistros/Service/E_ACCESSDENIED`; el reintento de lectura aprobado terminó 0 y listó solo `docker-desktop`, resultado comprobado de nuevo el 24/11. El sondeo de lectura del **21/11**, no repetido el 24/11, `wsl.exe --distribution docker-desktop --exec /bin/sh -c 'command -v node; command -v nodejs; uname -s'` devolvió únicamente Linux, sin ruta node/nodejs. Es la distribución interna de Docker Desktop, sin runner Linux Node utilizable demostrado. No se instala Node/WSL ni se crea contenedor. El protocolo estricto conserva **incomplete / mandatory_validator_cli_unavailable_windows**.

### Hallazgos nuevos y priorización (entregables 11–12)

No se confirma ninguna vulnerabilidad nueva. La ejecución del 24/11 sí fundamenta el siguiente defecto menor de texto, separado de los resultados de seguridad y de los fallos de instrumentación.

#### AIR023-V01 — pluralización del contador y anuncio

| Campo | Evidencia y decisión |
|---|---|
| Gravedad / tipo | Baja; defecto de redacción. No es una vulnerabilidad ni un incumplimiento WCAG demostrado |
| Pantalla y archivos | Resultados y anuncio de búsqueda; [App.tsx](../../frontend/src/App.tsx#L82) y [SearchResults.tsx](../../frontend/src/components/SearchResults.tsx#L9) |
| Evidencia | DOM real del 24/11: «1 alternativas de 1 en el conjunto base» y role=status «1 alternativas. Resultado parcial.»; conservados en root-browser/partial-state.json |
| Reproducción | Demo-v1, solo ida OPO → MAD, 19/02/2027, filtros predeterminados; buscar y obtener una alternativa |
| Impacto | Concordancia incorrecta visible y anunciada. La cantidad, precio, selección y clasificación siguen siendo los correctos |
| Recomendación | Usar singular para una alternativa y plural para cero/varias en ambos mensajes; sin dependencias nuevas |
| Prioridad / esfuerzo | P3; pequeño: dos mensajes y comprobación de cero/una/varias alternativas |
| Estado | [IMP-009](../../planning/IMPROVEMENTS.md); Propuesta, sin aprobar ni implementar |

Las recomendaciones heredadas conservan su origen: P1 completar los validadores estrictos y controles de publicación en entorno aprobado; P2 integridad del Wrapper, sin vulnerabilidad nueva; P3 aserciones de omit/no-store/redirect:error ya implementados en el cliente, esfuerzo pequeño. AIR-024 es la propuesta P1 para el bloqueo técnico; IMP-009 es la mejora nueva P3. No se duplican como nuevos hallazgos de seguridad ni se inician correcciones.

### Documentación, estado y siguiente paso (entregables 13–15)

El informe conserva una única copia íntegra del bloque estático y añade esta continuación. La sincronización de estado y resultados corresponde a [BACKLOG](../../planning/BACKLOG.md), [ROADMAP](../../planning/ROADMAP.md), [VALIDATION](../developer-guide/VALIDATION.md) y [CHANGELOG](../../planning/CHANGELOG.md). [IMPROVEMENTS](../../planning/IMPROVEMENTS.md) registra únicamente la nueva IMP-009 de redacción; las recomendaciones heredadas permanecen identificadas en el informe. No se duplican contratos API ni se actualiza Javadoc/código. Evidencia detallada ignorada: `.local/air023/continuation-1/`, con carpetas backend, QA, frontend, root-browser, diagnóstico original de validadores, `validators-resume-2026-11-24` y documentación; el informe conserva los resultados esenciales para un clon sin esa carpeta.

**AIR-023 queda Bloqueada** por los dos CLI obligatorios sin PASS. La revisión local prevista está entregada con los límites de accesibilidad y rendimiento descritos; no se declara conformidad WCAG completa ni ausencia de vulnerabilidades. La sesión air023-frontend se cerró con confirmación Browser closed. El coordinador verificó ejecutable y nacimiento de los procesos originales Java 33576 y Vite 15200, los detuvo mediante handles propios y comprobó puertos 8080/5173 libres. La consolidación conserva exactamente el bloque histórico. El coordinador ejecutó el guard de entrega con código0:166archivos protegidos,43artefactos previos y11documentos ajenos preservados, histórico exacto, cincoPNG idénticos,165enlaces y37anclas/líneas válidos, alcance permitido y puertos cerrados. El validador documental existente terminó0 con437destinos/21tareas/6TOML/5skills, y diff-check0; evidencia completa en VALIDATION. Son controles documentales y de integridad, no PASS de los CLI de seguridad.

Siguiente tarea recomendada: [AIR-024](../../planning/BACKLOG.md#air-024--propuesta-de-completar-los-validadores-de-auditoría-en-un-entorno-compatible), **Propuesta P1, sin aprobar ni iniciar**, para resolver el bloqueo. Depende de los artefactos AIR-023 ya disponibles, sin exigir su cierre y crear un ciclo. Reutilizar un entorno aprobado con Node/skill de origen comprobado, capacidades de lectura protegida y demás requisitos verificados; no presumir que Linux basta. Cualquier instalación/provisión exige alcance, permisos y coste aprobados antes de actuar. Ambos scripts intactos deben terminar 0 y conservar comando/exit/log/huellas; si otro requisito falla, mantener incomplete. No iniciar AIR-022, correcciones de producto, proveedores o despliegues.


---

## AIR-024 — diagnóstico de los validadores oficiales, 24/11/2026

### Estado, autorización y conservación de evidencia

**AIR-024 queda Bloqueada tras completar el diagnóstico acotado; AIR-023 conserva su estado Bloqueada.** Ambos CLI oficiales siguen sin PASS. Docker Linux funciona, pero no hay imágenes locales y la única distribución WSL encontrada no ofrece Node/nodejs en el PATH sondeado. Completar la validación requiere disponer de una herramienta Linux adicional, cuya descarga/provisión no está autorizada en este alcance. El protocolo conserva `incomplete`; esto no es un hallazgo de vulnerabilidad.

El adjunto 871f2a5e del 24/11/2026 autoriza AIR-024 exclusivamente para diagnosticar y ejecutar los dos CLI existentes y documentar su resultado, con herramientas ya disponibles y sin debilitar controles. AIR-024 deja de ser una propuesta sin iniciar en esta fecha; las frases anteriores que la describen así pertenecen a la entrega histórica conservada. No se repite la auditoría integral, sus suites, el navegador o los reconocimientos. No se corrige IMP-009 ni se inicia AIR-022, un proveedor o un despliegue.

El bloque anterior se conserva byte a byte respecto a `.local/air024/prior-report.md`; los 43 artefactos de `.local/air023/security-audit/run-1/` permanecen originales. Su `run_status:incomplete` y motivo `mandatory_validator_cli_unavailable_windows` describen aquella ejecución y no se reescriben. La resolución nueva, si se obtiene, debe quedar fechada en esta sección. Las entradas reutilizadas son `findings.json` (4 bytes, SHA-256 `a5338d955b09046ec0b16f3a9625b7955c763aae07dc722e474e6078745f932f`) y `coverage-ledger.json` (416590 bytes, SHA-256 `d623fab552fa802bde32311a4e3245b46fae20f95632f01066a035c283678fd9`).

### Agentes, skills e identidad de herramientas

El Orchestrator delega realmente a Security & QA (`air024_security`: fuentes/guards, reproducción e interpretación), DevOps (`air024_devops`: mecanismos de ejecución existentes) y Documentation (`air024_documentation`: consolidación); coordina estado y verifica la entrega. No se necesitan agentes Backend/Frontend para este fallo de herramienta ni se relanzan los especialistas de AIR-023.

Se contrasta el catálogo de sesión con las cinco skills locales, las globales instaladas y las de sistema. Se usan `security-audit` en modo **guidance**, con lectura íntegra de SKILL y VALIDATION-AND-REPORTING por coordinación/QA, más `task-planning`, `testing-and-review` y `documentation-sync`, respectivamente para alcance, evidencia y sincronización. No hay full audit nuevo. `graphify` está descubierta, sin grafo previo ni necesidad de un pipeline nuevo para este diagnóstico. Presencia en disco no demuestra herramienta invocable; no se instalan ni modifican skills/configuración global.

Origen local de los scripts oficiales: `C:/Users/Emilio/.agents/skills/security-audit/`. No declaran versión semántica propia: estas huellas identifican el contenido utilizado, sin atribuir una atestación externa del editor. La instrucción oficial es `VALIDATION-AND-REPORTING.md:111–118`.

| Archivo relativo al directorio de la skill | SHA-256 |
|---|---|
| `SKILL.md` | `2a68ab5531dfccedac2b054e0814f2b6517daae9887b3ee40afcc5d8a7063c3a` |
| `VALIDATION-AND-REPORTING.md` | `943e68578aa1d7031282837d1455cf64d1e95d032c9df09b3f182ce134e89072` |
| `report-schema.json` | `7bea150f30dcef07df1859d33d01406953cf600f6a08250e1e59e10f252e2c4c` |
| `validate-findings.cjs` | `31dabfb5ed2454e4bfa5000fe0f2600df0df9f7ad1781a2fdb9a98a50f507963` |
| `validate-coverage-ledger.cjs` | `db2d1a36031ed1552e1d45cefe1da591ef4eebf2d3f3ee3b0298d07051e3a312` |

Node ejecutado: `C:/Program Files/nodejs/node.exe`, **v24.21.0 / win32 / x64**, SHA-256 `ba4e6d110e8c1592a1ecd390f6b05f3da124b13871a5be62b341a07a853c6c32`. Ambos scripts utilizan módulos incorporados de Node (`fs`, `path`, `util`); findings carga además el esquema junto a su ejecutable. No requieren instalar paquetes npm. No declaran mínimo numérico de Node; deben comprobarse las capacidades efectivas, no presumir compatibilidad a partir de una versión.

### Comandos, resultados y causa comprobada

Security & QA ejecutó una vez cada CLI el 24/11 a las 20:16:31 UTC, desde scratch propio y mediante ruta absoluta de Node, sin flags Node. El launcher elimina el entorno heredado y añade solo SystemRoot y HOME/USERPROFILE/TEMP/TMP propios; límite de 15000 ms por proceso. El sondeo separado de plataforma terminó 0 y observó `O_NOFOLLOW:null`, `O_NONBLOCK:null`, `O_RDONLY:0`. Los nulos representan constantes no expuestas, no flags configurados a cero.

Los comandos reales son los siguientes; el entorno saneado y cwd se conservan en el launcher/evidencia, y no quedan reproducidos solo por pegar estas líneas en un shell normal:

```powershell
& "C:\Program Files\nodejs\node.exe" "C:\Users\Emilio\.agents\skills\security-audit\validate-findings.cjs" "C:\Users\Emilio\Desktop\PERSONAL\Pruebas\airwise\.local\air023\security-audit\run-1\findings.json"
& "C:\Program Files\nodejs\node.exe" "C:\Users\Emilio\.agents\skills\security-audit\validate-coverage-ledger.cjs" "C:\Users\Emilio\Desktop\PERSONAL\Pruebas\airwise\.local\air023\security-audit\run-1\coverage-ledger.json"
```

| CLI ejecutado | Exit | stdout | stderr sin salto final |
|---|---:|---|---|
| `validate-findings.cjs` | 1 | vacío | `Failed to read findings JSON: OS no-follow and nonblocking input protection is unavailable` |
| `validate-coverage-ledger.cjs` | 1 | vacío | `Failed to read coverage ledger: OS no-follow and nonblocking input protection is unavailable` |

La fuente revisada localiza el guard en findings:604–609 y coverage:721–727, antes de `openSync`:613/731. Exige ambas constantes como enteros no nulos y lanza el error observado si faltan; el sondeo y stderr reproducidos permiten atribuir **estas salidas** a capacidades del runtime Windows. No se deduce la causa del exit 1 por sí solo ni se generaliza a todas las versiones/plataformas. No se modifican guards, constantes ni scripts ni se sustituye el CLI por funciones puras.

En findings llegaron a ejecutarse carga/parse y comprobación de las palabras clave del **esquema de la herramienta**, antes del guard. La **entrada de auditoría** no se abrió en ninguno de los dos CLI. Quedan sin ejecutar apertura protegida, comprobación de archivo regular/límites de lectura, UTF-8 estricto, preflight/parsing JSON de entrada, schema/semántica de findings y unidades/IDs/ownership/estados/orden del ledger. Los permisos de esos inputs y defectos de su contenido no se evalúan por esta ruta. Los módulos y el esquema sí cargaron: no hay evidencia de dependencia ausente, permiso denegado de input ni JSON malformado como causa de esos exits.

El launcher terminó 0 porque registró correctamente los procesos; no es PASS de los CLI, ambos exit 1. La lectura descriptiva de JSON previos confirma el conjunto ya conocido (`[]`, 28 unidades covered/39 checks source, cero unresolved), sin convertirla en validador equivalente ni reejecutar la auditoría de fuentes.

### Entornos existentes y clasificación de comprobaciones

Los primeros sondeos de DevOps en sandbox obtuvieron `E_ACCESSDENIED` al consultar WSL y permiso denegado al pipe Docker; Git Bash falló con error Windows 5. Esos resultados se conservan como diagnóstico de acceso, no como ausencia de herramientas. El coordinador repitió las lecturas autorizadas y obtuvo los resultados siguientes, sin instalar ni crear contenedores:

| Mecanismo y comando comprobado | Resultado y límite |
|---|---|
| Docker local `docker.exe --host npipe:////./pipe/dockerDesktopLinuxEngine version --format "client={{.Client.Version}};server={{.Server.Version}};os={{.Server.Os}};arch={{.Server.Arch}}"` | Exit 0: cliente/servidor 29.9.3, Linux amd64. El daemon está disponible |
| Mismo host Docker, `image ls --format "{{.Repository}}:{{.Tag}} {{.ID}} {{.Size}}"`, y después `image ls --all` con el mismo formato | Ambos exit 0, stdout vacío: ninguna imagen local, incluidas las no etiquetadas. No se descarga una imagen |
| WSL, listado directo y sondeo de `command -v node`, `command -v nodejs`, `uname -s` en docker-desktop | Consulta final exit 0: solo docker-desktop y Linux, sin ruta Node/nodejs en el PATH sondeado. No demuestra inexistencia de cualquier binario fuera de ese PATH |
| Git Bash `--noprofile --norc -c 'printf "%s\\n" "$BASH_VERSION"; uname -s; command -v node; node -p process.platform'` | Exit 0: Bash 5.2.37, MINGW64, `/c/Program Files/nodejs/node`, `win32`; este shell no aporta Node Linux |
| CI existente, consulta GitHub de solo lectura | [Run 44603695231](https://github.com/emiliogf10/airwise/actions/runs/44603695231), mismo HEAD `39d1ff0c2e5f0dd0dd653f7bea7a9d38dbafed40`, completed/success; sus tres jobs anteriores son satisfactorios. No es una ejecución nueva de AIR-024 |

El helper WSL intermedio terminó 127 (`/bin/sh: --list: not found`) por la construcción de argumentos; no se interpreta como incompatibilidad o ausencia de WSL y queda separado del sondeo directo final correcto. Los archivos originales de los fallos de sandbox se conservan con sufijo `.sandbox.json`.

El [workflow existente](../../.github/workflows/ci.yml) declara Ubuntu 24.04, Node 24.21.0 y `workflow_dispatch`, pero contiene comprobaciones de documentación/backend/frontend, no estos CLI ni su skill/inputs ignorados. La consulta remota no demuestra un canal de ejecución interactiva autorizado. No se dispara workflow, modifica YAML ni sube código/artefactos. El endpoint de listado de workflows devolvió 400 por capacidad del conector; otras lecturas de runs/jobs funcionaron. Ese error no es rechazo de aprobación ni vulnerabilidad.

| Comprobación | Clasificación y alcance |
|---|---|
| Identidades/lectura de fuentes y guard; sondeo Node | Ejecutada satisfactoriamente como inspección y diagnóstico; no valida el producto |
| Invocaciones CLI oficiales Windows | Ejecutadas; exit 1 reproducidos por la capacidad ausente descrita |
| Validación integral de las dos entradas | No ejecutada por bloqueo; no consta ningún PASS oficial |
| Docker/WSL/Git Bash y CI anterior | Diagnóstico de disponibilidad ejecutado satisfactoriamente, con las limitaciones descritas; no ejecución de validadores Linux |
| Vulnerabilidades nuevas / defectos JSON nuevos | Ningún hallazgo confirmado por este diagnóstico; no se reaudita producto |
| Nuevos hunters/verificadores de candidatos, suites, navegador o proveedor | No aplicable al diagnóstico acotado; no se ejecutan ni reetiquetan resultados históricos |

Un futuro PASS oficial acreditaría formato/semántica implementados del documento findings y consistencia implementada del ledger. Sobre entradas idénticas se esperarían `PASS: 0 findings valid` y `PASS: 28 coverage units valid`, pero son expectativas, no resultados ejecutados. No demostraría exhaustividad o corrección de todas las revisiones, ausencia de vulnerabilidades, comportamiento en ejecución, WCAG, dependencias o seguridad de despliegue. Se conservan las limitaciones históricas y el defecto menor AIR023-V01/IMP-009, ya registrado sin corrección.

### Evidencia, documentos afectados y siguiente paso

La evidencia nueva queda separada bajo `.local/air024/`: `official-tool-identities.json`, `security/evidence.md`, `security/diagnostic.json`, `security/windows-results.json`, los logs/launcher, diagnóstico `devops/`, `wsl-and-docker-final-query.json`, `wsl-direct-results.json` (exits individuales), `ci-readonly.json` y `delivery-check.json`. Es ignorada por Git; esta sección conserva los datos esenciales para un clon sin `.local`. Las verificaciones de preservación/enlaces son documentales y no PASS de seguridad.

El informe es la fuente principal del diagnóstico; se sincronizan resultados/estado mediante [VALIDATION](../developer-guide/VALIDATION.md), [BACKLOG](../../planning/BACKLOG.md), [ROADMAP](../../planning/ROADMAP.md) y [CHANGELOG](../../planning/CHANGELOG.md), sin duplicar manuales ni contratos. No se modifica Javadoc, producto, tests, dependencias, infraestructura, skill global o configuración de seguridad. No hay llamadas a proveedores/créditos, instalaciones, publicación, commits o push.

Siguiente paso propuesto dentro de AIR-024: solicitar autorización expresa para descargar una imagen oficial Node 24 y ejecutar localmente un contenedor temporal en el Docker ya disponible, con los dos CLI/esquema/inputs mínimos montados en solo lectura, red desactivada durante la validación y límites de recursos. El plan concreto revisado se conserva en `.local/air024/devops/PLAN-NODE-LINUX.md`: candidato `docker.io/library/node:24-bookworm-slim` Linux/amd64, digest aún no observado; ejecución fijada al ID tras descarga autorizada, cinco archivos readonly, red none, UID1000, rootfs readonly, sin capabilities, no-new-privileges y límites de recursos/plazo/salida. No se monta repositorio, HOME ni socket. Faltan autorización y comprobación efectiva de identidad/capacidades antes de ejecutar. La referencia de flags es la [documentación oficial de Docker](https://docs.docker.com/reference/cli/docker/container/run/) y la imagen candidata procede del [repositorio oficial Node Docker](https://github.com/nodejs/docker-node). Descargar esa imagen incorpora una herramienta adicional y queda fuera del permiso vigente; no se instala Node en docker-desktop ni se altera seguridad global como alternativa tácita. La propuesta no se ejecuta en este diagnóstico ni garantiza que Linux baste. Si la descarga exige autenticación o gasto, se detendrá; el presupuesto API sigue siendo0€ y la autorización pendiente se limita a la provisión local descrita; no habilita proveedor, gasto API, CI nueva, corrección o tarea adicional.

Pendientes: autorización de esa provisión concreta, entorno Linux compatible comprobado, **ambos CLI íntegros con exit 0**, preservación de su nueva evidencia y revisión de criterios/DoD por el coordinador. Solo entonces podrá retirarse este bloqueo y reconciliar el cierre de AIR-023, sin convertir PASS de formato/cobertura en certificación de seguridad. Mientras tanto, AIR-024 y AIR-023 permanecen **Bloqueadas** y se conserva el checkpoint recuperable.

### Verificación documental e integridad AIR-024

Comprobación del coordinador: `py -3.14 .local/air024/verify_delivery.py` exit0; 166archivos de producto/configuración,43artefactos previos,17cambios anteriores ajenos al alcance y 5archivos globales de la herramienta intactos. Informe previo41903bytes presente exactamente una vez como bloque continuo;22rutas Git dentro del alcance previo/autorizado. Comprobados171enlaces locales y38anclas/líneas en los cinco documentos afectados; UTF-8 y búsqueda acotada de patrones de credenciales sin incidencias. `git -c core.fsmonitor=false diff --check --no-ext-diff --no-textconv` exit0. Son controles documentales/integridad, no validación oficial de los JSON ni certificación de seguridad.

---

## AIR-024 — intento autorizado en Docker Linux, 25/11/2026

### Estado vigente y alcance

**AIR-024 y AIR-023 permanecen Bloqueadas por indisponibilidad del motor Docker local.** La autorización de descarga ya está concedida; no es la causa del bloqueo actual. Los dos validadores oficiales no llegaron a ejecutarse en Linux y no disponen de código de salida para esta continuación. Se conservan separados los exit1 históricos de Windows, el fallo actual del cliente Docker y cualquier futuro resultado de los CLI.

El adjunto620050a1 del25/11 autoriza exclusivamente una imagen oficial Node, contenedores temporales con entradas mínimas readonly, validación offline y documentación. No autoriza modificar producto, dependencias, configuración global o validadores, ni repetir la auditoría. Se reutiliza el plan revisado del24/11; no se inicia AIR-022 ni se implementa IMP-009. Este apartado y la nota vigente se añaden conservando como bloque binario íntegro el informe anterior de57319bytes, incluido el diagnóstico Windows. Los43artefactos del run estático y su metadata `incomplete` siguen describiendo aquella ejecución; no se reescriben para aparentar éxito posterior.

Delegación real en esta continuación: DevOps (`air024_linux_devops`) preparó y revisó el launcher y diagnosticó el entorno; Orchestrator ejecutó las herramientas host después de revisión, evitando el bloqueo previo del broker del subagente; Security & QA (`air024_linux_security`) revisó skill/fuentes/entradas/controles y analizó resultados; Documentation (`air024_linux_documentation`) consolidó este apartado. Skills aplicadas: `security-audit` en guidance y los procedimientos locales `task-planning`, `testing-and-review` y `documentation-sync`. La identidad de los dos CJS y el schema sigue siendo la registrada por SHA-256 en el diagnóstico anterior; no hay versión semántica declarada de la skill ni instalación nueva.

### Imagen, entradas y controles preparados

Imagen candidata: `docker.io/library/node:24-bookworm-slim`, plataforma `linux/amd64`, procedente del repositorio oficial esperado `library/node` y del [proyecto oficial Node Docker](https://github.com/nodejs/docker-node). **No se obtuvo una descarga completada, ImageID, RepoDigest ni versión efectiva de Node Linux.** El tag y la versión objetivo no se presentan como contenido observado. Tampoco se infiere que la imagen no exista o sea incompatible. No se afirma ausencia absoluta de capas parciales a partir de stdout vacío.

DevOps y QA revisaron los CLI íntegros: requieren módulos incorporados y schema local, sin paquetes npm o acceso externo. Las únicas entradas previstas son los dos CJS oficiales, `report-schema.json` y los JSON originales `findings.json`/`coverage-ledger.json`; no se cambian sus bytes. El launcher prepara montaje individual readonly de esos cinco archivos, sin repositorio completo, HOME del host, credenciales, socket, puertos o secretos heredados.

Controles previstos, **no comprobados en un contenedor porque no llegó a crearse**: imagen fijada por ID tras adquisición y `--pull=never`; UID/GID1000, red none, rootfs readonly, cap-drop ALL, no-new-privileges y seccomp predeterminado; CPU0,5, memoria256MiB,32pids, límites de fichero/plazo/salida y tmpfs acotados. Se propone `create → inspect → start → inspect → remove` para cotejar la configuración antes de ejecutar. Esta revisión estática no acredita compatibilidad, montajes o cgroups efectivos.

### Comandos realmente ejecutados y resultados

El cliente utilizó explícitamente el pipe local `npipe:////./pipe/dockerDesktopLinuxEngine`, entorno vacío con allowlist segura y HOME/TEMP/DOCKER_CONFIG propios dentro del scratch. La descarga tenía plazo120s y64KiB por stream; no venció el plazo ni se excedió la salida. Los comandos y salidas esenciales fueron:

```powershell
& "C:\Program Files\Docker\Docker\resources\bin\docker.exe" --host npipe:////./pipe/dockerDesktopLinuxEngine pull --platform linux/amd64 docker.io/library/node:24-bookworm-slim
& "C:\Program Files\Docker\Docker\resources\bin\docker.exe" --host npipe:////./pipe/dockerDesktopLinuxEngine version --format "client={{.Client.Version}};server={{if .Server}}{{.Server.Version}}{{else}}unavailable{{end}}"
& "C:\Program Files\Docker\Docker\resources\bin\docker.exe" --host npipe:////./pipe/dockerDesktopLinuxEngine desktop status --format json
& "C:\Program Files\Docker\Docker\resources\bin\docker.exe" --host npipe:////./pipe/dockerDesktopLinuxEngine desktop start --timeout 30
& "C:\Program Files\Docker\Docker\resources\bin\docker.exe" --host npipe:////./pipe/dockerDesktopLinuxEngine version --format "client={{.Client.Version}};server={{if .Server}}{{.Server.Version}};os={{.Server.Os}};arch={{.Server.Arch}}{{else}}unavailable{{end}}"
```

| Paso | Exit del proceso indicado | Resultado observado |
|---|---:|---|
| Único `docker pull`,16:53:17UTC | 1 | stdout vacío; stderr `Error response from daemon: Docker Desktop is unable to start` |
| Consulta final `docker version`,16:56:46UTC | 1 | `client=29.9.3;server=unavailable`; mismo error del daemon |
| Consulta corregida `docker desktop status`,16:56:47UTC | 0 | JSON `Status: stopped`; stderr vacío. Se omite el identificador incidental de sesión |
| Único inicio normal `docker desktop start --timeout 30`,17:15:38UTC | 0 | `Docker Desktop is already running`; no acredita que el motor funcione |
| Versión inmediatamente posterior,17:15:39UTC | 1 | `client=29.9.3;server=unavailable`; mismo error `Docker Desktop is unable to start` |
| `image inspect` y creación/preflight de contenedor | No ejecutados | Sin imagen/runtime/compatibilidad efectiva |
| `validate-findings.cjs` en Linux | No ejecutado; exit no disponible | Sin resultado oficial de validación de findings |
| `validate-coverage-ledger.cjs` en Linux | No ejecutado; exit no disponible | Sin resultado oficial de validación del ledger |

El intento inicial de `desktop status` carecía de LOCALAPPDATA para el log del plugin y no es evidencia del estado del motor; se conserva como error de instrumentación. El sondeo corregido utilizó LOCALAPPDATA dentro del scratch y obtuvo el resultado citado. La presencia de procesos Desktop/backend y el servicio Windows detenido no establece la causa raíz: ese servicio no es obligatorio en todos los modos WSL2, según los [requisitos oficiales de permisos Windows](https://docs.docker.com/desktop/setup/install/windows-permission-requirements/). La semántica de [status](https://docs.docker.com/reference/cli/docker/desktop/status/) y [start con timeout](https://docs.docker.com/reference/cli/docker/desktop/start/) no convierte exit0 del launcher en disponibilidad del servidor.

No se hizo un segundo pull tras el inicio, porque la consulta posterior siguió fallando. No se ejecutaron restart/reset, WSL shutdown, reparaciones, actualizaciones, reinstalaciones o cambios de configuración global. No se capturaron entornos ambientales, credenciales o logs globales ni se enviaron diagnósticos privados a servicios externos.

### Interpretación, limpieza y pendientes

Clasificación del dictamen final independiente Security & QA: **fallo de entorno previo a validación**, no fallo de los JSON, fallo de los CLI o hallazgo de seguridad de Airwise; recomienda mantener ambas tareas Bloqueadas. No hubo ejecución de producto, pruebas, navegador, proveedores o despliegues. El requisito de ambos CLI intactos exit0 continúa pendiente; el PASS semántico histórico no lo sustituye. Si se obtiene posteriormente, solo acreditará el formato/semántica implementados y consistencia del ledger, sin demostrar exhaustividad, ausencia de vulnerabilidades o cumplimiento WCAG. Se mantiene el defecto menor AIR023-V01/IMP-009 como propuesta sin corregir y las limitaciones de la revisión local ya entregada.

**Limpieza:** ninguna etapa ordenó crear o arrancar contenedores, por lo que no hubo contenedores propios que detener/eliminar. No se ejecutó prune ni se borraron volúmenes, imágenes o contenedores ajenos. El motor no permitió verificar su inventario global; no se afirma que esté vacío. No se construyeron imágenes ni se persistieron resultados privados o credenciales en ellas.

Evidencia nueva bajo `.local/air024/linux-20261125/`: baseline del informe y `resume-baseline.json`; launcher y revisión DevOps; `devops/pull.json`, `daemon-version-final.json`, `desktop-status-final.json`, `normal-start.json`, `after-normal-start-version.json`; revisión/dictamen QA y comprobación documental. Los JSON conservan argv, entorno permitido, límites, fechas, stdout/stderr y exits reales; son evidencia local ignorada por Git, por lo que este apartado mantiene los datos esenciales para leer el informe en un clon. Las comprobaciones documentales no equivalen a los validadores oficiales.

Siguiente paso: recuperar el funcionamiento del motor Docker local mediante una actuación del usuario, sin prescribir una reparación destructiva ni ampliar el alcance. Cuando el daemon vuelva a estar operativo, retomar la adquisición ya autorizada, verificar identidad/versión/capacidades y ejecutar ambos CLI originales una vez con los controles previstos; registrar nueva evidencia sin sobrescribir estos intentos. Mantener `.local/ACTIVE_TASK.md` mientras AIR-024 esté incompleta. El coordinador cerrará ambas tareas únicamente tras esos resultados, limpieza, preservación de evidencias y DoD satisfechos; no se inicia una tarea posterior.

---

## AIR-024 — recuperación controlada de Docker, 25/11/2026

### Resultado y alcance autorizado

**AIR-024 y AIR-023 continúan Bloqueadas.** El motor Docker Linux no quedó operativo tras el único reinicio normal de esta recuperación. La adquisición de Node y los dos CLI siguen autorizados, pero no se alcanzan sus requisitos de entorno. No hay nuevo resultado de validación Linux ni hallazgo de seguridad de Airwise.

El mensaje directo del usuario amplió únicamente AIR-024: seis consultas de diagnóstico, comprobar backend sin modificarlo, un reinicio normal oficial si seguro y consultas posteriores. La petición se conserva en `.local/air024/recovery-20261125/REQUEST.md`. Se reutilizaron plan/lecturas/auditoría ya entregados; no se ejecutó producto, suites o navegador. La nota vigente y esta resolución conservan íntegros los67289bytes anteriores como bloque contiguo, además de las evidencias Windows y los43artefactos estáticos originales; no se reescribe metadata histórica.

### Estado observado antes y después

Las herramientas host usaron entorno vacío con allowlist y directorios scratch; el daemon se fijó explícitamente a `npipe:////./pipe/dockerDesktopLinuxEngine`. `docker context ls` empleó DOCKER_CONFIG de scratch, no la configuración global del usuario. Por tanto, su contexto `default` no caracteriza los contextos personales ni altera el destino explícito elegido.

| Consulta previa | Exit | Evidencia y límite |
|---|---:|---|
| `docker desktop status` | 0 | Estado expuesto por Desktop: stopped |
| `docker context ls` | 0 | Solo default en la configuración scratch vacía |
| `docker version` | 1 | Cliente29.9.3, servidor no disponible; `Docker Desktop is unable to start` |
| `docker info` | 0 | Campos de servidor vacíos y stderr con el mismo error: exit0 no acredita motor operativo |
| `wsl --status` | 0 | Distribución predeterminada docker-desktop, versión2 |
| `wsl --list --verbose` | 0 | Únicamente docker-desktop, estado Stopped, versión2 |

La lectura selectiva de configuración no obtuvo un booleano verificable del backend; ni la clave exacta ni la búsqueda sin distinguir mayúsculas permiten afirmar WSL2 o Hyper-V como backend activo. La existencia de una distribución WSL2 no resuelve ese dato ni la causa raíz.

Se revisó la ayuda oficial local, que admite timeout, y se ejecutó **una sola operación de reinicio normal** de esta recuperación:

```powershell
& "C:\Program Files\Docker\Docker\resources\bin\docker.exe" --host npipe:////./pipe/dockerDesktopLinuxEngine desktop restart --timeout 30
```

Inicio25/11 a17:49:33UTC; fin17:50:11UTC. El comando terminó1, con stdout `✗ Failed to start Docker Desktop` y stderr `starting Docker Desktop: Docker Desktop terminated unexpectedly`; no agotó el límite host40s ni excedió64KiB por stream. El parámetro CLI fue30s. Es distinto del inicio normal anterior conservado en el apartado previo; no se repitieron operaciones de reinicio en esta recuperación.

| Consulta posterior | Resultado |
|---|---|
| Desktop status | No obtuvo estado dentro del límite8s; salida de proceso1 con timeout registrado |
| Docker version e info | Ambos exit1; el pipe DockerDesktopLinuxEngine no estaba disponible |
| Comprobación de disponibilidad | false; no se cumple el requisito para descargar/crear/validar |

### Diagnóstico final e interpretación

La lectura final, de solo lectura y con filtro de privacidad, examinó cuatro colas de logs (281244 bytes en total, hasta256KiB por archivo). No se conservaron líneas brutas, rutas personales, URLs o valores de tokens. Los23marcadores de timeout del backend tienen fecha24/11; el marcador de inicio fallido del scratch corresponde a25/11,17:47:06UTC, anterior al reinicio actual. No prueban su causa. No hubo coincidencias de códigos públicos literales ni de los marcadores seleccionados de disco, virtualización o APPDATA ausente; el filtro limitado no descarta esas causas. La consulta filtrada posterior no encontró procesos con los nombres Docker seleccionados, sin equivaler a inventario global vacío.

El dictamen independiente Security & QA conserva ambas tareas Bloqueadas. **Causa raíz desconocida.** Se observó terminación inesperada y ausencia posterior del pipe, pero no una reparación concreta necesaria. HOME/USERPROFILE/LOCALAPPDATA del launcher apuntaban a scratch y APPDATA no se heredaba: no se ha demostrado que ese entorno sea equivalente al perfil habitual de Desktop, ni que causara el fallo. Es una hipótesis/limitación operacional, no una vulnerabilidad de Airwise ni diagnóstico confirmado de la instalación.

El fallo de entorno queda confirmado en las respuestas de Docker y el reinicio fallido; la causa raíz se distingue de las observaciones parciales. La ventana Resource Saver observada anteriormente no acredita que ese modo originase el fallo. No se deduce necesidad de privilegios de administrador, causa de servicio, WSL o virtualización sin evidencia decisiva. Los errores actuales no son códigos de los validadores ni demuestran un defecto de sus JSON.

No se repitió la descarga después del reinicio fallido. No se observaron ImageID/RepoDigest/versión Node Linux ni flags OS efectivos; no hubo preflight, montaje, cgroups o ejecución de contenedores. `validate-findings.cjs` y `validate-coverage-ledger.cjs` en Linux permanecen **NO EJECUTADOS, exit no disponible**. El candidato oficial y los controles revisados del plan se mantienen como previstos; no se convierten en verificación efectiva. Un futuro PASS acreditaría solo formato/semántica y consistencia implementados, sin certificar seguridad total o exhaustividad.

### Preservación, limpieza y siguiente paso

No se crearon contenedores de validación propios; no hubo ninguno que detener/eliminar. El motor inaccesible impide afirmar inventario global vacío. No se borraron objetos ajenos, imágenes, contenedores o volúmenes; no hubo prune, Factory Reset, reinstalación, eliminación WSL, cambio BIOS/Hyper-V/Windows/configuración global, instalación o modificación de Airwise. Tampoco llamadas a proveedores, despliegue, commit o push. Se conserva el checkpoint al quedar incompleta la tarea.

Evidencia nueva separada bajo `.local/air024/recovery-20261125/`: baseline, consultas `devops/before-*`, ayuda/reinicio, `after-*`, disponibilidad, diagnóstico filtrado y dictamen Security & QA. Los registros locales retienen argv, fechas, límites y salidas; este apartado resume los hechos necesarios para un clon sin `.local`. DevOps preparó el procedimiento y diagnóstico; Orchestrator ejecutó y coordinó; Security & QA supervisó e interpretó; Documentation preparó el borrador; Orchestrator completó su integración el26/11/2026 a partir de los dictámenes ya entregados, sin repetir las operaciones del25/11. Se aplicaron security-audit en guidance y task-planning/testing-and-review/documentation-sync, sin nueva auditoría o instalación de skills.

Siguiente paso dentro de AIR-024: solicitar autorización expresa para un único reinicio adicional usando el perfil habitual de Desktop, con DOCKER_CONFIG aislada, entorno explícito sin copiar secretos, timeout y consultas de estado/version/info antes y después. La propuesta revisable está en `.local/air024/recovery-20261125/devops/NEXT-RESTART-PROPOSAL.md`; no se ha ejecutado y no garantiza resolver la causa. El permiso de una operación ya está consumido. No se repite un inicio/reinicio sin información nueva ni se ejecuta automáticamente una reparación. Cualquier actuación que exceda la recuperación normal autorizada requiere alcance específico antes de actuar. Tras recuperar el motor, retomar adquisición/preflight/dos CLI originales y revisar evidencia/limpieza/DoD antes de cerrar ambas tareas; AIR-022 e IMP-009 no se inician.

### Verificación final de consolidación,26/11/2026

El26/11/2026, `py -3.14 .local/air024/recovery-20261125/verify_delivery.py` terminó0: 166 archivos de producto/configuración,43 artefactos estáticos,78 archivos de evidencia AIR-024 anterior, 17 cambios previos ajenos al alcance y5 archivos globales de la skill conservan sus SHA-256. El informe previo de67289 bytes aparece exactamente una vez como bloque continuo. Las22 rutas Git están dentro del alcance previo/autorizado;176 enlaces locales y39 anclas/referencias de línea válidos. UTF-8 y búsqueda acotada de patrones de credenciales/URLs autenticadas en los cinco documentos sin incidencias. `git -c core.fsmonitor=false diff --check --no-ext-diff --no-textconv` terminó0. Son verificaciones documentales/de preservación, no ejecución de los validadores oficiales ni auditoría nueva. Las operaciones Docker/WSL descritas son del25/11 y no se reejecutaron al consolidar el26/11.

El diagnóstico, dictámenes y sincronización documental quedan entregados. AIR-024 y AIR-023 conservan estado Bloqueada: siguen pendientes un motor Linux operativo y ambos CLI originales exit0, con evidencia y limpieza. El checkpoint se conserva. Otro reinicio requiere autorización expresa por el límite de una operación de la petición; reinstalación/reset/borrado/cambios del sistema siguen fuera del alcance y no se han demostrado necesarios.

## Resolución de AIR023-V01 mediante AIR-025,26/11/2026

IMP-009 se promueve y corrige expresamente en [AIR-025](../../planning/BACKLOG.md#air-025--corregir-concordancia-de-textos-dinámicos). Los literales plurales de App/SearchResults usaban `pagination.filteredCount` sin concordancia. Ahora una alternativa usa singular; cero y varias usan plural en contador visible y anuncio, manteniendo cantidades, base, página y advertencia parcial. Se corrigen equivalentes demostrados en selección oculta/excluida, grupos, resumen de fuente, truncado, conexiones y piezas; `null` continúa siendo desconocido.

Quince regresiones adicionales y suite frontend68 satisfactorias/1 integración opt-in omitida; typecheck/lint/build0. QA independiente conforme. La revisión visual intentada no produjo evidencia válida; detalles en [VALIDATION](../developer-guide/VALIDATION.md). Las observaciones/capturas históricas anteriores se conservan íntegramente y describen el estado auditado entonces. Esta corrección no repite la auditoría, no ejecuta los validadores de seguridad ni cierra AIR-023/AIR-024, que permanecen Bloqueadas.

## Recomendación P2 de integridad del Wrapper — AIR-030, 6/12/2026

AIR-030 autoriza y añade distributionSha256Sum a la misma distribución Maven3.10.0, sin actualizar versión/URL/scripts/POM. ZIP configurado contrastado con SHA512 publicado ApacheHTTPS; derivación SHA256 y pruebas reales positiva/negativa con caches nuevas separadas. [Informe y procedencia](AIR-030-BOOTSTRAP.md) distinguen checksum oficial de firmaPGP y verificación inicial de reutilización de cache. La recomendación P2 se atiende dentro de ese alcance; no hay nueva auditoría integral ni cierre de AIR-023/AIR-024. La recomendación P3 sobre aserciones del cliente conserva su estado pendiente.
