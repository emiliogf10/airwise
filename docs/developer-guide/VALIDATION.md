# Registro de validación de Airwise

## AIR-030 — bootstrap de copia limpia, ejecución4/12 y revisión6/12/2026

[Informe](../audits/AIR-030-BOOTSTRAP.md), [plan](../../planning/AIR-030-PLAN.md), [manifest](../audits/assets/air-030/evidence.json) y [receta comprobada](DEMO_RUNTIME.md). Exportación controlada de327archivos de HEADfc67ac6+única propiedad WrapperSHA autorizada, sin artefactos/caches previos; no clon remoto. Distribución Wrapper, repositorio Maven y cache npm inicialmente vacíos, settings y entorno aislados. Git local vacío añadido solo para delimitar ignores de la copia; primer lint fallido conservado, rerun29archivos correcto sin bypass de reglas.

Resultados nuevos del4/12: Wrapper positivo0, negativo1esperado por digest incorrecto/no distribución instalada; SHA512 oficial Apache coincide con ZIP exactoCentral y se deriva SHA256 fijado, sin firmaPGP acreditada. Backend clean verify online0/71.973s, offline0/57.163s y receta literal0/52.057s:280tests/0fallos/0errores/0omitidas por ejecución,79main/29test compilados desde fuentes, JAR nuevo60MB. No son840casos distintos. Frontend npm ci0/100paquetes aplicables, npm ls0, lock sin cambios, typecheck/lint/build0,113PASS+1opt-inSKIPPED. Build posterior con npm offline0. No se repiten ni se fechan estos tests como ejecuciones del6/12.

JAR demo y npm run dev literales en loopback,12HTTP generales/UI1PASScon6HTTP/10HTTPdeescenarios correctos, repetidos en arranque posterior offline.43CLI0/dosPNG1440×844 inspeccionadas por Root yQA; Explora→cargar sinHTTP→buscar/filtro/orden/selección→comparaciónprecio→40/0→subtotales140/110+SCQdelservidor. No otra auditoría visual integral. Procesos propios cerrados y puertos liberados. Offline del gestor no prueba firewall o instalación inicial sin Internet. Windows comprobado, Linux/macOS/CI remoto/clon remoto no ejecutados.

Preservación con excepción explícita:8931de9165archivos locales requeridos idénticos;234entradas compiladas del target original distintas/ausentes,6auxiliares de enum reemplazadas por tablas ECJ/JDT. Fuentes intactas fuera de propiedadSHA autorizada; APIs públicas/protegidas iguales en228pares y234classes Maven coinciden con baseline previo. No se prueba autoría de IO o equivalencia funcional completa. El usuario autoriza el6/12 conservar ese target y cerrar con la salvedad, sin restaurar/borrar/recompilar originales. Detalle AIR-030-F002/EV011 en informe; no convertir la excepción en hashes íntegros o en test del target original.

Recomendación de WrapperP2 atendida y fallo históricoF007 superado con resolución oficial/arranque estándar. AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas; sin negocio/REST/fixtures/deps/lock/CI/globales modificados, proveedor real o commit/push. Cierre6/12: guard314fuentes protegidas idénticas y8931runtimeintactos+234excepciones aceptadas, sin inmutabilidad completa; HEAD/índice/recuperación intactos, puertos libres y comprobaciones documentales/diff0. Limpieza solo de copias/caches/ZIP propios:8831archivos/377005595bytes lógicos; logs, fallos, procedencia, hashes, diagnóstico y decisión conservados. AIR-030/IMP-015 Hechas, AIR-032/IMP-016 soloPropuesta. No suites funcionales nuevas el6/12.

## AIR-031 — limpieza de archivos, 4/12/2026

Limpieza expresamente autorizada: 37 copias PNG con SHA-256 idéntico eliminadas, preservando 94 imágenes únicas. [Alias de almacenamiento](../audits/assets/asset-aliases.json) conserva las rutas originales; tres manifiestos mantienen sus 49+27+21 eventos y todos sus datos históricos, cambiando únicamente destinos y procedencia de archivo. Los enlaces de informes afectados se actualizan sin modificar resultados ni cifras de las revisiones. Procedimiento en [REVIEW_PROTOCOL](REVIEW_PROTOCOL.md).

Se retiraron también dos cachés npm locales, dos directorios de bytecode Python y frontend/dist. Total comprobado: 1419 archivos, 304076239 bytes de contenido (289,99 MiB, tamaño lógico; no medición física del volumen). Se mantienen frontend/node_modules, backend/target, .local/air011 y todos los archivos de AIR-023/AIR-024. No se eliminan fuentes, dependencias instaladas, configuración, informes o capturas únicas.

Verificación nueva con py -3.14 .local/cleanup-20261204/verify.py: hashes de archivos protegidos y 9165 archivos de runtime/caché/evidencia requeridos; 84 enlaces de imagen Markdown y 97 eventos JSON válidos. Alias verificables y mismos valores históricos excepto almacenamiento; archivo de recuperación AIR024 y HEAD sin cambios. Cierre verificado: validador documental0 (656destinos/28tareas/6roles/5skills), git diff --check0 y revisión independiente PASS sin bloqueantes. 317archivos protegidos de la línea base y los9165archivos locales requeridos mantienen sus hashes. AIR-031 Hecha; el seguimiento activo se retira al completar la reverificación. No se ejecutan suites de backend/frontend, build o navegador: no cambia código de producto y regenerar dist contradiría esta limpieza. Los 113 tests de AIR-029 y demás resultados anteriores siguen siendo históricos. Sin red, instalaciones, servicios, commit o push.

AIR-030 continúa Propuesta; AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas. Los scripts privados de fases cerradas pueden contener los nombres/baselines de capturas originales; no se modifican para aparentar una nueva validación de esa fase. La resolución actual de un archivo deduplicado se consulta en el mapa de alias.

## AIR-029 — descubrimiento de escenarios,2/12/2026

Implementación autorizada daa8c299/IMP-012 y [plan](../../planning/AIR-029-PLAN.md). [Informe](../audits/AIR-029-DEMO-DISCOVERY.md), [inventario/mantenimiento](DEMO_SCENARIOS.md) y [manifest27PNG](../audits/assets/air-029/evidence.json) registran fuentes, comandos, estados y límites. Frontend/Backendreadonly/QA/Documentation reales, sin nuevos proveedores/contratos/dependencias.

Checks finales frontend offline: typecheck0,lint0,113PASS/0fallos/1opt-inSKIPPED,build0;20regresiones nuevas (15presets/5App). Integración optativa ejecutada por separado1PASS/6HTTP; verify-demo12HTTP0 y nuevo verify-scenarios10HTTP0 para6presets+3comparaciones+catálogo. TrasúltimocambioregresiónbrowserF001PASS: cargarsimple→cambiarROUND_TRIP limpia confirmación/marca yenvíoinválidonosumaHTTP. Los scripts HTTP/UI anteriores ejercieron los flujos antes delajuste deuna línea, sin alteración decontrato; no se repiten ni se atribuye esa línea a suscapturas anteriores.

Navegadorreal: before18CLI/2PNG; despuésfinal229CLI/15PNG,teclado23/1PNG,suplemento23/2PNG;275accionesposteriores0y18capturasaceptadas. Intentoprimero122CLI0/7PNGperoFAILworkflowporhelper0/0enestimaciones, conservado; correcciónhelperporofferIDyfinal40/0→140/110+SCQ. Total27PNG,5parejas5anchos;375inicioform436.64igual,radio734.47→799.66<844,coste65.19px.31estadosprincipales sin overflow;4pasadas157combinacionescontraste min5.138:1 sinfallos/noverificables,4axe0viol/1incomplete(noPASS),tecladoTab/Space/Enter/foco/errores. Sin lectorpantalla,otrosnavegadores,nativezoom,forcedcolorsmanual ocertificaciónWCAG. Carga transitoria no observada; testsestadospendientes separados. Todas sesiones/procesospropiosdetenidos.

Backend280histórico **NOT RUN actual**, recomendado porBackend/QA conbytespreservadosyHTTP/UIactual. No bootstraplimpio/JAR/spring-boot:run acreditados; caché/clasesexistentes. F004resuelto conadenda; F001menoranunciocorregido/reverificado. F005/IMP013,bootstrapF007 eIMP014P3pendientes; AIR030/IMP015soloPropuesta. AIR022aplazada;AIR023/024Bloqueadas/recuperables. Verificaciones finales de documentos/preservación se registran al cierre, sin commit/push.

Cierre AIR-029: `py -3.14 scripts/validate_repository.py`0 (653destinos/27tareas/6roles/5skills), `git -c core.fsmonitor=false diff --check --no-ext-diff --no-textconv`0 y guard0 (328baseline/315protegidos idénticos,117backend,27PNG y prefijo histórico34565bytes). HEAD intacto, puertos liberados y archivoAIR024 SHA conservado en comprobación local. Patrones limitados de credenciales/rutas sin nuevas incidencias; la sección histórica de VALIDATION con paths anteriores se conserva. DoD verificada, AIR-029/IMP-012 Hechas; sin commit/push.

## AIR-028 — evolución del comparador, cierre2/12/2026

Implementación autorizada54bdecda30nov, verificada1dic; [informe](../audits/AIR-028-COMPARISON.md) con evidencia AIR-028-EV-001–009, [metadatos49PNG](../audits/assets/air-028/evidence.json), adendaF001–003 y nuevos hallazgos. Frontend/Backendreadonly/QA/Documentation reales, Orchestrator integra. Dos fuentes productivas y dos archivos de pruebas afectados; no App productivo, cliente/tipos/fixtures/backend/deps/CI/Docker o APIs reales.

Typecheck/lint/build0; suite completa93PASS/1integraciónopt-inSKIPPED,20.83s; integraciónHTTP12peticiones0 yUI1test/6HTTP0 aparte. Primera UI falló por nombre accesible sin espacio en spanoculto, corregido en fuente y getByRole exacto sin debilitar assertions; finalPASS. Before82CLI/5PNG; after615CLI/37PNG+suplemento91CLI/7PNG, todos0 y limpieza propia. Cinco anchos2/3/4,4criterios,100/110→140/110+SCQ,unknownreturn,validación1e2/corrección0,tie100/100 y2gruposEUR/USD/no ganador global. Suplemento acredita mini-selección2/4 e importes visibles en móvil/escritorio; filtros ampliados en suplemento segúnmetadata, no usado como par cuantitativo canónico.

Principal51estados+5medidas:3110contrastes/32pares,min5.138:1,sinfallos/noverificables; suplemento7estados/424contrastes,min5.234:1. Cincoaxe0violaciones/1incomplete decorativo cadauno; teclado/foco/errores asociados, sin certificaciónWCAG/crossbrowser/lectorpantalla. Carga real no observada; testunitario pendingPASS. Backend280NOTRUNactual: histórico anterior, hashpreservado ycontratosverificadosporHTTP/UI actual. No bootstraplimpio o empaquetado acreditado.

Alturasmayores:2resultados375978.03→1445.13px y1440642.83→849.63px;4resultados3751668.86→2361.73px y14401088.06→1370.63px, mismas consultas/IDs/filtros/criterio/zoom/expansión. Más contexto/jerarquía y paralelo, no compactación. AIR-028-F003/IMP-014 registra fricción móvilP3. Hallazgos previosF001–003 resueltos con evidencia; escenarios/demo/densidad resultados/bootstrap siguen pendientes. AIR-029/IMP-012 Propuesta, sin implementar. AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas; histórico recuperable conservado.

Cierre2/12/2026: validador0 (595destinos/26tareas), diff-check0 y guard0 (276baseline/264protegidos intactos; informe histórico prefijo exacto,49PNG/3hallazgos/9evidencias coherentes). QA independiente conforme; En curso → En revisión → Hecha. Seguimiento activo eliminado trasDoD y archivoAIR024preservado; sin commit/push.

## Revisión post-AIR-027,30/11/2026

Revisión y planificación entregadas, sin cambios de producción. [Informe](../audits/POST-AIR-027-REVIEW.md) con hallazgos/evidencias estables,21PNG actuales/condiciones,326CLI correctos y dictámenes reales Frontend/Backend/QA/Documentation.280testsbackend/0omitidas (incremental),80frontend/1opt-inomitida, typecheck/lint/build0,12HTTP y UI1test/6HTTP0. Tres axe0violaciones/1incomplete cada uno; carga transitoria no observada en navegador, unitario separado. Arranque Java con argsfile generado PowerShell comprobado200/demo-v1/4items, sin BD/Docker/APIkeys. Plugin help offline BLOCKED por caché, sin instalar o descargar; clon nuevo no acreditado. Misma tarjeta375709.1875px, sin cambio respecto AIR-027, sin afirmar mejora nueva. Sesión/procesos propios cerrados. Ver [arranque conjunto](DEMO_RUNTIME.md#arranque-conjunto-desde-powershell--revisión-post-air-027), [protocolo](REVIEW_PROTOCOL.md) y [AIR-028 Propuesta](../../planning/AIR-028-PLAN.md), implementación no aprobada. AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas. Cierre de revisión: validador0 (558destinos/25tareas), diff-check0 y guard0 (251baseline/240protegidos intactos;21PNG con metadata,8hallazgos/10evidencias sin IDs duplicados, patrones sensibles de adiciones sin incidencias). Se preserva producto AIR-027 sin commit e históricos; seguimiento activo retirado al completar, archivo AIR-024 conservado.

## AIR-027 — resultados, filtros y tarjetas,29/11/2026

IMP-010 promovida e implementada dentro del alcance autorizado, tras formalizar criterios y guardar baseline antes de editar. Orchestrator coordinó Frontend, Security & QA independiente y Documentation, con archivos separados. Modificados App, SearchResults, SearchFilters, FlightCard, format y styles; diez pruebas nuevas en results-design y dos aserciones de texto actualizadas conservando los contadores/concordancia AIR-025. [DESIGN_SYSTEM](../architecture/DESIGN_SYSTEM.md) describe los patrones reales.

Las tarjetas priorizan horas locales, IATA, nombres existentes del catálogo, fechas y duración contractual por dirección. El cambio de día compara fechas locales, nunca horas para calcular duración. Un único precio conserva importe decimal exacto, moneda, viajeros, cobertura, impuestos, evidencia y vigencia simulada. Detalles mantienen zonas/offsets, segmentos, condiciones, desconocidos e identificadores. Las observaciones siguen separadas y no seleccionables. No hay conversiones ni recomendaciones globales de página.

Filtros plegables en compacto/intermedio y sidebar16rem desde65rem, con apertura inicial según ancho y posterior decisión del usuario. Resumen de criterios enviados/aplicados visible aun plegados, borrador diferenciado; ocho campos, aplicación/reset explícitos y consultas del servidor preservados. Container query45rem conservada, con precio lateral12rem cuando cabe. La lógica de selección/paginación/comparación mantiene IDs estables y límites existentes.

### Mediciones comparables y evidencia real

Misma oferta SCQ–MAD, sufijo b7b45378, consulta OPO+SCQ/MAD10–17feb2027, sin selección y detalles cerrados; altura de viewport844px. Baseline capturado antes de modificar fuentes. Misma anchura de viewport; en1440 la sidebar reduce el ancho de tarjeta de1216 a936px. No se fuerza altura fija ni se trunca información.

| Viewport | Altura antes | Altura después | Variación |
|---|---|---|---|
| 320px | 856.63px | 777.06px | −9.29% |
| 375px | 807.94px | 709.19px | −12.22% |
| 768px | 705.72px | 656.63px | −6.96% |
| 1024px | 396.16px | 415.63px | +4.91% |
| 1440px | 396.16px | 415.63px | +4.91% |

Mejora de densidad móvil/intermedia; escritorio aumenta19.47px al mostrar nombres, alcance, impuestos y estado de selección. La sidebar deja tarjetas legibles; se conserva también plegable. No se afirma una reducción uniforme ni se compara la altura de toda la sección como si fuera la tarjeta.

Se conservan20PNG reales nuevos:3baseline y17finales; las11capturas del intento incompleto quedan solo en .local, sin sustituir evidencia histórica AIR-023/AIR-026.

| Estado | Evidencia |
|---|---|
| Antes | [375](../audits/assets/air-027/baseline-results-375.png), [768](../audits/assets/air-027/baseline-results-768.png), [1440](../audits/assets/air-027/baseline-results-1440.png) |
| Resultados después | [375](../audits/assets/air-027/verified/after-results-375.png), [768](../audits/assets/air-027/verified/after-results-768.png), [1440](../audits/assets/air-027/verified/after-results-1440.png) |
| Filtros móvil | [Cerrados](../audits/assets/air-027/verified/after-filters-closed-375.png), [abiertos](../audits/assets/air-027/verified/after-filters-open-375.png) |
| Selección y detalles | [Ida/vuelta seleccionada](../audits/assets/air-027/verified/after-roundtrip-selected-375.png), [detalles abiertos](../audits/assets/air-027/verified/after-details-375.png), [solo ida](../audits/assets/air-027/verified/after-oneway-1440.png) |
| Incertidumbre | [Precio desconocido](../audits/assets/air-027/verified/after-unknown-price-375.png), [cero](../audits/assets/air-027/verified/after-zero-price-375.png) |
| Estados | [Vacío](../audits/assets/air-027/verified/after-empty-375.png), [parcial](../audits/assets/air-027/verified/after-partial-375.png), [error](../audits/assets/air-027/verified/after-error-375.png) |
| Portada preservada | [375](../audits/assets/air-027/verified/after-home-375.png), [1440](../audits/assets/air-027/verified/after-home-1440.png) |
| Comparador preservado | [375](../audits/assets/air-027/verified/after-comparison-375.png), [1440](../audits/assets/air-027/verified/after-comparison-1440.png) |

### Pruebas y cobertura

| Comando en frontend salvo indicación | Resultado |
|---|---|
| `npm.cmd run typecheck` | 0, incluidas pruebas nuevas |
| `npm.cmd run lint` | 0, sin instalación |
| `npm.cmd test -- --reporter=dot` | 80 satisfactorias;1 integración opt-in omitida en suite ordinaria |
| `npm.cmd run build` | 0 |
| `node scripts/verify-demo.mjs` | 0;12HTTP reales,3endpoints,4criterios y estimaciones |
| `node scripts/verify-ui.mjs` | 0;1test UI/jsdom contra HTTP real, ejecutado aparte |
| `py -3.14 .local/air027/live_checks.py before` (raíz) | 0;baseline,5anchos,limpieza propia |
| `py -3.14 .local/air027/live_checks.py after-final` (raíz) | 0;integraciones y224comandos CLI finales satisfactorios, limpieza propia |

Pruebas sintéticas: ida/vuelta, días locales positivos/negativos/límite de mes/fecha inválida, duración acreditada distinta de horas locales, horarios desconocidos, null frente a cero, USD y alcance parcial, impuestos/caducidad/equipaje desconocidos, selección por ID/límite/teclado, observaciones, ocho criterios pendientes/aplicados, reset, error de precio sin moneda y details compacto. La suite previa cubre carga, errores sanitizados, vacío/parcial, múltiples orígenes, monedas/grupos incompatibles, selección oculta y persistente, máximo4, nueva consulta/dataset y comparación tardía cancelada.

HTTP real: catálogo/búsqueda/comparación, cuatro criterios y subtotal con estimaciones, ocho ofertas de ida en dos páginas, desconocido/cero, vacío14feb, parcial11/18feb y errores409/503. UI/jsdom es integración funcional, no evidencia visual.

Navegador real: ejemplo ida/vuelta multi-origen, filtro SCQ/aplicar/reset, edición sin solicitud adicional (contador1→1), selección nativa por Space, detalles por Enter, comparación2ofertas, ida12feb con ocho ofertas EUR/USD y null/cero, máximo4/liberación, selección persistente en página2 y reinicio al cambiar contexto; vacío/error/parcial existentes, sin mocks ni mutación DOM. Cinco medidas finales de resultados más18estados runtime, incluido comparador en320/375/768/1024/1440: sin overflow observado ni controles sin etiqueta; ninguna observación seleccionable. Security & QA revisó JSON y17PNG finales, sin bloqueadores o regresiones demostradas.

### Accesibilidad y límites

Foco real en summary/checkbox3px y separación4px; Enter/Space y apertura nativa comprobados. Etiquetas, orden DOM, anuncios de resultados y estados de selección conservados. Contraste sRGB de texto sobre fondos efectivos:970evaluaciones,34pares color/umbral distintos,0fallos y0no verificables; mínimo5.080:1 en la muestra. Cribado de targets pequeños D1/D2 revisado con espaciado: círculos24px sin intersección, distancia mínima26.55px a otra acción. No se exige que el checkbox gráfico aislado mida24px si su área asociada/espaciado acredita la excepción.

Axe4.12.1 en comparación ida/vuelta y página de ida:0violaciones y1comprobación incompleta en cada estado, sobre caracteres decorativos●/→. Se detectó y eliminó una etiqueta aria-label no permitida en div genérico; no se ignora como PASS. No se acredita conformidad WCAG completa, lector de pantalla, tabulación exhaustiva, otros navegadores/dispositivos o escenarios no ejecutados.

El primer recorrido se detuvo al intentar introducir una fecha con CLI fill: el valor DOM transitorio no se conservó en React y el envío volvió al10feb. Se guardó snapshot y limpieza; no se atribuyó a producto. El guion final usa teclado nativo sobre el segmento Día y verifica fechas antes/después de enviar. Fallos de pruebas nuevas corregidos: selector de evidencia duplicada delimitado al párrafo y tipo Element precisado como HTMLElement; sin debilitar assertions o modificar fixtures. La advertencia preexistente jsdom/React sobre search se conserva; el navegador real sí usa su semántica nativa.

### Preservación y cierre

Las ejecuciones locales usan Java ya compilado con perfil demo, DevTools restart desactivado y CORS temporal exacto127.0.0.1:5173; frontend y backend ligados a loopback. Sin cambios de backend/configuración/dependencias, recursos remotos, llamadas de proveedores o instalaciones. Agent-browser0.39.1 con sesión/namespace propios y allowlist loopback; salida CLI a archivos evita pipes heredados en Windows. Summary final confirma Browser closed y procesos8244/4100 detenidos; las ejecuciones anteriores también registran limpieza propia.

Skills aplicadas: task-planning, testing-and-review, documentation-sync y agent-browser con core oficial leído. Catálogos global/local/sistema descubiertos; modern-web-guidance permanece sin caché utilizable, ENOTCACHED histórico, sin nueva información: no reintentado ni aplicado. Sin security-audit integral. Agentes realmente utilizados: Frontend, Security & QA y Documentation; Orchestrator integró evidencia y verificaciones.

Cierre29/11/2026: `py -3.14 scripts/validate_repository.py` exit0,501destinos locales/24tareas/6roles/5skills; `git diff --check` exit0. Guard `.local/air027/verify_delivery.py` exit0:230archivos baseline,216protegidos intactos,20PNG nuevos y ningún patrón de credencial detectado en las rutas cambiadas; no es un escáner exhaustivo. Backend/REST/client/types/fixtures/deps/CI, informe y14PNG históricos AIR-023/AIR-026 preservados. QA independiente final conforme; transición En curso → En revisión → Hecha tras verificaciones/DoD. Seguimiento activo eliminado al concluir; archivo AIR-024 preservado. AIR-023/AIR-024 permanecen Bloqueadas y archivo recuperable AIR-024 conservado; AIR-022 aplazada. IMP-011 sigue propuesta independiente, sin iniciar. Sin commit/push o fase posterior.

## AIR-026 — sistema visual y página principal,28/11/2026

Implementación acotada en styles.css/App/SearchForm y dos tests de homepage; [DESIGN_SYSTEM](../architecture/DESIGN_SYSTEM.md) registra tokens, aliases, tipografía local, escalas, radios, foco, anchos/breakpoints y componentes reales. Marca/logotipo/eslogan conservados. Cabecera móvil compacta con tres enlaces y demo visible, hero de una columna, advertencia sin redundancias y formulario protagonista con modalidad al principio. Se mantienen controles nativos, orígenes alternativos, límites, fechas y payloads. No se añadieron selectores ficticios de moneda/viajeros ni recursos remotos.

### Evidencia real y accesibilidad acotada

Se inspeccionaron las cinco capturas históricas AIR-023 (anteriores a AIR-025). Frente a su cabecera móvil de aproximadamente166px y formulario fuera de844px, a375×844 la nueva cabecera mide102.25px; formulario comienza en436.64px y el primer radio termina en734.47px. Los primeros controles son visibles sin desplazar; no se fuerza todo el formulario al primer viewport. Se midieron320/375/768/1024/1440 en principal, resultados y comparación: sin overflow de documento en los15 estados medidos y sin controles sin etiqueta detectados. Enlaces de navegación44px y etiquetas de selección48px o más; la marca42.25px no implica fallo del mínimoAA de24px.

Teclado real: Tab por marca/navegación, Enter hacia Buscar y Tab al radio nativo con foco sólido3px; envío vacío enfoca resumen con tres errores y aria-invalid/describedby. Cargar ejemplo y buscar devuelve dos ofertas reales del proveedor demo; selección de ambas y comparación produce «Comparación completada en1 grupo compatible.» sin alertas, conservando AIR-025. No se usaron mocks o mutaciones DOM en navegador.

Contraste sRGB calculado:20 pares semánticos revisados por QA; texto/canvas12.611, secundario5.618, blanco/brand6.396, advertencia/canvas6.008. El ámbar definitivo#9A4708 corrige el contraste insuficiente del orientativo#B45309 sobre la superficie heredada de observaciones (4.353→5.552); borde secundario reutiliza#788B88 (3.591sobre blanco). Axe4.12.1 en principal y comparación:0violaciones,1comprobación incompleta en cada estado por símbolo decorativo; no conformidad WCAG completa, otros navegadores/estados no acreditados. No hay transiciones decorativas nuevas.

| Evidencia | Móvil | Escritorio |
|---|---|---|
| Antes, AIR-023 | [375 histórico](../audits/assets/air-023/home-375.png) | [Comparador histórico](../audits/assets/air-023/comparison-1440.png) |
| Página principal nueva | [375](../audits/assets/air-026/primary-375.png) | [1440](../audits/assets/air-026/primary-1440.png) |
| Formulario nuevo | [375](../audits/assets/air-026/form-top-375.png) | [1440](../audits/assets/air-026/form-top-1440.png) |
| Regresión resultados | [375](../audits/assets/air-026/results-375.png) | [1440](../audits/assets/air-026/results-1440.png) |
| Regresión comparación | [375](../audits/assets/air-026/comparison-375.png) | [1440](../audits/assets/air-026/comparison-1440.png) |

También se conserva [foco por teclado](../audits/assets/air-026/keyboard-focus.png). Capturas nuevas reales inspeccionadas, sin imágenes generadas. Cuatro intentos de captura de formulario recortados/parcialmente blancos se conservan solo en .local/air026/capture-attempts, no como prueba válida del formulario completo.

### Pruebas, herramientas y limpieza

| Comando | Resultado |
|---|---|
| `npm.cmd run typecheck` (frontend) | 0 |
| `npm.cmd run lint` (frontend) | 0 con permiso de herramienta; carga del binario nativo existente bloqueada en sandbox, sin reinstalar |
| `npm.cmd test -- --reporter=dot` | 70 satisfactorias,1 integración opt-in omitida en suite ordinaria |
| `npm.cmd run build` (frontend) | 0 |
| `node scripts/verify-demo.mjs` | 0;12 HTTP reales,3 endpoints y4 criterios |
| `node scripts/verify-ui.mjs` | 0;1 test UI/jsdom contra HTTP real, ejecutado aparte |

La advertencia preexistente jsdom/React sobre `<search>` se mantiene explícita: los tests verifican su etiqueta nativa y nombre del formulario sin añadir roles redundantes para silenciarla. Las dos regresiones nuevas cubren identidad/nav/transparencia/nombre accesible y modalidad/vuelta/validación/foco. No se debilitan las aserciones AIR-025.

Se preservaron fallos operativos anteriores: expiración de servidores durante aprobaciones, codificación CP1252 del lanzador y espera de pipes heredados en Windows (resueltos capturando salida CLI en archivos). El proceso demo sin origen CORS produjo403 ACCESS_DENIED y timeout de búsqueda: se confirmó en HTTP/DOM, no era regresión CSS. El lanzamiento final añade únicamente `--airwise.demo.cors.allowed-origins=http://127.0.0.1:5173` al proceso temporal ya previsto por el backend; sin editar configuración global/backend ni wildcard. Los intentos iniciales con directorio npm raíz incorrecto dieronENOENT y se repitieron en frontend. El harness final reúne arranque, integraciones, navegador y limpieza para evitar expiraciones entre aprobaciones.

Evidencias en .local/air026/live-run5: argv/salidas/15mediciones, snapshots/axe/integraciones/summary; la sesión air026-qa/namespaceair026 se cerró con Browser closed y los procesos propios18788/43380 constan detenidos. Los arranques anteriores registraron su limpieza o fueron interrumpidos por el coordinador; no se detuvieron procesos ajenos. No Docker, proveedores, pagos, instalaciones o nuevas dependencias.

Frontend implementó; QA hizo revisión independiente de contratos, tokens/contraste, cinco PNG históricos y overview real inicial; Documentation preparó DESIGN_SYSTEM. La última revisión ampliada del agente QA quedó interrumpida por límite de uso; Orchestrator revisó directamente JSON/PNG finales y completó integración, sin atribuir un dictamen independiente final no emitido.

Skills efectivas: task-planning/testing-and-review/documentation-sync y agent-browser con core instalado. modern-web-guidance se intentó offline «responsive search form», ENOTCACHED; no se aplicó una guía ni se instaló herramienta. Catálogos local/global/sistema contrastados; sin auditoría security-audit. AIR-023/AIR-024 Bloqueadas y sus archivos/evidencias preservados; AIR-022 aplazada. No commit/push ni tarea posterior.


### Verificación de cierre AIR-026

`py -3.14 scripts/validate_repository.py` exit0:470 destinos locales,23 tareas,6 roles y5 skills. `git diff --check` exit0. Guard propio `.local/air026/check_delivery.py` exit0:219 archivos de baseline revisados,211 protegidos intactos (incluyendo backend/REST/deps/CI, cambios AIR-025 previos, informe y5 capturas históricas); solo fuentes/documentos/evidencias autorizados afectados. Nueve PNG nuevos reales conservados. AIR-026 Hecha; AIR-023/AIR-024 Bloqueadas, AIR-022 aplazada. Revisiones acotadas, sin certificación global de accesibilidad. No se ejecutó commit, push o fase posterior.

## AIR-025 — concordancia de textos dinámicos,26/11/2026

Promoción expresa de IMP-009/AIR023-V01. Frontend implementó y probó; Security & QA revisó fuentes/tests de forma independiente, sin bloqueantes; Orchestrator integró, ejecutó checks completos y sincronizó documentos. No backend/Database/DevOps ni auditoría security-audit nuevos.

Causa: literal `alternativas` junto a `pagination.filteredCount` tanto en App como SearchResults. Se añade `plural(count,singular,multiple)` en la utilidad de formato existente: solo1 singular; cero/varios plural. Se conservan los números, `<strong>`, role=status/aria-atomic, resultado parcial, base y página independientes. Equivalentes corregidos y justificados: selección oculta y exclusiones con `(s)/(n)`, anuncio de grupos, unidades/ofertas/observaciones por fuente, verbo de truncado según visibles y sustantivo según total, conexiones y piezas. No se cambia «n de4 alternativas seleccionadas» (se refiere al total4), adulto fijo MVP, abreviaturas o formatos monetarios/fecha; no se demostró defecto equivalente en ellos. Sin dependencias o i18n completo.

Tests: cinco casos App y diez en dynamic-text.test.tsx, más una aserción previa actualizada. Incluyen cero/uno/varios, actualización dinámica, parcial singular, ocultas2→1→0, grupos1/2, página vacía con contador filtrado distinto de base, exclusiones/fuente, observaciones truncadas, conexiones/piezas y conservación de desconocidos por la guarda existente. QA no ejecutó suites duplicadas.

| Comando ejecutado | Resultado |
|---|---|
| `npm.cmd run typecheck` | exit0 |
| `npm.cmd run lint` | exit0 |
| `npm.cmd test -- --reporter=dot src/test/dynamic-text.test.tsx src/test/app.test.tsx` | Frontend:36 pruebas,2 archivos, exit0 |
| `npm.cmd test -- --reporter=dot` | Orchestrator:68 satisfactorias,1 integración opt-in omitida, exit0 |
| `npm.cmd run build` | exit0; Vite8.3.8,25 módulos |

Se mantiene una advertencia preexistente React/jsdom sobre la etiqueta HTML `<search>`; no acredita un fallo en navegador ni se cambia la semántica para silenciarla. No se ejecutó la integración opt-in: los cambios afectan presentación y tienen regresiones específicas con fixtures sintéticas, sin alterar el contrato o cliente HTTP.

### Revisión visual intentada y limpieza

agent-browser existente consultado con su skill/core, sin instalación. QA obtuvo socket no escribible y un reintento con permiso quedó abortado al interrumpir el coordinador la espera (no rechazo del usuario ni del auto-review). Orchestrator intentó dos navegaciones `air025-root` a127.0.0.1:5173: ERR_CONNECTION_REFUSED después de que los servidores demo alcanzaran su límite automático de300s. No hubo revisión visual válida ni capturas nuevas. Las comprobaciones RTL/jsdom anteriores no se presentan como E2E de navegador.

La demo real se inició con Java/classpath ya resuelto y Vite existente, bind loopback, perfil demo y entorno sin claves. No se recompiló ni modificó backend. Los dos intentos dejaron cleanup=true para sus procesos propios (6920/43548 y23492/3248). Sesiones temporales air025-root y air025-qa cerradas con confirmación `Browser closed`. Ningún proceso ajeno detenido. No Docker ni llamadas a proveedores.

### Skills, trazabilidad y pendientes

Descubiertos catálogos local/global/sistema; aplicadas task-planning, testing-and-review, documentation-sync y agent-browser. modern-web-guidance se consultó offline con «announce dynamic counts»: ENOTCACHED; no se descargó o instaló herramienta ni se aplicaron guías. graphify consultada: sin grafo y búsqueda puntual se utilizó rg, sin generar un pipeline. security-audit no corresponde al alcance y no se ejecutó.

AIR-023/AIR-024 siguen Bloqueadas. Seguimiento completo de AIR-024 archivado en `.local/air024/ACTIVE_TASK-ARCHIVED-20261126.md`, sin eliminar evidencias o planes. Evidencia AIR-025 bajo `.local/air025/`; informe histórico preservado como bloque anterior a su resolución. No commit/push o tarea posterior. Validación documental final y alcance se registran tras ejecutarlos; la limitación visual se mantiene explícita.


## AIR-024 — recuperación controlada25/11/2026, motor indisponible

**Estado vigente: AIR-024 y AIR-023 Bloqueadas.** La descarga de la imagen oficial está autorizada. Esta continuación ejecutó únicamente el diagnóstico solicitado y una operación de reinicio normal; no repitió auditoría, suites, navegador del producto o validadores Windows. El [informe canónico](../audits/AIR-023-PRODUCT-AUDIT.md) contiene los comandos, evidencias e interpretación detallados. Los apartados posteriores conservan sus fechas históricas, incluida la autorización que entonces estaba pendiente.

### Comprobaciones ejecutadas

Orchestrator ejecutó los scripts de DevOps revisados con Security & QA, con entorno explícito, pipe Docker local, plazos y salida acotados. Evidencia nueva en `.local/air024/recovery-20261125/`; no se sobrescriben los intentos anteriores.

| Consulta/operación | Exit | Resultado y límite |
|---|---:|---|
| `docker desktop status --format json` | 0 | stopped; no acredita causa ni disponibilidad del motor |
| `docker context ls --format …` | 0 | default/current en configuración scratch; no es inventario global del usuario ni contacto con contextos remotos |
| `docker version --format …` | 1 | Cliente29.9.3, servidor no disponible, `Docker Desktop is unable to start` |
| `docker info --format …` | 0 | Campos del servidor vacíos y mismo error en stderr; **no es PASS de salud** |
| `wsl --status` / `wsl --list --verbose` | 0 / 0 | Predeterminada docker-desktop; única distribución observada, Stopped, versión2 |
| Ayuda instalada `docker desktop restart --help` | 0 | Admite timeout; backend booleano inspeccionado sin rawsettings, valor no verificable |
| Único `docker desktop restart --timeout 30` | 1 | `Failed to start Docker Desktop`; `starting Docker Desktop: Docker Desktop terminated unexpectedly` |
| Status después / version después / info después | 1 / 1 / 1 | Status no recuperable con timeout8s; version/info: pipe dockerDesktopLinuxEngine no encontrado |

Las lecturas tenían límite8s/64KiB por stream; restart30s CLI/40s host y64KiB. La terminación inesperada es el resultado de esa operación, no una causa raíz demostrada. HOME/USERPROFILE/LOCALAPPDATA scratch y APPDATA no heredada son una limitación del sondeo operacional: no se ha probado equivalencia con el perfil habitual de Desktop ni que expliquen el fallo. Se conserva esta hipótesis sin atribuir causalidad a instalación, WSL, virtualización o Resource Saver. No se cambiará de backend o configuración para comprobarla sin el permiso necesario.

### Consolidación verificada26/11/2026

El26/11/2026, `py -3.14 .local/air024/recovery-20261125/verify_delivery.py` terminó0: 166 archivos de producto/configuración,43 artefactos estáticos,78 archivos de evidencia AIR-024 anterior, 17 cambios previos ajenos al alcance y5 archivos globales de la skill conservan sus SHA-256. El informe previo de67289 bytes aparece exactamente una vez como bloque continuo. Las22 rutas Git están dentro del alcance previo/autorizado;176 enlaces locales y39 anclas/referencias de línea válidos. UTF-8 y búsqueda acotada de patrones de credenciales/URLs autenticadas en los cinco documentos sin incidencias. `git -c core.fsmonitor=false diff --check --no-ext-diff --no-textconv` terminó0. Son verificaciones documentales/de preservación, no ejecución de los validadores oficiales ni auditoría nueva. Las operaciones Docker/WSL descritas son del25/11 y no se reejecutaron al consolidar el26/11.

### Resultado y alcance

No se completó una descarga, no se observó imagen ID/digest ni Node Linux y **ninguno de los dos CLI Linux se ejecutó**; sus exits son no disponibles. Los scripts globales y las entradas originales no se modifican. No hay contenedores propios nuevos que limpiar y no se hizo prune o borrado de objetos ajenos. Tampoco se acredita inventario global vacío con un motor inaccesible. El diagnóstico no produce hallazgos de seguridad de Airwise ni demuestra ausencia de vulnerabilidades.

Se usaron `security-audit` en guidance y las skills locales `task-planning`, `testing-and-review` y `documentation-sync`. DevOps preparó el procedimiento, Orchestrator lo ejecutó, QA supervisó e interpretó y Documentation consolidó el informe. No se instaló ninguna skill/herramienta ni se realizó una nueva auditoría integral.

El permiso de imagen continúa vigente, pero primero debe resolverse la disponibilidad del motor. No se repetirá el reinicio consumido sin autorización adicional. Cualquier reinstalación/reset/borrado o cambio de sistema sigue fuera del alcance; no se ha demostrado que sea necesario. Conservar `.local/ACTIVE_TASK.md`; no iniciar AIR-022 ni correcciones. La verificación final de documentación/integridad se registra separadamente y no sustituye los CLI oficiales.


## AIR-024 — diagnóstico acotado24/11/2026, resolución bloqueada

Estado vigente: **AIR-024 y AIR-023 Bloqueadas**. Se autorizó investigar alternativas existentes y ejecutar comprobaciones seguras, sin repetir la auditoría integral o suites del producto. Se aplicaron security-audit (lectura íntegra y guía de validación), task-planning, testing-and-review y documentation-sync. Delegaciones reales: security_qa principal, devops para entornos y documentation para el informe; Orchestrator integra y verifica. El [informe canónico](../audits/AIR-023-PRODUCT-AUDIT.md#air-024--diagnóstico-de-los-validadores-oficiales-24112026) conserva identidades SHA-256, comandos completos, resultados y límites; no hay versión semántica declarada verificable de la skill local.

### Resultados ejecutados y límites

- Security & QA invocó una vez cada CLI global intacto con Node24.21.0/win32/x64, entorno saneado y límite15s, sobre los JSON anteriores inmutables: `node <skill>/validate-findings.cjs <run-1>/findings.json` y `node <skill>/validate-coverage-ledger.cjs <run-1>/coverage-ledger.json`. Ambos exit1, stdout vacío y stderr respectivamente `Failed to read findings JSON: OS no-follow and nonblocking input protection is unavailable` y `Failed to read coverage ledger: OS no-follow and nonblocking input protection is unavailable`.
- El sondeo Node terminó0: O_NOFOLLOW/O_NONBLOCK no expuestas. Los guards preceden a la apertura de entradas. Findings sí cargó/comprobó el schema de la herramienta; no se alcanzó validación protegida de los JSON de auditoría. No hay PASS oficial, ni vulnerabilidad o error de permisos/contenido demostrados por estos exits. Launcher0 solo acredita captura correcta de los fallos.
- Docker local explícito `--host npipe:////./pipe/dockerDesktopLinuxEngine`: `version` exit0, cliente/servidor29.9.3 Linux/amd64; `image ls` e `image ls --all` exit0 y salida vacía. No hay imágenes locales; no se realiza pull/run.
- `wsl.exe --list --quiet` exit0: solo docker-desktop. `wsl.exe --distribution docker-desktop --exec /bin/sh -c 'command -v node; command -v nodejs; uname -s'` exit0: Linux sin rutas Node/nodejs en ese PATH. El helper anterior con quoting erróneo dio127; se conserva como error de instrumentación y no sustituye la consulta directa. Git Bash exit0 usa `/c/Program Files/nodejs/node`, plataforma win32.
- Los fallos iniciales de acceso del sandbox se conservaron por separado; las consultas posteriores con permiso demostraron las capacidades anteriores. No se deduce ausencia de herramientas de un permiso denegado.
- CI consultada solo en lectura: [run44603695231](https://github.com/emiliogf10/airwise/actions/runs/44603695231), HEAD39d1ff0c2e5f0dd0dd653f7bea7a9d38dbafed40, tres jobs completed/success anteriores. El YAML local contempla Ubuntu24.04/Node24.21.0/workflow_dispatch, pero no estos CLI/skill/inputs. No hubo dispatch, subida, modificación de workflow ni ejecución Linux nueva.

Estas son comprobaciones de diagnóstico ejecutadas; la validación integral de entradas queda **bloqueada**. No se confirmaron hallazgos nuevos en este alcance. Nueva revisión de producto, hunters, navegador, suites, proveedores y producción son **no aplicables** a esta petición; no se reetiquetan los resultados históricos como pruebas AIR-024. Un futuro PASS validaría el formato y coherencia implementados por los CLI, sin certificar exhaustividad ni ausencia de vulnerabilidades.

### Evidencia y siguiente paso

Evidencia nueva ignorada en `.local/air024/`: identidades, `security/windows-results.json`, `security/evidence.md`, diagnósticos DevOps, `wsl-direct-results.json` con exits individuales, `ci-readonly.json` y `delivery-check.json`. Permanecen separados de los43artefactos históricos. Las comprobaciones documentales/integridad del coordinador no sustituyen los CLI oficiales; no se vuelven a ejecutar tests/builds o el validador de repositorio en esta tarea.

Plan concreto revisado: `.local/air024/devops/PLAN-NODE-LINUX.md`, candidato `docker.io/library/node:24-bookworm-slim`, digest todavía no observado. Requiere autorización expresa para una descarga adicional; no se ha ejecutado. Propone fijar ID observado y montar solo dos CLI/schema/dos JSON readonly, red none, usuario1000, rootfs readonly, sin capabilities, no-new-privileges, límites de recursos/plazo/salida y retirada exclusiva de contenedores propios. Si un requisito falla, se conserva el bloqueo sin relajar controles. No se instala Node en la distribución interna de Docker.

Comprobación del coordinador: `py -3.14 .local/air024/verify_delivery.py` exit0; 166archivos de producto/configuración,43artefactos previos,17cambios anteriores ajenos al alcance y 5archivos globales de la herramienta intactos. Informe previo41903bytes presente exactamente una vez como bloque continuo;22rutas Git dentro del alcance previo/autorizado. Comprobados171enlaces locales y38anclas/líneas en los cinco documentos afectados; UTF-8 y búsqueda acotada de patrones de credenciales sin incidencias. `git -c core.fsmonitor=false diff --check --no-ext-diff --no-textconv` exit0. Son controles documentales/integridad, no validación oficial de los JSON ni certificación de seguridad.

Se conserva `.local/ACTIVE_TASK.md`. Pendientes: autorización de esa provisión, capacidades Linux verificadas, ambos CLI intactos exit0 y revisión de DoD para reconciliar AIR-024/AIR-023. No se inicia una tarea nueva ni una corrección del producto.


## AIR-023 — continuación integral21–24/11/2026, cierre bloqueado

El adjunto b64a9442 autoriza expresamente arrancar la demo local y ejecutar pruebas existentes, revisar navegador/visual/responsive/accesibilidad/funcionalidad/rendimiento y diagnosticar validadores. Se conserva íntegra la pasada de fuentes anterior y sus artefactos, sin repetirla ni modificar su estado histórico. Esa autorización permite las nuevas comprobaciones locales del producto; no rebaja el protocolo de seguridad ni autoriza código, tests nuevos, dependencias o infraestructura. Seguimiento y evidencias nuevas en `.local/air023/continuation-1/`.

Snapshot de inicio:166archivos de producto/configuración,16documentos previamente modificados o nuevos y43artefactos del run estático. El [informe canónico](../audits/AIR-023-PRODUCT-AUDIT.md) conserva el bloque histórico byte a byte y añade los resultados de esta continuación. AIR-023 queda **Bloqueada** por los dos CLI obligatorios, con la revisión local entregada; el cierre documental previo no equivale a auditoría integral terminada.

### Ejecuciones y evidencias de producto

| Comando / comprobación | Resultado ejecutado y límite |
|---|---|
| Wrapper offline `test`,21/11 | Código0;280tests/28clases,0fallos/errores/omitidos. Clases actualizadas, sin nueva compilación limpia o empaquetado |
| `npm run test`,21/11 | Código0;53pasadas/1omitida opt-in en jsdom/mocks. El caso opt-in se ejecuta aparte con HTTP real |
| `npm run typecheck`, `npm run lint`, `npm run build`, inventario npm | Código0; lint0avisos/errores, build25módulos,14dependencias directas presentes. Sin instalación o cambio de lockfile |
| Java demo/Vite locales | Arranque real8080/5173, loopback, perfil demo y DevTools JVM desactivado antes de main, CORS exacto5173; home/catálogo200. No paquete de producción |
| `npm run test:integration` / `test:integration:ui` | Códigos0; cliente12HTTP y React/jsdom1test/6HTTP, respectivamente. Son integración HTTP, sin navegador |
| Matriz HTTP directa |17respuestas y16invariantes conformes; helper inicial esperaba400 en tres validaciones que el contrato define422. Capturas correctas conservadas, revisión de oráculo aparte; no defecto de producto |
| Navegador22/11 | Chrome155/agent-browser0.39.1, sesión propia loopback: ida/vuelta, selección/comparación/estimaciones, ida8ofertas, filtros/orden/páginas/unknown0/USD, invalidación y teclado. CuatroPNG reales375/768/1440inspeccionados; sin overflow observado en estados medidos |
| Navegador24/11, coordinador | Acceso directo resuelto tras escalación pendiente del agente. Controles nativos para OPO→MAD solo ida:14feb vacío200,19feb parcial200,13feb fallo503. MutationObserver de solo lectura registra aria-busy false→true→false, mensajes y anuncios; no mocks/alteración de estado de aplicación |
| Accesibilidad | Axe4.12.1:0violaciones en inicio/comparación/validación, con contraste incompleto1/5/5nodos. Teclado/etiquetas/mensajes revisados parcialmente; no lector de pantalla, todos los contrastes o certificaciónWCAG2.2AA |
| Rendimiento | Build JS276218B, CSS13487B, HTML671B; gzip/Brotli teóricos separados de transferencia. PerformanceAPI muestra una navegación Vite dev, no CWV de campo/SLA/producción. Listas de ocho y páginas observadas, sin estrés/listas grandes |

No se repiten las suites al recuperar el24/11. Los intentos de helpers con COMSPEC/impresión cp1252 y la cancelación del escalado del agente se registran como incidencias de instrumentación. El coordinador obtuvo después acceso a la misma sesión y completó los estados pendientes; no se atribuye una denegación al usuario ni se afirma ejecución nueva del agente recuperado.

El nuevo hallazgo de texto **AIR023-V01** está sustentado por el DOM real y App.tsx82/SearchResults.tsx9: «1 alternativas» en contador y role=status con una oferta. Gravedad baja, prioridadP3, esfuerzo pequeño; IMP-009 es Propuesta, sin corrección aplicada. No es una vulnerabilidad ni un incumplimientoWCAG demostrado.

### Seguridad, conservación y cierre operativo

`check_validators.py --resume24` reejecutó los dos CLI confiables con entradas previas inmutables y entorno vacío allowlisted. Node24.21.0/win32 tiene O_NOFOLLOW/O_NONBLOCKnull; ambos código1 por `OS no-follow and nonblocking input protection is unavailable`. Resultado nuevo en `.local/air023/continuation-1/validators-resume-2026-11-24/results.json`, preservando el diagnóstico21/11 y todo run-1. WSLlist24 vuelve a mostrar solo docker-desktop; el sondeo NodePATHLinux sigue siendo del21/11, no se re-fecha. No hay runner Linux Node compatible acreditado, instalación, nuevo contenedor o modificación de guards. El PASS semántico anterior no sustituye los CLI. AIR-024 sigue PropuestaP1; no se inicia.

`agent-browser ... close` confirmó Browser closed el24/11. `py -3.14 .local/air023/continuation-1/cleanup_servers.py --stop` terminó0: ejecutable y nacimiento de PIDs33576Java/15200Vite coinciden con el registro original; se detuvieron con handles propios y ambos puertos quedaron libres. Archivo `server-cleanup.json`; no se mataron procesos ajenos ni se usó cierre global de sesiones de navegador.

Skills aplicadas: task-planning, testing-and-review, documentation-sync y agent-browser; security-audit solo diagnóstico de sus CLI. Modern-web-guidance se consultó en caché pero retrieve falló loggerEPERM, sin guías aplicadas/cambios de código; graphify se descubrió24/11 y no se activó para esta recuperación sin grafo previo. Backend, Frontend, QA y Documentation actuaron realmente, con recuperación de las dos últimas asignaciones pendientes; Root completó los casos finales y cleanup. El informe especifica las responsabilidades. No se instala skill o herramienta ni se ejecutan proveedores/producción/CI remota/commits/push.

Se conserva `.local/ACTIVE_TASK.md` para retomar el bloqueo. El siguiente paso propuesto es AIR-024; la auditoría integral no se declara Hecha ni libre de vulnerabilidades.

### Comprobación final de entrega,24/11

`py -3.14 .local/air023/continuation-1/verify_delivery.py` terminó0:166archivos protegidos idénticos,43artefactos estáticos previos idénticos,11documentos anteriores ajenos a la actualización idénticos y bloque histórico del informe byte a byte una sola vez. CincoPNG retenidos coinciden con sus originales;165enlaces y37anclas/líneas válidos, alcanceGit permitido y8080/5173cerrados. Resultado en `delivery-check.json` de la continuación. No es un escaneo general de secretos ni una certificación de seguridad.

`run_doc_checks.py` ejecutó el validador existente como `C:/Python314/python.exe -I -B -X utf8 scripts/validate_repository.py`, en hijo con entorno vacío allowlisted, sin credenciales de proveedor suministradas: código0/CORRECTO,437destinos locales,21tareas,6TOML,5skills y118archivos backend enumerados. La comprobación de secretos disponible tuvo0valores de proveedor; no se consultó el entorno personal. `git diff --check` también terminó0, con avisos informativos LF/CRLF. Logs/comandos completos en `repository-validation/`; se repite la comprobación de entrega al incorporar esta evidencia documental. Estos resultados no sustituyen los dos CLI oficiales que siguen fallando.

## Histórico de la entrega estática y fases anteriores

Evidencia desde el **2026-11-11**, actualizada durante la auditoría AIR-023 del **20–21/11/2026**. Cada apartado conserva su alcance, resultados y límites; las pruebas históricas no acreditan cambios nuevos. AIR-017 solo inspeccionó/diseñó y validó documentación. AIR-023 revisa fuentes sin ejecutar código del proyecto, PostgreSQL, proveedores o CI remota.

## AIR-023 — auditoría de seguridad de fuentes

La petición autoriza una auditoría delegada a `security_qa`, sin cambios de código ni implementación de correcciones. La revisión parte de HEAD `39d1ff0c2e5f0dd0dd653f7bea7a9d38dbafed40` y un árbol con 15 documentos AIR-017 previamente modificados o nuevos, que se conservan. El snapshot inicial contiene 166 archivos de producto, configuración, instrucciones y scripts. El resultado canónico es el [informe AIR-023](../audits/AIR-023-PRODUCT-AUDIT.md): entrega parcial de fuentes terminada, sin presentar como completa la ejecución estricta de la skill.

Se descubrieron las cinco skills locales (`task-planning`, `api-integration`, `database-migrations`, `testing-and-review`, `documentation-sync`) y las globales `agent-browser`, `aws-emulator`, `find-skills`, `modern-web-guidance`, `security-audit`. En el directorio de sistema se observaron `imagegen`, `openai-docs`, `skill-creator`, `skill-installer` y, solo en disco sin disponibilidad registrada en el catálogo actual, `create-statusline` y `review-agent`; presencia no equivale a disponibilidad. Las skills de plugins del catálogo no se requieren para esta revisión.

Se aplican prioritariamente `security-audit` y, para coordinar la entrega sin duplicar su procedimiento, `task-planning`, `testing-and-review` y `documentation-sync`. `api-integration` y `database-migrations` no se activan: no hay integración ni cambio de esquema autorizado. Las demás descubiertas tampoco se activan. Se leyó íntegramente `C:/Users/Emilio/.agents/skills/security-audit/SKILL.md`; no declara versión u origen remoto verificable. Su SHA-256 es `2A68AB5531DFCCEDAC2B054E0814F2B6517DAAE9887B3EE40AFCC5D8A7063C3A`.

El rol `security_qa` se invocó realmente mediante la herramienta de delegación, con las instrucciones de `.codex/agents/security-qa.toml`; la mera existencia del TOML no se usa como prueba de ejecución. El agente delegado es propietario exclusivo del informe y los artefactos internos; el coordinador conserva planificación, este registro y seguimiento. El 21/11 se reanudaron el mismo lead y sus revisores tras el límite de uso de la sesión anterior, conservando los cuatro reconocimientos iniciales.

### Restricciones y desviaciones metodológicas

- El código del proyecto no se ejecuta: no se han acreditado todos los controles OS que exige la skill (red aislada, entorno vacío permitido, fuentes/toolchain de solo lectura, escrituras solo en scratch y límites de recursos). No se ejecutan Maven, npm, pruebas, navegador, escáneres ni `scripts/validate_repository.py`. Los resultados históricos siguen siendo históricos.
- El coordinador seleccionó `.local/air023/security-audit/run-1`, verificado como ignorado por Git, para los artefactos internos. El usuario eligió expresamente la ruta del informe final, pero no ese directorio interno. Esta adaptación a la restricción de workspace se declara como desviación respecto a la salida externa por defecto de la skill.
- La CLI oficial `validate-coverage-ledger.cjs` devuelve código 1 en Windows: `OS no-follow and nonblocking input protection is unavailable`. No se modifican sus protecciones. La validación semántica mediante funciones exportadas es complementaria y no equivale a una CLI satisfactoria; el bloqueo impide declarar completo el procedimiento estricto de la skill.
- No se promueven artefactos generados por el proyecto ni se simulan APIs de promoción segura no disponibles. No hay servicios de producción, pruebas ofensivas externas, instalaciones, cambios de seguridad ni llamadas a proveedores, incluidos endpoints de cuenta.

### Cobertura, resultados y cierre permitido

El agente personalizado `security_qa` coordinó cuatro reconocimientos, seis hunters y tres críticos independientes: 13 agentes hijos distintos y dos followups de reanudación. La primera onda cubrió 26 unidades; su crítico detectó dos huecos de mapa, buffering/cardinalidad y alcance de listeners/gestión, sin afirmar vulnerabilidades. Dos hunters nuevos cubrieron esas unidades; un crítico posterior y un final-clean distinto cerraron sin huecos ni reasignaciones.

El ledger final enumera 28 unidades cubiertas exclusivamente por fuente y 39 checks, con 151 archivos y tres árboles de búsqueda referenciados. Hay cero candidatos y cero registros confirmados, needs_validation o rechazados; las fases de validación y verificación de registros fueron conjuntos vacíos, sin fingir verificadores de hallazgos. No se declararon severidades ni se abrieron tareas correctivas sin un hallazgo fundamentado. Los riesgos futuros y las recomendaciones de validación/endurecimiento quedan separados en el informe; AIR-022 sigue Propuesta.

Las dos CLI oficiales se ejecutaron y devolvieron código 1 por la misma protección no disponible en Windows. Las funciones puras exportadas comprobaron nuestros JSON con PASS semántico, 28 unidades/0 registros/0 errores; no se interpreta como PASS de las CLI. Metadata y artefactos conservan `run_status: incomplete` y `incomplete_reason: mandatory_validator_cli_unavailable_windows`. Se entregan internamente REPORT, FINDINGS-DETAIL y NEEDS-VALIDATION, además del informe permanente; no había ledger previo compatible.

El coordinador leyó íntegramente el informe y contrastó los registros de cobertura, crítica y validación. `py -3.14 .local/air023/verify_delivery.py`, comprobador propio del coordinador que no importa código del repositorio, terminó con código 0: 166 hashes de producto/configuración intactos, alcance de cambios permitido, enlaces/anclas/líneas de fuentes y patrones acotados de secretos en los documentos cambiados comprobados. De los 15 documentos AIR-017 previos, 11 permanecen idénticos; las otras cuatro rutas de planificación/validación conservan su contenido anterior y reciben la actualización AIR-023. También cotejó 28 unidades/39 checks/151 archivos/3 árboles, cero registros, crítica final limpia y el bloqueo de ambas CLI, sin ocultarlo como éxito. Resultado retenido en `.local/air023/delivery-check.json`; los artefactos ignorados no son requisitos para leer el informe en un clon.

`git -c core.fsmonitor=false --no-optional-locks diff --no-ext-diff --no-textconv --check` terminó con código 0. Tras sincronizar la documentación se repitieron el helper y diff-check, ambos con código 0: 140 enlaces y 31 anclas/líneas válidos, conservando las demás métricas de integridad y cobertura. `git check-ignore` confirmó la exclusión del resultado propio y los artefactos del run. Los chequeos propios son estáticos y no constituyen pruebas del producto ni un escaneo exhaustivo de secretos, historial o CVE. La consulta pública de un aviso de Vite está delimitada y enlazada en el informe, sin extrapolar un certificado para todas las dependencias.

AIR-023 se cierra únicamente como **entrega de la revisión parcial permitida**, tras En curso → En revisión → Hecha y verificación documental/integridad. El protocolo estricto de la skill permanece incompleto por el bloqueo descrito; no se afirma que Airwise esté libre de vulnerabilidades. No se ejecutaron el proyecto, pruebas dinámicas, proveedores, producción o CI remota ni se autorizaron instalaciones, correcciones, commits o push.

## AIR-017 — diseño de persistencia y recuperación completado

El adjunto156182bd autoriza exclusivamente análisis/diseño/documentación y validaciones estáticas. Inicio limpio, HEAD39d1ff0(AIR-021); AIR-017 Pendiente con AIR-010/011/016 Hechas. Se revisaron también AIR-019/021, código real y política; snapshot166archivos protegidos antes de editar. El usuario informa CI satisfactoria en GitHub en el adjunto: se conserva como declaración de contexto, sin atribuir una nueva ejecución/inspección remota a esta entrega ni reescribir la evidencia histórica AIR-020.

### Decisión y entrega revisable

[PERSISTENCE_STRATEGY](../architecture/PERSISTENCE_STRATEGY.md) es la fuente del modelo/protocolo; [ADR-0009](../decisions/0009-progressive-persistence.md) registra la decisión A demo sin BD/ledger activo, B real con una instancia necesita durabilidad, C real multiproceso necesita el mismo almacén autoritativo compartido. PostgreSQL se recomienda para el futuro ledger, condicionado a autorización y compatibilidad/operación; no se elige versión de servidor ni se afirma alojamiento gratuito. Demo, cuentas/historial y núcleo sintético mantienen sus límites.

Modelo conceptual de cuatro agrupaciones: ledger_scope, budget_bucket, flow_reservation y dispatch_attempt. Se propone guard transaccional global, READ COMMITTED y JDBC/transacciones explícitas, sin red dentro de la transacción. Pasos RESERVED precreados y arm condicional durable; idempotencia/identidad/huella/generación, ventanas, partidas contables disjuntas y recuperación conservadora. Commit incierto o restore no autorizan reenvío/liberación; fencing SQL no controla HTTP externo. Las19pruebas futuras en [TESTING_STRATEGY](TESTING_STRATEGY.md) están pendientes. AIR-022 se crea como **Propuesta**, sin iniciar instalación, SQL, migración, Java o infraestructura.

### Inspección, coordinación y fuentes

Lectura real de POM Java21/Boot4.1.2 y15dependencias, cinco clases de admisión y cuatro de pruebas. Backend contrastó árbol de AIR-011 y JAR existentes: spring-jdbc/spring-tx7.0.10, JdbcTemplate/JdbcClient/TransactionTemplate y JPA presentes; no se añadió ni resolvió una dependencia nueva. El handle actual por identidad, monitor JVM, Clock local y scopes bloqueados impiden afirmar un adaptador SQL intercambiable. confirm sintético no verifica recibos externos;42tests/280regresión son históricos del19/11, no tests durables.

Delegación real: `air017_database` redactó únicamente el canónico y entregó su propiedad a Root para integrar precisiones; `air017_backend` inspeccionó contratos/dependencias en lectura; `air017_qa` revisó escenarios/matriz/diseño; `air017_devops` revisó operación/restauración/roles/coste. `air017_documentation` revisó coherencia y editó solo README, guía e inventario; Root integró el resto. Sin escritores simultáneos ni delegaciones simuladas. Documentation comprobó85enlaces/anclas de sus tres rutas y detectó una referencia anterior a AIR-017 en MODULES, actualizada retrospectivamente por Root.

QA y Root precisaron autoridad de pasos RESERVED antes del arm, particiones sin doble conteo, control positivo de crédito0 con cargo de intento, nueva admisión por reintento, ARMED durable distinto de STARTED sintético y autorización/auditoría de conciliación. Relectura QA final conforme, sin bloqueos abiertos de diseño. DevOps confirmó cierre externo de egreso antes de restore/clones, primario, límites WAL/HA/fencing y costes no acreditados. No se prometen exactamente-un-envío, RPO cero o recuperación implementada.

Fuentes públicas oficiales consultadas20/11/2026: PostgreSQL18 sobre locks/aislamiento/restricciones/WAL/backup/tiempo; Spring7.0 JDBC/transacciones y Flyway tratamiento de migraciones, registradas en el canónico. DevOps contrastó también documentación PostgreSQL current(19), sin seleccionar ese servidor. Las inferencias del protocolo son decisiones de Airwise; ninguna página acredita ensayos del proyecto. No se consultaron condiciones privadas, saldos o endpoints de proveedor.

### Comprobaciones documentales

| Comando / comprobación | Resultado y límite |
|---|---|
| Lecturas UTF-8/rg, POM, fuentes/tests, árbol/JAR locales | Ejecutadas; contratos y dependencias identificados sin modificar código, compilar o instalar |
| Revisión Database/Backend/QA/DevOps | Ejecutada en diseño/lectura; conforme tras integrar precisiones, sin nuevas pruebas durables |
| `py -3.14 scripts/validate_repository.py` | Código0;378destinos locales,19tareas, seis TOML y cinco skills comprobados, sin validar PostgreSQL o permisos externos |
| `py -3.14 .local/air017/verify_scope.py` | Código0;166hashes protegidos idénticos,15rutas Markdown autorizadas; seguridad/UTF-8/whitespace sin hallazgos, sin SQL ejecutable en documentos nuevos. No es escáner general de secretos |
| `git diff --check` | Código0; avisos informativos LF/CRLF; helper complementa whitespace de archivos nuevos |

Database ejecutó un chequeo local de nueve destinos de su canónico inicial, UTF-8/espacios y ausencia de patrones SQL, todos correctos; DevOps diff-check específico0 con límite declarado para untracked. El cierre global posterior incluye nuevos archivos y cambios integrados. No se atribuyen esos checks a una suite de producto.

Skills descubiertas en catálogo de sesión y disco local/global/sistema: cinco locales; globales agent-browser/aws-emulator/find-skills/modern-web-guidance/security-audit; sistema y paquetes del catálogo. create-statusline/review-agent encontrados en disco no equivalen a registrados. Aplicadas task-planning, database-migrations, testing-and-review y documentation-sync, cada una para alcance, integridad/transacciones futuras, matriz/revisión y trazabilidad. No se usaron migraciones ejecutadas ni auditoría integral; no se instalaron skills. Pages no corresponde a esta documentación Markdown explícitamente dentro del repositorio.

Límites: no servidor PostgreSQL, pruebas JDBC/PG, SQL/DDL, Flyway, entidades/repositorios, Java/tests nuevos, herramientas, contenedores o configuración global. No se repite Maven/npm porque no cambia comportamiento; no HTTP real, cuenta, credenciales, pagos, deploy, commit/push o implementación posterior. Operación/versión/retención/roles/parámetros y evidencia externa deben acreditarse antes de AIR-022/habilitación. Las decisiones esenciales del diseño están tomadas; los parámetros y ensayos pendientes pertenecen a implementación/operación futuras, no son garantías ya probadas.

DoD documental satisfecha tras Pendiente → En curso → En revisión → Hecha, con revisiones y comprobaciones ejecutadas. Se conservan antecedentes de ADR-0004/0008 y código/CI íntegros. Al finalizar se retira solo el checkpoint, conservando logs locales y AIR-022 como Propuesta sin iniciar.

## AIR-021 — núcleo de admisión sintético completado

El adjuntoefd878ab autoriza promover IMP-008 e implementar núcleo Java con dobles sin transporte, dependencias nuevas o persistencia. Se creó AIR-021 con dependencias AIR-012/016/019 y vínculo futuro AIR-017; se conservan11documentos previos AIR-019 pendientes de commit. Snapshot157archivos previos protegido antes de añadir código; Orchestrator coordinó y mantuvo checkpoint recuperable durante la ejecución.

Contrato de [PROVIDER_ADMISSION](../architecture/PROVIDER_ADMISSION.md) y [ADR-0008](../decisions/0008-synthetic-admission-ledger.md) implementado para simulación: AdmissionModel, FlowEstimator, AdmissionLedger, InMemoryAdmissionLedger y AdmissionService; cuatro clases de tests nuevas. Reserva del máximo flujo, ámbitos operación/proveedor/cuenta, reloj y evidencia explícitos, estados RESERVED/STARTED/UNCERTAIN/CONFIRMED/CANCELLED. No hay callback/HTTP/wiring o credenciales. La afirmación de consumo fiable de `confirm` pertenece al llamante sintético y no valida una prueba de proveedor.

### Comprobaciones ejecutadas

Los comandos siguientes usan el Wrapper existente con `-o -B -ntp`, repositorio/MAVEN_USER_HOME de AIR-011 dentro del workspace y propiedad de logger que evita contraseña temporal del contexto original. El helper retira variables de proveedores/opciones externas Java/Maven/Spring solo del hijo y sanitiza logs. No se descarga nada ni se cambian ajustes globales.

| Comando / comprobación | Resultado y alcance |
|---|---|
| `py -3.14 .local/air021/run_maven.py compile clean compile` | Código 0 / BUILD SUCCESS,79fuentes Java21. Compilación inicial; la regresión limpia recompiló el estado final |
| `py -3.14 .local/air021/run_maven.py admission-tests -Dtest=AdmissionTests,AdmissionFailureTests,FlowEstimatorTests,AdmissionIsolationTests test` | Código 0,42tests nuevos:30admisión/6fallos/5estimación/1aislamiento;0fallos/errores/omitidas |
| `py -3.14 .local/air021/run_maven.py full-tests clean test` | Código 0 / BUILD SUCCESS,280tests en28clases,0fallos/errores/omitidas;79main y29test compiladas. Regresión incluye los238tests anteriores;50,072s |
| Regresión de concurrencia del reloj | Muestreo/operación/cierre bajo el mismo monitor compartido; dos servicios con latches no invierten muestras fiables ni provocan cierre falso. Incluida en las suites anteriores |
| Última cuota y cancelación/inicio | Carreras con latches prueban una sola autorización por unidad en operación/proveedor/cuenta y exclusión entre cancelación e inicio. El marcador sintético aparece solo después de start permitido; no se ejecuta transporte |
| Aislamiento y fallos | Bytecode del paquete principal revisado por test para referencias red/procesos/Spring/JPA/SQL/demo/Search; fallos antes reserva/después inicio/durante conciliación, cierre fallido, handles ajenos y scopes no soportados cubiertos. No prueba aislamiento egress del SO ni recuperación real |
| `py -3.14 scripts/validate_repository.py` | Código 0;327destinos locales,18tareas, seis TOML, cinco skills y estructura comprobados. Histórico fase1 informativo; no implica modificaciones nuevas a su base |
| `py -3.14 .local/air021/verify_scope.py` | Código 0;157archivos previos intactos y9Java añadidos solo en admission main/test. Escaneo dirigido de claves disponibles en entorno, URLs autenticadas, claves privadas y whitespace sin hallazgos; imports/API de transporte en main sin hallazgos |
| `git diff --check` | Código 0; solo avisos informativos LF/CRLF. Comprobación adicional del helper incluye archivos nuevos aún no versionados |

El primer escáner local confundió la lista de dependencias prohibidas del test de aislamiento con uso de esas APIs. Se corrigió solo el helper ignorado para revisar main y dejar al test/QA la comprobación de referencias compiladas. No se quitó un test ni se modificó producto para ocultar un fallo. Maven no tuvo ejecuciones fallidas en esta tarea. Evidencias ignoradas: `.local/air021/*-result.json`, logs y snapshot previos; este registro conserva resultados sin depender de ellos para entender el alcance.

### Revisiones y procedimientos

Delegación real selectiva: `air021_backend` poseyó solo cinco fuentes/cuatro tests nuevos; `air021_database` evaluó durabilidad sin escrituras; `air021_devops` revisó topología/imports/wiring en lectura; `air021_qa` revisó código/tests/guía; `air021_docs` editó únicamente README, guía de desarrollo e inventario. Root integró contratos/decisiones, resto de documentos, backlog y verificaciones. Ningún escritor simultáneo sobre las mismas rutas.

Database fue favorable solo a simulación con la misma instancia; dos ledgers no coordinan incluso en una JVM. DevOps confirmó que scope es declarado, sin detectar réplicas/despliegue ni proteger HA. QA encontró una incidencia funcional media: muestrear reloj antes del monitor podía cerrar falsamente el ledger por scheduling; Backend corrigió y añadió regresión. Relectura final QA favorable sin hallazgos abiertos, condicionada a ejecución luego satisfecha por Orchestrator. No se atribuyen Maven o tests ejecutados a revisores. Documentation preservó AIR-019 y verificó67enlaces de sus tres documentos antes del cierre global.

Descubiertos catálogo de sesión y skills en disco local/global/sistema; cinco locales disponibles, `review-agent` en disco sin registro inferido. Aplicadas `task-planning`, `api-integration`, `testing-and-review` y `documentation-sync`, con cometidos separados de alcance/límites/revisión/documentación. Database utilizó `database-migrations` solo como evaluación de necesidad, sin esquema; QA consultó guidance acotada `security-audit`, sin auditoría integral. No se instalaron skills, dependencias ni herramientas globales.

### Límites y cierre

Garantías demostradas únicamente dentro del ledger sintético compartido: estimación acotada, cero euros conocido, reserva completa, autorización única ordenada, topes/ventanas y retención de incertidumbre. No hay durabilidad, recuperación de crash/reinicio, fencing/exclusión multiproceso, coordinación de ledgers independientes, transporte, recibo externo fiable ni tasas minuto/hora. Los scopes real/reinicio/multiproceso/múltiples ledgers se deniegan; no detectan un llamante que declare falsamente topología o uso. Deuda comercial lifetime deliberadamente conservadora, sin reposición real automática.

La base previa (incluidos POM, Wrapper,109archivosbackend,31frontend y CI) conserva hashes; se añaden9Java sin modificar clases/tests previos. La documentación AIR-019 que estaba sin commit se integra sin revertirla. Sin APIs, claves, pagos, frontend/endpoints, tablas/JPA/Flyway, despliegues, commits o push. No se repiten pruebas frontend/navegador ni CI remota porque no cambiaron; las evidencias históricas conservan sus límites.

AIR-021 satisface DoD tras En curso → En revisión → Hecha, con contrato/ADR, revisiones, compilación, tests específicos, regresión y comprobaciones documentales. El checkpoint se retira solo al terminar la comprobación final; logs locales se conservan. Siguiente decisión recomendada AIR-017: almacenamiento mínimo compartido, recuperación, conciliación y tests de crash antes de uso real; no se inicia ahora ni resuelve permisos AIR-019.

## AIR-019 — ampliación según adjunto detallado, 19/11/2026

El adjunto76142507 pide exclusivamente investigación/documentación de viabilidad legal/técnica/económica del portfolio público0€, sin modificar producción/tests ni instalar dependencias. Se reabre AIR-019 preservando el informe y cierre anteriores. Inicio limpio, HEADca3f736 (AIR-020); sin checkpoint anterior. Se registra seguimiento nuevo y snapshot157archivos protegidos antes de editar documentación.

### Entrega y revisión

- [PROVIDER_ASSESSMENT](../api/PROVIDER_ASSESSMENT.md): clasificación global PENDIENTE DE ACLARACIÓN de ambos; usos previstos, prohibidos y no aclarados; matriz de11capacidades con PoC/documentación/contrato separados; tabla de consumo por1/3orígenes y fases; Q-S3 sobre sobrecuota Free sin acreditar. Registro de18URLs oficiales conserva fecha/ámbito de la revisión anterior.
- Política/ADR-0007: topes diarios/mensuales por operación y agregados de cuenta0por defecto, ventanas propias UTC frente a ciclo comercial, saldo vigente, reservas atómicas/durables, concurrencia, crash/fallo de registro y deuda incierta. Intentos HTTP enviados no se devuelven al conciliar crédito comercial; coste desconocido cierra admisión. Custodia de claves externa/backend, sin llamadas reales en tests/CI/UI y sin fallback silencioso. **Todo es diseño, no control implementado.**
- Inspección de interfaces FlightProvider, ProviderCapabilities, ProviderSearchRequest, ProviderResult y modelos/servicio demo: puerto1origen, consulta1–3, requiredUnits lógicas, DemoSearchService exclusivamente DEMO sin red/credenciales. No hay coordinador genérico real ni adaptadores/instancias de capacidades comerciales habilitables mediante un flag.
- Propuesta IMP-008 en mejoras: núcleo de admisión con dobles sintéticos, previa autorización de alcance/durabilidad y AIR-017 cuando corresponda. No se promueve a tarea AIR aprobada ni se implementa almacenamiento/adaptador.

Delegación real selectiva: `air019_addendum_backend` analizó contratos y estimación de consumo en solo lectura; `air019_addendum_sources` (Documentation) contrastó públicamente fuentes y trazabilidad; `air019_addendum_qa` (Security & QA) identificó seis huecos documentales y revisó su resolución sin bloqueos. Root fue único escritor e integró evaluación, política, ADR, arquitectura, evidencia, README y planificación. No se necesitó DevOps; diseño de concurrencia/presupuesto cubierto por coordinador y QA.

Documentation revalidó páginas públicas oficiales de requisitos, datos, límites, FAQ, oferta y términos Travelpayouts, así como Pricing, Flights y Terms/Privacy SerpApi. Precisiones: adhesión por defecto contemplada en T8§3.2 no prueba cuenta efectiva; expiración de origen no es retención local; renovación anticipada publicada no acredita mecanismo particular de sobrecuota Free. Se conservan referencias previas del mismo19/11/2026 y sus límites. La FAQ SerpApi siguió sin cuerpo utilizable; no se atribuye contenido no recuperado ni se accedió al panel privado de Aviasales.

QA confirmó resolución de topes compartidos, fallo de ledger/crash, ventanas/saldo vigente, separación intento/crédito, secretos/tests/CI y clasificación documental frente a operación real. Su inspección estática del workflow no demuestra egress bloqueado. Backend no revalidó web; QA no emitió dictamen jurídico ni volvió a consultar términos. No se atribuyen a esos agentes ejecuciones inexistentes.

### Comprobaciones y límites

| Comando / comprobación | Resultado y alcance |
|---|---|
| Lecturas UTF-8, `rg` e inspección de interfaces | Ejecutadas; capacidades y restricciones contrastadas con código, sin modificarlo ni compilar |
| `py -3.14 scripts/validate_repository.py` | Código0;299destinos locales,17tareas, seis TOML y cinco skills comprobados, seguridad acotada y estructura válidas; no verifica permisos externos |
| `py -3.14 .local/air019-addendum/verify_scope.py` | Código0;157SHA-256 idénticos:109backend/31frontend/5skills/7Codex/1script/4GitHub, incluida CI. Solo documentación autorizada modificada; sin valores de claves del entorno, URLs autenticadas, marcadores de claves privadas o whitespace final encontrados en alcance. No escáner general de secretos |
| `git diff --check` | Código0; sin errores; avisos informativos LF/CRLF sin cambiar configuración |
| Revisión independiente QA | Conformidad acotada sin bloqueos tras integrar seis precisiones de diseño; clasificación, retención/terceros y cero consumo permanecen explícitos |

Skills descubiertas en catálogo de sesión y disco local/global/sistema: cinco locales, globales y de artefactos disponibles; `review-agent` solo en disco no equivale a registrado. Aplicadas `task-planning`, `api-integration`, `testing-and-review` y `documentation-sync`; QA consultó además guidance acotada de `security-audit`, sin auditoría integral. Las locales se eligieron por concretar fases del procedimiento Airwise sin duplicarlas; no pertinentes UI, migraciones o instalación. No se instalaron skills ni dependencias ni se alteraron agentes/configuración global.

**Cero consultas autenticadas, endpoints de vuelos/cuenta/saldo/archivo/continuación, contactos externos o gasto.** No Maven/npm/tests de producto en esta ampliación documental, ni CI remota, commits/push o implementación posterior. El código demo y workflow AIR-020 permanecen intactos. Derechos concretos, cuota/configuración de cuenta y reglas privadas de programa pendientes: el informe satisface la petición al exponerlas, sin considerarlas resueltas. Tras revisión y comprobaciones finales, AIR-019 vuelve En revisión → Hecha para este alcance; el checkpoint se retira al finalizar, conservando evidencia permanente y logs locales.

## AIR-020 — workflow de CI local preparado y verificado

La petición «Prosigue con AIR-020» autoriza preparar la automatización mínima de componentes existentes admitida por la tarea. Dependencias AIR-011/016/018 Hechas; workspace limpio al inicio (HEAD47000c9). Se crea [ci.yml](../../.github/workflows/ci.yml) y la [guía CI](CI.md), con tres jobs independientes y acciones oficiales fijadas por SHA. No se modifican aplicación, POM, Wrapper, dependencias o configuración de producto.

### Ejecuciones locales — 19/11/2026

| Comando / comprobación | Resultado y alcance |
|---|---|
| `mvnw.cmd -o --batch-mode --no-transfer-progress -Dmaven.repo.local=<cache-workspace> -Dlogging.level.org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration=ERROR clean test` | Código 0 / BUILD SUCCESS; 238 pruebas, 0 fallos, 0 errores, 0 omitidas. Temurin21.0.12+8/Maven3.10.0 y caché existente; incluye HTTP local y no empaqueta JAR |
| Supresión de contraseña temporal | `backend-result.json` registra `generatedPasswordPresentBeforeSanitization:false`; el argumento de logger llegó al test. No se alteró su comportamiento de autenticación ni backend |
| `npm ci --offline --no-audit --no-fund` | Código1 / ENOTCACHED para un tarball; caché insuficiente, no instalación satisfactoria. También se observó falta de permiso para log en caché npm externa; no se cambió configuración global |
| `npm ci --no-audit --no-fund --cache <workspace>/.local/air020/npm-cache` | Reintento con descarga expresamente autorizado mediante escalación; código0,100paquetes instalados. package.json y package-lock idénticos. No se ejecutó la actualización global sugerida por npm |
| `npm run typecheck` / `npm run lint` | Ambos código0; sin advertencias |
| `npm test` | Código0;53 pruebas pasadas y1omitida intencionadamente por integración local opt-in. No servidor Vite/backend separado ni navegador en este job |
| `npm run build` | Código0;25módulos, JS276,21kB/CSS13,48kB. Primera captura local falló al imprimir el carácter de éxito por cp1252; corregida solo la codificación del helper ignorado y repetido el build con resultado registrado. Sin cambios de producto |
| `java --class-path .local/air011/repository/org/yaml/snakeyaml/2.6/snakeyaml-2.6.jar .local/air020/ValidateCi.java` | Código0; parser YAML seguro con claves duplicadas rechazadas:3jobs,6usos de acciones fijadas,7comandos; assertions de eventos/permisos/topes/credenciales/política satisfactorias. No schema completo de GitHub ni ejecución del runner |
| `py -3.14 scripts/validate_repository.py` | Código0; seis TOML, cinco skills,290destinos locales y17tareas, seguridad acotada y directorios comprobados. Contraste histórico fase1 informativo, separado del snapshot AIR-020 |
| `py -3.14 .local/air020/verify_scope.py` | Código0;152 archivos backend/frontend/skills/Codex idénticos al inicio, validador original sin cambios y cambios limitados a workflow/documentación. Sin valores de claves del entorno, URLs autenticadas, marcadores de claves privadas o espacios finales encontrados en el alcance revisado; no escáner general de secretos |
| `git diff --check` | Código0; sin errores de whitespace, solo avisos informativos LF/CRLF |

Los helpers/logs se conservan ignorados en `.local/air020/`; el informe permanente no necesita esos archivos para entender los resultados. Los hijos de verificación se ejecutaron sin variables de proveedores ni opciones externas Java/Maven/Spring/Node. No se imprimió el entorno completo ni valores de credenciales. Se reutilizó SnakeYAML disponible en caché, sin instalar validador o herramientas globales. No se repiten tests de negocio después de los últimos cambios exclusivamente documentales.

### Revisión, coordinación y límites

Orchestrator posee workflow y documentación. Delegación real selectiva en `air020_devops_review` (DevOps), exclusivamente lectura: comprobó documentación oficial, SHA de las cuatro acciones, sintaxis de versiones, propiedades Surefire, permisos y política de ejecución. Dio conformidad estática acotada sin bloqueos; se corrigió una frase que podía sugerir precedencia entre jobs que realmente son paralelos. No se atribuyen al revisor los tests del coordinador.

Descubiertas cinco skills locales, catálogo global/sistema y paquetes del catálogo; `review-agent` en disco no demuestra registro en sesión. Aplicadas `task-planning`, `testing-and-review` y `documentation-sync`: alcance/coordinación, comprobación de comandos/política y sincronización, respectivamente. No pertinentes UI, APIs, migraciones o artefactos; no se instalaron skills ni cambiaron agentes/configuración global.

**Pendiente:** primera ejecución real de GitHub, instalación de distribuciones fijadas en Linux y resolución Maven desde clon limpio. Los comandos locales usan Windows/caché Maven preexistente; el workflow invoca Bash y descargará herramientas/dependencias. Se declara Python3.14.7/Node24.21.0/Java21.0.12+8, pero no se acredita que esos assets estén resueltos en runner Linux. No se ha registrado/activado el workflow remotamente, configurado protección de ramas o verificado saldo de Actions.

La guía exige comprobar visibilidad, plan/cuota y controles de gasto antes de activarlo. Timeouts/concurrencia no garantizan coste0€. Sin secretos de proveedores, llamadas API, pagos, contenedores, despliegue, commits o push. Las integraciones frontend opt-in, revisión visual, persistencia, TLS/HTTP2 y empaquetado conservan sus evidencias/límites anteriores; no se presentan como cubiertos por este workflow. La ausencia previa de checksum del Wrapper se conserva y documenta, sin modificar esa base.

DoD satisfecha para el entregable local admitido por AIR-020, tras En curso → En revisión → Hecha. README, inventario, guía, contribución y planificación sincronizados. El cierre no afirma CI remota verde ni inicia otra tarea. El checkpoint temporal se retira solo tras las comprobaciones finales.

## AIR-019 — permisos y presupuesto: investigación documental completada

La petición «Adelante con AIR-019» autoriza revisar condiciones públicas, no integrar ni consumir proveedores. Se consultaron páginas oficiales de Travelpayouts/Aviasales, SerpApi y condiciones de contenido de Google el 19/11/2026. La [evaluación](../api/PROVIDER_ASSESSMENT.md) conserva matriz, fecha, fuentes, inferencias y pendientes; [ADR-0007](../decisions/0007-real-provider-admission.md) mantiene solo DEMO habilitado. El plan de consumo0€ es una política versionada; sus controles durables/atómicos todavía necesitan implementación autorizada y pruebas con dobles.

### Evidencia ejecutada

| Comando / comprobación | Resultado y alcance |
|---|---|
| `py -3.14 scripts/validate_repository.py` | Código0; TOML de seis especialistas, cinco skills,274destinos locales y17tareas coherentes; seguridad acotada y directorios comprobados. No valida contratos externos ni ejecuta producto |
| `py -3.14 .local/air019/verify_integrity.py` | Código0;153SHA-256 idénticos al inicio:109backend,31frontend,5skills,7Codex,1script; sin altas/bajas en esos conjuntos. Dos artefactos AIR-018 (informe de navegador y CSS) también idénticos |
| Revisión dirigida de12documentos de AIR-019 | Sin valores de las credenciales de proveedor disponibles en entorno, URLs autenticadas ni marcadores de clave privada encontrados;18URLs de fuentes documentales oficiales y ningún enlace ejecutable de búsqueda/cuenta. Escaneo acotado, no auditoría general de secretos |
| `git diff --check` | Código0, sin errores; avisos informativos LF/CRLF de Git, sin cambiar configuración |
| Revisión independiente Security & QA | Sin bloqueos tras contrastar fuentes oficiales de las dos APIs y coherencia de permiso/caché/retención/cuota. Integrada precisión sobre conexión a Aviasales también en FAQ Data API; sin atribuir llamadas API ni pruebas de producto a la revisión |

El validador compara además el snapshot histórico de fase1: nueve archivos originales iguales, un test modificado y99archivos posteriores. Es historial autorizado por AIR-011/013/014/015; **no son cambios de AIR-019**. Para esta tarea el contraste relevante son los153hashes iniciales idénticos. Los cambios de AIR-018 que ya estaban pendientes de commit se preservaron; no se revierten ni se atribuyen a AIR-019.

### Coordinación, skills y límites

Delegación real y selectiva: `air019_travelpayouts` (backend) investigó Travelpayouts en solo lectura; `air019_qa` revisó matriz/ADR y fuentes; `air019_docs` editó exclusivamente README, ROADMAP y CHANGELOG. Orchestrator investigó SerpApi, redactó matriz/ADR/política, integró precisión/revisión, verificó y cerró backlog. No se presume ejecución automática de los seis roles ni disponibilidad de herramientas por tener archivos TOML.

Se descubrieron catálogo de sesión y disco: cinco skills locales; globales agent-browser, aws-emulator, find-skills, modern-web-guidance y security-audit; sistema y skills de artefactos/cloud del catálogo. `review-agent` hallada en disco no equivale a registrada en sesión. Aplicadas `task-planning`, `api-integration`, `documentation-sync` y `testing-and-review`; la de integración guía esta investigación y las otras cubren sus etapas. Security & QA consultó también orientación acotada de `security-audit`, sin ejecutar auditoría integral. No se instalaron skills ni herramientas, ni se modificó configuración global. No eran pertinentes migraciones, UI/navegador, artefactos o despliegue.

Límites: reglas completas actuales del programa Aviasales no recuperadas desde el panel privado; algunas páginas FAQ SerpApi no entregaron cuerpo, con alternativas oficiales accesibles registradas en la evaluación. Cuenta, plan efectivo, saldo, elegibilidad, licencias específicas de Airwise y derechos de terceros pendientes. Solo se leyeron páginas públicas; **cero endpoints API, cuenta, archivo, continuación o reintento ejecutados**, sin contactos externos ni gasto. No hay adaptadores, persistencia de consumo real, pruebas de proveedor ni cambios backend/frontend. No se repiten suites de aplicación para documentación. El cierre satisface la aceptación de registrar condiciones/dudas y plan persistente, y no declara las dudas resueltas.

Tras la revisión y comprobaciones, AIR-019 pasa En revisión → Hecha. El checkpoint temporal se retira al finalizar la verificación; la evaluación, ADR y este informe conservan evidencia permanente. No hay commit, push, publicación, versión nueva ni siguiente AIR iniciada.

## AIR-018 — frontend funcional completado

El adjunto autoriza expresamente implementar React/TypeScript/Vite en `frontend/` sobre catálogo, búsqueda y comparación demo, ampliando la preparación prevista inicialmente. El backend no forma parte del alcance de edición. AIR-018 queda **Hecha** tras automatizaciones, revisión asistida en navegador real y revisión independiente conforme. El coordinador conservó `.local/ACTIVE_TASK.md` durante el trabajo y elimina únicamente ese seguimiento al completar las verificaciones finales; las evidencias locales se conservan.

### Reanudación con navegador real — revisión ejecutada

El usuario solicitó expresamente repetir la revisión con `agent-browser`, ahora disponible en el catálogo e instalado por él. El coordinador aplica esa skill con una sesión dedicada, perfil temporal y dominio permitido `127.0.0.1`; no usa el perfil personal de Brave ni modifica configuración global. La herramienta observada es agent-browser 0.39.1 con Chrome 155.0.8059.39. Esto resuelve la limitación operativa de aquella revisión CUA; el histórico de rechazo y su autorización posterior se conserva abajo, sin atribuirle pruebas que no ejecutó.

La revisión final del coordinador observa React y CSS renderizados en navegador headless, con HTTP real del demo local y sin respuestas simuladas: tres endpoints, ida/vuelta, los cuatro criterios y estimaciones, selección máxima, páginas/orden/filtros, grupos de monedas, desconocidos y estados vacío/parcial/fallo. Matriz, viewports y límites exactos en [BROWSER_REVIEW](BROWSER_REVIEW.md). No son precios reales ni se presenta una suite E2E de navegador versionada.

Teclado observado: Tab/Enter en el enlace de salto lleva foco al título principal; Space activa orígenes/selección; Enter abre detalles; los errores llevan foco a su resumen. Se inspeccionaron capturas en 1440×1000, 768×1024, 720×900, 390×844 y 320×740, sin desbordamiento horizontal en las mediciones. Redimensionado CSS de texto al 200%/32 px en escritorio sin desbordamiento; no se acredita zoom nativo. La revisión independiente y el cierre del coordinador completan la DoD.

Se reprodujo ISSUE-001 en el antetítulo «Vuela con criterio»: la cascada de capas CSS aplicaba color #00685f sobre #173342, con contraste renderizado 1,97:1, pese al cálculo previo de la paleta. Frontend movió la regla correspondiente a la capa de componentes. Reverificación: color efectivo #abd7be y contraste 8,31:1; incidencia corregida. Ocho auditorías axe posteriores devolvieron cero violaciones y una regla incompleta que agrupa de 3 a 9 nodos decorativos según el estado (puntos y flechas con aria-hidden); se revisó manualmente su redundancia respecto al texto y nombres accesibles. No es una certificación WCAG completa. Informe, JSON y capturas permanecen en `.local/air018/browser-review/`; el informe permanente conserva resultados sin duplicar evidencia sensible.

Gates repetidos después del cambio CSS: 53 pruebas satisfactorias y una integración opt-in omitida; typecheck/build/lint con código 0 y sin advertencias. Build 25 módulos, JS 276,21 kB y CSS 13,48 kB. Los 109 hashes backend permanecen idénticos; no se ejecuta Maven de nuevo. Las integraciones locales de 12 y 6 peticiones de la etapa anterior conservan su alcance y se complementan con la revisión de navegador.

Tras la sincronización de cierre, `py -3.14 scripts/validate_repository.py` devolvió código 0: 248 destinos locales y 17 tareas comprobados. `git diff --check` no detectó errores; solo avisos informativos LF/CRLF. Se confirmó de nuevo la igualdad de los 109 hashes, la ausencia de daemons activos de agent-browser y de listeners en 8080/5173. El coordinador retiró únicamente el checkpoint de tarea al terminar; los informes y capturas locales se conservaron. No hubo commits, push ni inicio de otra fase.

Security & QA revisó independientemente el informe, los ocho JSON de axe, el JSON de Vitest, el diff CSS mínimo y capturas 768/320. Confirmó resultados y alcance, sin bloqueos reproducibles; no se le atribuyen ejecuciones del coordinador. El navegador se cerró por la CLI y se verificaron Java/Vite detenidos y puertos 8080/5173 sin listeners. El cierre no publica una versión, no hace commit/push ni inicia otra AIR. Los rechazos CUA y el estado En revisión anteriores se conservan abajo como etapas pasadas.

Documentation Agent aplicó `documentation-sync` y contrastó planificación, contrato HTTP, reglas de comparación, guía de ejecución y documentación de seguridad antes de preparar la guía frontend. Se corrigieron referencias arquitectónicas obsoletas que aún presentaban los endpoints y el arranque AIR-014/015 como futuros, conservando la evidencia histórica. No se atribuye a esta revisión documental ninguna ejecución Maven, npm, navegador o petición HTTP.

### Coordinación y procedimientos aplicados

El coordinador delegó realmente en los agentes de esta sesión `air018_frontend`, `air018_qa` y `air018_docs`, con propiedad separada de UI, pruebas y documentación. El principal mantuvo configuración, cliente HTTP, integración, backlog y seguimiento. Esta evidencia corresponde a esos procesos reales y no supone que todo agente configurado se invoque automáticamente.

Se descubrieron las cinco skills locales y las globales/sistema del catálogo. Se aplicaron `task-planning`, `testing-and-review` y `documentation-sync`, que concretan planificación, comprobaciones y documentación de Airwise. `api-integration` y `database-migrations` no se activaron: no hay integración de proveedor ni cambios de esquema autorizados. `modern-web-guidance` aportó guías de formularios, HTML, accesibilidad, CSS y responsive antes de implementar; no se instaló como skill nueva ni se cambió configuración global. La skill de computer-use se leyó para el intento de comprobación visual; el acceso fallido no acredita una prueba ejecutada. Las herramientas de artefactos, sitios alojados, AWS y creación/instalación de skills no eran pertinentes. La revisión de seguridad fue proporcional al frontend y sus dependencias, no una auditoría integral.

Comprobación incremental inicial tras esos cambios: `py -3.14 scripts/validate_repository.py`, código0, 215 destinos locales y17 tareas; `git diff --check -- README.md docs planning/ROADMAP.md planning/CHANGELOG.md`, código0. Se conserva como evidencia documental parcial anterior a las verificaciones finales siguientes.

### Etapa anterior — automatización verificada, navegador pendiente

El coordinador comunicó la ejecución final a las 18:53; Documentation contrastó además el JSON de Vitest, los scripts versionados, la configuración y las fuentes. No se atribuyen estas ejecuciones al agente documental.

| Comando / comprobación | Resultado y límite |
|---|---|
| `npm test -- --reporter=json --outputFile=../.local/air018/vitest-final.json` | Código 0, 54 casos: 53 satisfactorios, 0 fallidos y 1 omitido intencionadamente por ser integración local opt-in. JSON con `success:true`. Pruebas de cliente/componentes en jsdom con respuestas sintéticas |
| `npm run test:integration:ui` | Código 0, 1 prueba satisfactoria, 6 peticiones HTTP reales: catálogo, búsqueda y cuatro comparaciones, incluido subtotal. Monta App en jsdom con user-event y usa proxy/backend; no es navegador E2E |
| `npm run test:integration` | Código 0, 12 peticiones reales mediante cliente TypeScript y proxy, tres endpoints, cuatro criterios y casos de error/datos descritos abajo |
| `npm run typecheck` | Código 0 tras corregir el modo opt-in de la prueba; TypeScript estricto |
| `npm run build` | Código 0, 25 módulos; JS 276,21 kB/gzip 84,13 kB, CSS 13,48 kB/gzip 3,57 kB e index 0,67 kB. Build estático, sin acreditar despliegue |
| `npm run lint` | Código 0, sin advertencias; Oxlint |
| Integridad backend | 109 archivos fuente/configuración con hashes idénticos al snapshot previo AIR-018; sin cambios en POM, Wrapper o configuración versionada |
| Paleta y accesibilidad | 22 pares calculados estáticamente cumplieron los umbrales seleccionados; foco sobre fondo oscuro 8,31:1. Labels, controles nativos, mensajes, selección/foco y desconocidos cubiertos por pruebas de componentes; no auditoría completa de accesibilidad |

Vitest usa workers de tipo threads, máximo 2, dentro del sandbox gestionado. Los intentos iniciales mediante fork encontraron EPERM; la configuración final no necesita rebajar permisos ni controles. El test de integración UI se habilita solo mediante el wrapper `scripts/verify-ui.mjs` y el modo Vite `local-integration`, sin variables nuevas o globals Node dentro del componente/test. La suite normal no necesita servicios activos ni convierte fallos de conexión en fixtures.

En esta etapa AIR-018 quedó **En revisión**: implementación y automatización verificadas, con revisión visual/responsive y teclado real pendientes del entorno de navegador. Se conservó `.local/ACTIVE_TASK.md` con ese siguiente paso; no se inició otra AIR, no se publicó, no se hizo commit ni push. La instalación npm informó cero vulnerabilidades conocidas; eso no es una auditoría exhaustiva.

El coordinador detuvo los procesos Java y Vite de verificación y comprobó que no quedan listeners en 8080/5173. Volvió a contrastar los 109 hashes backend, todos idénticos. Tras la sincronización final ejecutó el validador del repositorio: código 0, 239 destinos locales y 17 tareas; `git diff --check` también devolvió código 0, solo con avisos informativos LF/CRLF. No se deja un servidor local en ejecución como supuesto de la entrega.

### Integración local nueva — 18/11/2026

El coordinador ejecutó `npm run test:integration` desde `frontend/` con backend en 127.0.0.1:8080 y Vite en 127.0.0.1:5173. El script versionado `frontend/scripts/verify-demo.mjs` carga `src/api/client.ts` mediante Vite SSR, usa fetch real y fuerza la procedencia exacta autorizada. Restringe sus destinos a las tres rutas demo locales. Resultado código 0: 12 peticiones HTTP a través del proxy, catálogo y búsqueda, cuatro criterios de comparación, subtotal con estimaciones, paginación de ocho ofertas, cero frente a precio desconocido, resultados vacíos/parciales y errores 409/503. No modifica backend ni usa APIs de proveedores.

Esta es evidencia de integración del cliente HTTP TypeScript con proxy/backend reales. No monta la interfaz React ni acredita E2E en navegador. La prueba opt-in de UI registrada arriba sí monta App en jsdom y realiza seis peticiones reales; tampoco observa layout de navegador, CSS renderizado o teclado físico. Los resultados unitarios, integración HTTP e integración UI se conservan como niveles distintos.

En aquella etapa los intentos de revisión en navegador no pudieron ejecutarse. Primero, el browser host no estaba disponible y la herramienta de acceso nativo rechazó Brave con «Computer Use was not approved to use Brave». El usuario autorizó después ese navegador; al reintentar, la herramienta no pudo determinar con confianza la URL de la ventana en Windows para aplicar su política y mantuvo el bloqueo técnico. No hubo acciones de interfaz ni capturas en esos intentos, ni se cambió configuración para eludir controles. AIR-018 quedó **En revisión** con seguimiento conservado. La reanudación agent-browser descrita arriba resolvió después esa verificación pendiente por un mecanismo autorizado y operativo.

Comprobación documental posterior a instalación/guías/manual/ADR: `py -3.14 scripts/validate_repository.py`, código0,233 destinos locales y17 tareas. `git diff --check -- README.md docs planning/ROADMAP.md planning/CHANGELOG.md frontend/README.md`, código0, con advertencia informativa de normalización LF/CRLF. El validador busca valores de proveedor disponibles en el entorno sin mostrarlos; no es un escáner general de secretos.

## Reverificación de AIR-015 y seguimiento recuperable — 17/11/2026

El nuevo adjunto vuelve a solicitar AIR-015 e incorpora descubrimiento de skills y seguimiento para tareas futuras. Se contrastó con la implementación ya completada y el checkout inicialmente limpio. Las revisiones reales de Backend, Security & QA y Documentation no identificaron carencias nuevas verificables frente al adjunto. AIR-015 conserva estado Hecha; no se reimplementó negocio ni se inició AIR-018.

Se añadieron reglas permanentes en AGENTS.md y un procedimiento breve en la guía de desarrollo: crear/leer `.local/ACTIVE_TASK.md`, registrar alcance, plan, responsables, hitos, comandos/resultados, pendientes y siguiente paso; conservarlo si queda trabajo y eliminarlo únicamente al completar las verificaciones. `.local/` ya estaba ignorado. El checkpoint se mantuvo durante esta tarea, sin credenciales ni payloads sensibles; no sustituye al backlog ni a evidencia persistente.

### Descubrimiento y selección de skills

Se consultaron el catálogo de esta sesión, las descripciones actuales y los directorios reales. Estar instalado en disco no se trató como registro ejecutable o disponibilidad en catálogo.

| Ámbito descubierto | Skills | Aplicación en esta petición |
|---|---|---|
| Local, `.agents/skills/` | task-planning, testing-and-review, documentation-sync, api-integration, database-migrations | Aplicadas las tres primeras: planificación, verificaciones normales del proyecto y sincronización documental |
| Global personal, `~/.agents/skills/` | aws-emulator, find-skills, modern-web-guidance, security-audit | Aplicada security-audit únicamente como guidance/source-first para inspección estática de Security & QA, sin auditoría integral ni ejecución objetivo bajo ese procedimiento |
| Sistema, `~/.codex/skills/.system/` | imagegen, openai-docs, review-agent, skill-creator, skill-installer | Ninguna aplicada. review-agent está instalado pero no figura en el catálogo de esta sesión; no se afirma su registro ni se usa |
| Plugins visibles en el catálogo | Documentos, PDF, presentaciones, hojas de cálculo, sitios, visualización y otras herramientas de producto | Descartados por no aportar un procedimiento pertinente para esta revisión Java/Markdown |

Las skills locales resultan más ajustadas para pruebas y documentación de Airwise. La global security-audit se limita a fronteras de confianza y evidencia estática, complementando la revisión sin repetir la ejecución local. No se instalan skills: no hay tarea de AWS, frontend/HTML, migraciones, integración real, artefactos visuales ni configuración ejecutable nueva de Codex. No se ejecutaron pruebas bajo el sandbox especializado de auditoría ni se les atribuye esa garantía.

### Evidencia nueva, separada del cierre original

| Comprobación del coordinador | Resultado actual |
|---|---|
| `py -3.14 .local/air015-recheck/run_maven.py full-tests clean test` | Wrapper existente offline, código0/BUILD SUCCESS,238 pruebas en24 clases, sin fallos/errores/omitidas; compilación Java21 incluida |
| `py -3.14 .local/air015-recheck/verify_runtime.py` | Java independiente y curl,24 comprobaciones correctas en loopback, puerto temporal60387; servidor detenido al terminar |
| Catálogo, búsqueda y comparación | Endpoint `POST /api/v1/demo/comparisons` operativo; cuatro criterios, selección2–4, grupos, unknown/vigencia, estimaciones, subtotales incompletos, permisos y errores comprobados |
| Reproducibilidad | Cuatro seleccionados con rangos1,2,3,3; invertir IDs no cambia la clasificación comercial; los ejemplos de precio100/110EUR y subtotal130/160EUR siguen siendo sintéticos |
| Revisiones delegadas | Backend: modelos/motor/reconstrucción/DTO; Security & QA: entrada/dinero/frontera HTTP, source-first; Documentation: contratos/ejemplos y procedimiento. Conformidades estáticas acotadas, sin afirmar auditoría exhaustiva |
| Validación documental y formato | `py -3.14 scripts/validate_repository.py`: código0,204 enlaces/17tareas; `git diff --check`: código0. Sin diff del backend |

Los runners reutilizan únicamente la distribución/caché existentes, retiran variables de proveedores/opciones externas del proceso hijo y guardan salida en `.local/air015-recheck/`. Los logs y capturas originales de AIR-015 permanecen intactos. No hubo cambios del backend, POM, Wrapper, dependencias, corpus, configuración global, commits o push; ninguna llamada a Travelpayouts, SerpApi u otros proveedores. Se mantienen los límites ya documentados de HTTP/1.1 demo, TLS/HTTP2 y empaquetado offline.

## AIR-015 — comparación demo implementada y verificada

Autorización específica para modelos, motor, endpoint de comparación y su integración con la búsqueda demo existente. Sin POM, dependencias nuevas, persistencia, frontend, autenticación o APIs externas. La evidencia AIR-014 de 181 pruebas se conserva como histórico; no acredita por sí sola las modificaciones actuales.

La implementación reconstruye de dos a cuatro IDs contra el conjunto completo de la consulta/versión, forma grupos compatibles y aplica primarias/desempates sin ganador global entre grupos. Las estimaciones terrestres son entradas explícitas de grupo y no modifican la tarifa de vuelo. Fuente contractual: [TRAVEL_COST_ENGINE](../architecture/TRAVEL_COST_ENGINE.md), [NORMALIZED_CONTRACTS](../architecture/NORMALIZED_CONTRACTS.md) y [API_DESIGN](../api/API_DESIGN.md).

Baseline AIR-014 ejecutada de nuevo por el coordinador: `AirportHttpTests,FlightSearchHttpTests,DemoSearchServiceTests`, 23 pruebas satisfactorias, log local ignorado `.local/air015/baseline.log`. Esto acreditó el punto de partida. El cierre usa la nueva suite integral y HTTP independiente, sin atribuir ejecuciones Maven a la revisión documental.

### Implementación presente y verificaciones incrementales

Valores en flightcomparison.domain: ComparisonTypes, ComparisonRequest, GroundTransportEstimate y ComparisonResult. ComparisonEngine realiza elegibilidad/ranking/subtotal; DemoComparisonService reconstituye el conjunto mediante `DemoSearchService.reconstruct`, comprueba IDs y moneda por oferta. ComparisonRequestReader reutiliza el lector canónico de Search; ComparisonViews/Controller/Configuration componen y proyectan el endpoint. Sin nuevas dependencias ni persistencia. Security añade únicamente el POST exacto y preflight de comparación, conserva CSRF específico, errores, CORS y límites existentes.

| Evidencia comunicada y contrastada en logs | Resultado |
|---|---|
| A–D: ComparisonEngineTests, `.local/air015/increment-abcd.log` | BUILD SUCCESS, 16 pruebas, cero fallos/errores/omitidas |
| E: seguridad/HTTP, `.local/air015/increment-e-security.log` | BUILD SUCCESS, 47 pruebas, cero fallos/errores/omitidas |
| Servicio/DTO, `.local/air015/backend-service-dto.log` | BUILD SUCCESS, 21 pruebas, cero fallos/errores/omitidas |
| Límites de evidencia/duración, `.local/air015/backend-evidence-boundaries.log` | Cuatro casos adicionales correctos; el motor contiene20 casos en la suite final |
| Java independiente y curl, `.local/air015/runtime-results.json` | 24 comprobaciones correctas; puerto temporal63505; proceso detenido |
| Suite integral limpia, `.local/air015/full-tests.log` | Wrapper offline `clean test`, BUILD SUCCESS/código0, 238 pruebas en24 clases JUnit; cero fallos/errores/omitidas;74 fuentes principales y25 de tests |

El arranque reutilizó la receta AIR-014 con perfil demo y `-Dspring.devtools.restart.enabled=false` antes del main. Se ejecutaron ambos JSON publicados en docs/api: FLIGHT_PRICE mantiene OPO100EUR antes de SCQ110EUR; KNOWN_SUBTOTAL con estimaciones explícitas de30+30EUR y10+10EUR da SCQ130EUR antes de OPO160EUR. Las respuestas se capturaron como verified-comparison-response.json y verified-subtotal-response.json en la carpeta local ignorada. [EXAMPLES](../api/EXAMPLES.md) incorpora la segunda, con UUID identificado como variable; no son tarifas de mercado.

La sesión HTTP final verificó las cuatro primarias, cuatro seleccionados con rangos1,2,3,3 y la invariancia al invertir IDs; selección entre páginas/filtros, monedas/grupos incompatibles, desconocidos/vigencia, estimaciones incompletas, CORS y errores400/409/422. También se verificó503 PROVIDERS_FAILED en Comparison con causa PROVIDER_TIMEOUT al reconstruir un escenario de fallo total. No se creó almacenamiento de búsquedas ni se consultaron fuentes reales.

La parcialidad operativa se representa sin ampliar el schema: warning global INVALID_PROVIDER_DATA/pathnull, mensaje propio con ProviderIssueCode distintos ordenados y deduplicación por causa antes del límite de warnings. Es incompletitud del conjunto, no invalidez de cada oferta. El corpus parcial solo aporta una oferta por consulta; la comparación válida de dos ofertas con ese warning se prueba con dobles de aplicación/contrato, incluidos60 resultados reconstituidos y colisión de warnings. No se inventa un ejemplo curl con las fixtures actuales.

### Alcance de las pruebas y conservación

Los57 casos nuevos se suman a los181 anteriores, sin eliminar tests. Las pruebas de dominio/aplicación cubren métricas monetarias/no monetarias, precio desconocido/cero, ámbito/evidencia/vigencia, bloques de empate, líder inequívoco con bloque inferior irresoluble, estimaciones/subtotal completo e incompleto y límite monetario derivado. Los tests de contrato/DTO verifican campos exactos, tipos, defaults/null y representaciones; MockMvc ejerce filtros reales y rutas/errores negativos. El arranque Java y curl acreditan servidor HTTP independiente, no solo contexto simulado. Las regresiones AIR-014 de catálogo/búsqueda, cuotas, lectura lenta y classloaders permanecen en la suite completa.

Backend implementó y revisó modelos/motor/servicio/DTO; Security & QA revisó contratos, entradas, desconocidos y frontera HTTP; Documentation sincronizó fuentes y ejemplos, sin ejecutar Maven. El coordinador integró y ejecutó la validación final. Ocho archivos protegidos, incluido el corpus demo-v1, contrastados sin diff; POM y sus15 dependencias, Wrapper, aplicación principal y configuración común conservados. Sin tablas, frontend, autenticación, APIs externas, instalación global, commits o push.

Empaquetado/producción, TLS/HTTP2, persistencia y bloqueo/captura de egress a nivelSO no quedan acreditados por esta tarea. Se conserva el fallo de package offline AIR-014 como histórico, sin presentarlo como empaquetado probado en AIR-015. Documentation ejecutó `py -3.14 scripts/validate_repository.py`: código0,203 enlaces locales y17 tareas correctos. `git diff --check` documental pasó; los18 bloques JSON y las dos solicitudes se analizaron, y la respuesta de subtotal publicada coincide exactamente con la captura final. El coordinador registra el cierre en BACKLOG y no inicia AIR-018.

## AIR-014 — catálogo y búsqueda REST demo completados

Autorización específica para código/configuración/test del buscador demo sobre la base existente; no POM, Wrapper, base de datos, comparación, frontend ni proveedores reales. Se preservaron los cambios documentales AIR-016 anteriores. No hubo commits, push, instalación ni configuración global.

### Entrega implementada

- O-01: outputKinds no vacío exige alguna capacidad SUPPORTED. Tres regresiones; no se amplía a una correspondencia bidireccional no ratificada.
- Incremento A: `config.demo` y `application-demo.properties`, Clock operativo/proveedor únicos; guardas anteriores a singletons, perfil explícito y sin persistencia/usuario generado.
- Incremento B: `airport.api.AirportController` y `flightsearch.application.DemoCatalog`, catálogo normalizado, versión y página estables.
- Incrementos C/D: `flightsearch.application.SearchView/DemoSearchService`, `flightsearch.api.SearchRequestReader/FlightSearchController/DemoSearchConfiguration`; DTO explícitos compartidos en `api.NormalizedViews/RequestValues`. Sin serializar directamente dominio/proveedor.
- `http`: Security exacta para GET catálogo/POST búsqueda, gate anterior a CSRF, contexto servidor, CORS, admisión, bytes/JSON estricto, cabeceras y escritor compartido. ERROR interno GET/POST reutiliza contexto y escribe directamente sin CSRF/sesión ni negocio nuevo.
- Monedas y grupos incompatibles separados, observaciones aparte, null/cero conservados, filtros AND/OR, órdenes estables antes de página y fallos/vacíos/parcialidad diferenciados. No comparación implementada.

Se usaron agentes ejecutables `backend` y `security_qa`, con propiedad de archivos separada. Backend entregó incremento A y su ejecución; Security implementó la frontera y pruebas. El coordinador integró DTO/casos de uso/controladores, ejecutó validaciones y revisó las correcciones de borde. Las pruebas actuales no se atribuyen a una revisión independiente completa si no existe su entrega.

### Comandos y resultados ejecutados

Windows PowerShell, Temurin21.0.12+8, Maven Wrapper existente3.3.4/Maven3.10.0; Boot4.1.2, Security7.1.2, Jackson3.1.7 y Tomcat11.0.27. Mismo POM de15 dependencias. Caché y distribución en `.local/air011`; runners locales ignorados en `.local/air014` retiran únicamente del proceso hijo las variables de proveedores, opciones Java/Maven/Spring y DEBUG/TRACE/LOGGING_LEVEL_*. No se muestran sus valores. TEMP/TMP dentro del workspace.

Todos los goals Maven siguientes usan `mvnw.cmd -o -B -ntp -Dmaven.repo.local=<workspace>/.local/air011/repository` desde backend:

| Verificación | Resultado / evidencia local ignorada |
|---|---|
| A: `-Dtest=ProviderCapabilitiesTests,ProviderContractTests,DemoStartupGuardTests,DemoRuntimeStartupTests test` | 15 pruebas correctas; `increment-a/selected-tests.log` |
| B: `-Dtest=AirportHttpTests test` | 4 pruebas correctas; `increment-b.log` |
| C: `-Dtest=FlightSearchHttpTests,DemoSearchServiceTests test` | 15 pruebas correctas en ese punto; `increment-c.log` |
| D: validación, Security, admisión y transporte | 75 pruebas correctas tras correcciones; `increment-d-fixed.log` |
| Primera integral `clean test` | BUILD SUCCESS, código0, 61 fuentes principales/16 fuentes de tests, 169 pruebas, cero fallos/errores/omitidas; `full-tests.log` y Surefire XML |
| `package` offline | Código1: maven-jar-plugin3.5.1 no está en caché. No se descargó nada; no hay JAR generado; `package.log` |
| `java @.local/air014/demo-java.args` | Aplicación principal independiente, perfil demo, loopback/puerto63317 observado. Classpath ya resuelto sin test-classes; receta en [DEMO_RUNTIME](DEMO_RUNTIME.md) |
| curl.exe contra ese proceso | Catálogo200/OPO, búsqueda200/COMPLETE/100.00EUR, fallo503/PROVIDERS_FAILED y comparación403; `runtime-results.json`, proceso detenido al terminar |

Los errores intermedios no se ocultaron: import Boot4 y orden de argumentos de fingerprint detectados por compilación; test TTL retenía permisos y test de tokens contaba comas. Se corrigieron causas, sin desactivar tests. Se añadieron regresiones para ausencia de CSRF globalmente deshabilitado, ERROR real de POST y cabeceras CORS en rechazo temprano por concurrencia.

La suite final cubre 62 casos anteriores y119 nuevos: contexto/guardas, O-01, catálogo, búsqueda/contrato, validación léxica/semántica, Security y cuotas/concurrencia. HTTP real prueba chunked con65536/65537bytes, cabeceras del conector, casos200/403/500, permisos liberados y fallbackERROR GET/POST. Cuarenta observaciones conservan conteo y se truncan explícitamente a20. Las pruebas no contactan APIs; los clientes de integración solo apuntan a127.0.0.1.

### Incidencia de lectura y cierre verificado

**Fallo corregido y AIR-014 Hecha:** el diagnóstico anterior6,06s se conserva en `.local/air014/runtime-results-before-deadline.json`. La corrección del transporte mantiene lectura en el mismo hilo, Selector local por tiempo restante y retirada del scope/entrada incompleta en finally. Selección corregida10/10 de plazo/CORS y otras35 pruebas de frontera satisfactorias; la desconexión necesitó una barrera de entrada real de test, sin sustituir el limiter productivo por un spy temprano. Backend revisó estáticamente aplicación y transporte y contrastó APIs/bytecode locales Tomcat11.0.27; sin defectos identificados.

Cierre ejecutado: `mvnw.cmd -o -B -ntp -Dmaven.repo.local=<cache> clean test`, log `.local/air014/full-tests-final.log`, BUILD SUCCESS, 64 fuentes principales/18 de tests, 181 pruebas sin fallos/errores/omitidas. Java independiente y curl repetidos tras la corrección: cuatro estados HTTP correctos y rechazo del goteo continuo en5.01s. Recursos/2permisos liberados, framing/trailers/bloqueo/desconexión probados. Solo HTTP/1.1 NIO demo; TLS/HTTP2 rechazados explícitamente hasta validación propia. Decisión en [ADR-0005](../decisions/0005-demo-body-read-deadline.md).

Empaquetado offline, arranque mediante spring-boot:run y distribución de producción no están acreditados. La falta de plugin JAR no invalida compilación/tests ni el arranque Java directo comprobado. Tampoco se acredita TLS/proxy/egress bloqueado por sistema operativo, DDoS distribuido, adaptación real o persistencia. La ausencia de transporte en negocio se comprueba estáticamente y con proveedor DEMO único; no equivale a captura exhaustiva de red.

POM, Wrapper, aplicación principal, configuración común y test original no presentan diff en AIR-014. Solo se modifica ProviderCapabilities entre fuentes anteriores; el resto productivo es nuevo. No se regeneró Initializr ni snapshot histórico. `py -3.14 scripts/validate_repository.py` y `git diff --check` satisfactorios tras sincronización; comprobación adicional de18 ejemplos JSON sin duplicadas, espacios finales y7 archivos protegidos sin diff. No es un escáner general de secretos. El backlog registra el cierre con evidencia y mantiene AIR-015 Pendiente.

## AIR-016 — seguridad y estrategia de pruebas diseñadas

Revisión documental y estática del **13/11/2026**, iniciada sobre HEAD 4d738f5582b8d17638d0ac00247b13558d2664a1 y checkout limpio. AIR-010/011/013 estaban Hechas. La autorización comprende diseño, pruebas acotadas si aportan evidencia y documentación; no autoriza cambiar producción ni configuración Spring, ni iniciar AIR-014/015.

### Entrega y criterios

| Criterio | Decisión y fuente revisable |
|---|---|
| Política HTTP compatible | [BASELINE](../security/BASELINE.md): solo tres método/ruta públicos, gate previo a CSRF, autorización final denyAll y dispatchers acotados |
| Demo sin PostgreSQL | [DEMO_RUNTIME](DEMO_RUNTIME.md): perfil explícito, exclusión DataSource/UserDetailsService solo en demo, guardas anteriores a conexiones |
| Superficies públicas/privadas | CORS/preflight exactos, resto 403, ERROR interno restringido, Actuator web/JMX cerrado |
| Pruebas verificables | [TESTING_STRATEGY](TESTING_STRATEGY.md): 49 casos, niveles unitario/contrato/web slice/integración y estados E13/P |
| Revisión del código | 32 fuentes AIR-013, recurso y seis clases de tests inspeccionados; O-01 y límites de sanitización/frescura documentados |
| Controles pendientes | Todo HTTP/perfil/limitador es diseño; no se declara runtime implementado ni ruta segura |
| Validaciones | Inspección JAR/metadata, verificador estático independiente, enlaces/metadatos/planificación/hash/diff satisfactorios |
| Planificación | AIR-016 revisada y cerrada por su DoD documental; AIR-014/015 permanecen Pendientes |

El diseño conserva los contratos de negocio AIR-012. API_DESIGN añade los estados de borde 403 ACCESS_DENIED, 404 RESOURCE_NOT_FOUND y 406 NOT_ACCEPTABLE sin cambiar ErrorResponseDTO. El preflight válido no devuelve body de negocio. Accept incompatible produce 406 JSON; un rechazo anterior mantiene su estado. No se promete JSON/UUID para errores de conector/TLS/proxy anteriores al proceso.

CSRF requiere atención al stack real: STATELESS no impide por sí solo creación de sesión por el repositorio de token. El gate de admisión comparte matchers REQUEST/método/ruta y rechaza antes de CsrfFilter; no abre todo ERROR ni desactiva Security/CSRF globalmente. La excepción ERROR exige destino /error, atributo del contenedor y marca interna de petición pública original. No recarga cuota/permisos/deadline y solo escribe error sanitizado.

Se fijan cotas de body 65536 bytes efectivos, profundidad12, 10000 tokens y límites de parser/dominio/admisión. Los valores de buckets/concurrencia/timeouts son diseño inicial, sin benchmark ni SLO. El perfil local se liga a loopback y CORS externo comienza vacío. Publicación y futuros proveedores requieren controles/configuración verificados y autorización propios.

### Agentes y compatibilidad real

Se invocaron realmente por collaboration.spawn_agent:

- /root/air016_security, agent_type security_qa: análisis principal HTTP/riesgos y revisión de AIR-013; solo lectura.
- /root/air016_backend, agent_type backend: contraste técnico con Boot 4.1.2, Security 7.1.2, Framework 7.0.10 y Jackson 3.1.7 locales; solo lectura.

No se invocó database: no había cambio de persistencia y backend comprobó las condiciones de JPA/Flyway/JDBC directamente. El Orchestrator integró y escribió exclusivamente Markdown y evidencia local ignorada. Se aplicaron testing-and-review, documentation-sync y security-audit en modo de revisión acotada, sin auditoría integral, pentest o investigación de CVE actuales.

Ambos especialistas releyeron los borradores. Se cerraron las precisiones de Accept/406, límite concreto de tokens y cobro único de admisión en ERROR; confirmaron que no quedaban contradicciones materiales en el diseño. Esto es revisión de un diseño, no test HTTP.

Inspecciones de firmas/bytecode con jar tf y javap -classpath <jar local> -p/-c/-v, sin ejecutar clases del backend:

- PathPatternRequestMatcher, RequestMatchers y HttpSecurity/addFilterBefore existen. Orden estándar HeaderWriterFilter → CorsFilter → CsrfFilter; OncePerRequestFilter omite ERROR condicionado al atributo servlet real.
- WebMvcTest/AutoConfigureMockMvc de Boot 4 pertenecen a org.springframework.boot.webmvc.test.autoconfigure; filtros activos por defecto. No usar imports Boot 3.
- Jackson 3 ofrece constraints/coerciones/duplicadas/trailing tokens. FAIL_ON_NUMBERS_FOR_ENUMS pertenece a EnumFeature; annotations sigue com.fasterxml.jackson.annotation.
- JPA requiere DataSource en las condiciones revisadas. Flyway admite DataSource, JdbcConnectionDetails o URL; JNDI/XA son independientes. La exclusión del test AIR-011 no es garantía universal ante configuración externa.
- Una cadena propia no hace retroceder UserDetailsServiceAutoConfiguration; el diseño demo evita usuario/password generados mediante su exclusión acotada.
- Metadata Boot 4 usa spring.web.error.*; server.error.include-* está deprecado con nivel error. Security incluye cinco dispatchers.

Evidencia estática de backend: cdf900 (Security), 01fc56 (Boot/MockMvc), d5a2ad y verificaciones posteriores (JPA/Flyway), ce0688/7c6b50/9b221f (Jackson), 6ac920 (CORS/handlers), 70e155 (filtros/ERROR) y 76d041 (usuario generado), todos con comprobaciones pertinentes de código 0. Clases exploratorias inexistentes se descartaron; no forman parte de la propuesta. Root leyó metadata local mediante zipfile/json, códigos 0 en fc833f y 8a0756, sin cargar esas clases.

### Hallazgos y límites de la revisión

No se confirmó vulnerabilidad explotable en la superficie existente. No hay controladores de negocio, adaptadores externos o configuración HTTP propia. No se ha auditado toda dependencia ni una instalación/despliegue.

O-01: desviación contractual interna de prioridad baja en [ProviderCapabilities](../../backend/src/main/java/com/airwise/backend/flightsearch/application/ProviderCapabilities.java), constructor líneas 13–17. Todos los estados UNVERIFIED con outputKinds=[OFFER] superan sus condiciones según fuente; el contrato exige vacío si nada está verificado. No se ejecutó ese constructor durante AIR-016, no existe entrada remota a ese camino y el descriptor DEMO actual es correcto. Propuesta mínima y test de regresión en BASELINE/T-07; corrección solo en tarea posterior autorizada. No se refactorizó producción para resolverla.

ProviderIssue/DataIssue permiten texto sintácticamente válido: el demo usa catálogo, pero un adaptador futuro no puede copiar mensajes remotos. DemoCorpus deriva correctamente frescura en su reloj fijo; el nuevo borde debe conservarlo. La prueba de bytecode es una regresión de transportes conocidos, no captura exhaustiva de tráfico.

### Comprobaciones ejecutadas

Se eligieron comprobaciones estáticas porque solo cambia documentación. No se ejecutó Maven, Spring ni código objetivo, ni se repitieron los 62 tests. La ejecución anterior se mantiene como evidencia histórica; los XML se leyeron sin mostrar stdout sensible.

| Comando / inspección | Resultado |
|---|---|
| py -3.14 .local/air016/check_repository.py | Código 0; 167 destinos locales, seis TOML, cinco skills, 17 tareas y 18 JSON; verificación independiente sin importar/ejecutar código del repositorio |
| Lectura estática de metadata/JAR | Firmas/claves/condiciones anteriores verificadas; sin instalación/red |
| Revisión de los 18 JSON de EXAMPLES | Sintaxis y ausencia de claves duplicadas comprobadas |
| git diff --check | Código 0; avisos LF/CRLF existentes, sin errores de espacios |
| git status --short y candidatos | Solo documentación; dos documentos nuevos, sin build/evidencia privada |
| SHA-256 | Los 130 archivos backend actuales —fuentes/configuración/target— idénticos al inicio; validador versionado, HEAD e índice intactos |

El verificador local revisa destinos de enlaces contra candidatos Git, sintaxis TOML de seis especialistas, metadatos de cinco skills, 17 tareas/dependencias sin ciclos, 49 filas de casos y 12 riesgos, estados AIR, POM Java21/Boot4.1.2/15 dependencias, formato/espacios/marcadores sensibles y preservación completa. Lee datos fuente/reportes; no importa ni ejecuta scripts/validate_repository.py ni los tests del backend. No es un escáner general de secretos o auditoría de dependencias.

El primer intento del verificador se lanzó antes de mover AIR-016 a En revisión y se detuvo por esa precondición del arnés. Tras registrar el estado correspondiente terminó con código 0 (027e0d); no fue un fallo del producto. El resultado final y la lista de documentos quedan en .local/air016/static-checks.json, y los hashes iniciales en before.json, ambos ignorados.

Contraste completo del cierre: 95 candidatos Git, 11 documentos creados/actualizados (dos nuevos), 49 casos diseñados y 12 riesgos; verificador 642d3f y diff 2d9f7e con código 0. El archivo Java/configuración/artefacto backend no ha cambiado y los 62 casos de Surefire siguen siendo históricos de AIR-013.

### Cierre y trabajo pendiente

Los controles descritos permanecen por implementar y ejecutar en una tarea autorizada. El entorno actual no acredita HTTP, perfil demo, límites de transporte, seguridad efectiva, Actuator cerrado o ausencia universal de conexiones ante configuración arbitraria. Las futuras pruebas runtime requieren aislamiento y recursos/red acotados; su validación no se sustituye por inspección estática. PostgreSQL/JPA/Flyway siguen pendientes de integración.

Se conservan todas las evidencias históricas siguientes, incluidos resultados y estados propios de cada fase. No se modificaron Java, tests, recursos demo, POM, Wrapper, propiedades, configuración global, .codex ni .agents. Sin dependencias instaladas, APIs de vuelos, commits o push.

AIR-016 satisface sus ocho criterios como tarea de diseño/revisión tras En curso → En revisión → Hecha. O-01 queda documentada para corrección autorizada y no bloquea este alcance. La próxima tarea recomendada es AIR-014 con autorización para el perfil/cadena/borde HTTP y sus pruebas; AIR-015 mantiene su dependencia de esa implementación. Ninguna de ellas se ha iniciado.

## AIR-013 — proveedor demo implementado y probado

Trabajo autorizado iniciado el 12/11/2026 y validado el **13/11/2026**, sobre HEAD da8a046bac4987396cdb022f438edb8655ebfe63 y checkout inicialmente limpio. AIR-012 estaba Hecha. Se implementó el primer componente de negocio del backend: modelos puros, puerto de proveedor y adaptador demo con recursos sintéticos.

### Implementación y alcance de archivos

- airport.domain: Airport.
- flightsearch.domain: FlightSearchRequest, Travellers, Money, FlightTime, FlightSegment, Connection, FlightJourney, FlightItinerary, Airline, PriceInformation, PriceScope, AdditionalCost, BaggageAllowance, BaggageInformation, FlightOffer, PriceObservation, Seller, DataIssue, FlightTypes y DomainChecks.
- flightsearch.application: FlightProvider, ProviderSearchRequest, ProviderExecutionContext, DatasetDescriptor, CurrencyDefinition, ProviderCapabilities, ProviderResult, ProviderIssue y StableIdentity.
- flightprovider.demo: [DemoFlightProvider](../../backend/src/main/java/com/airwise/backend/flightprovider/demo/DemoFlightProvider.java) y DemoCorpus.
- Recurso cerrado [demo-v1.properties](../../backend/src/main/resources/demo/demo-v1.properties): cuatro referencias de aeropuerto, 11 escenarios por origen y 16 registros, 15 ofertas y una observación.
- Cinco clases nuevas de tests: DemoFlightProviderTests, DemoCorpusValidationTests, DemoIsolationTests, ProviderContractTests y DomainContractTests.

Son 32 archivos Java principales nuevos, un recurso y cinco archivos Java de pruebas. No se modificó ningún archivo backend preexistente, incluidos test de contexto, clase de arranque, POM, propiedades y Wrapper. No hay anotaciones Spring/JPA en dominio, entidades, repositorios, migraciones, controladores ni motor de comparación. Las listas y resultados publicados son inmutables; los horarios y cantidades desconocidos conservan null/motivo.

[PROVIDERS.md](../architecture/PROVIDERS.md) publica el mapa completo de fechas/escenarios, admisión y límites. Los ejemplos base conservan precios, horarios y vectores de identidad de AIR-012. Los nombres de presentación del catálogo son referencias mínimas redactadas manualmente; no se importó un dataset externo ni se verificó un catálogo comercial/licencia completa. Códigos/zonas del corpus se contrastaron con los ejemplos y Java IANA. Todos los vuelos, precios y aerolíneas D1/D2 son sintéticos.

El proveedor usa un origen por solicitud, manteniendo la consulta canónica de hasta tres orígenes. La agregación entre orígenes queda para AIR-014. No modifica la semántica de COMPLETE, EMPTY, PARTIAL, FAILED o UNSUPPORTED. Una consulta admitida sin escenario tiene EMPTY completo; un fallo conserva su causa. Una oferta ida/vuelta con precio OUTBOUND_ONLY mantiene ambos trayectos y ámbito parcial, y la observación de ruta permanece separada.

El reloj simulado es 2027-01-01T00:00:00Z y el calendario es 2027, independientes del sistema. El descriptor de solicitud debe coincidir íntegramente con el del servidor. supports devuelve false para descriptor inexacto/null; search rechaza ese dato con IllegalArgumentException antes de ejecutar. Un deadline operativo agotado devuelve FAILED/TIMEOUT, sin rejuvenecer datos ni alterar identidad. El componente se construye directamente en Java; no está registrado como bean Spring ni existe perfil de ejecución demo nuevo.

### Agentes realmente invocados

Se utilizaron collaboration.spawn_agent con agent_type backend y security_qa, sin sustituciones de rol ni cambios de permisos.

- /root/air013_backend implementó exclusivamente los archivos nuevos de producción y el recurso. Su turno sufrió una interrupción por límite de uso; se reanudó tras la petición del usuario y entregó el componente. No ejecutó Maven ni escribió tests/documentación.
- /root/air013_security_review realizó revisión de solo lectura de contratos, código y pruebas. Señaló la coherencia bidireccional DEMO/proveedor; se corrigió y se añadieron negativos de ofertas y observaciones. Revisión final conforme, incluida cobertura de variedad/escala/monedas/empates, chunk_id=539229 con código 0.

El Orchestrator escribió las cinco clases de pruebas, revisó e integró, ejecutó compilación/tests/validador y actualizó la documentación. Se aplicaron testing-and-review y documentation-sync. No hubo escritores simultáneos sobre un mismo archivo.

### Compilación y ejecución real

Las ejecuciones usaron el Wrapper existente, Temurin 21.0.12+8 y Maven 3.10.0. Solo se reutilizaron distribución y artefactos ya presentes en .local/air011; ningún artefacto fue instalado o descargado. MAVEN_USER_HOME y repositorio local apuntaron a esa caché del workspace, TEMP/TMP a .local/air013/tmp. Las variables de proveedores y opciones externas Java/Maven/Spring se retiraron únicamente del proceso hijo; no se cambió configuración global.

Desde backend, con -Dmaven.repo.local apuntando a la ruta absoluta de .local/air011/repository:

| Comando | Resultado ejecutado |
|---|---|
| mvnw.cmd --version | Código 0; distribución existente Maven 3.10.0 / Java 21.0.12 |
| mvnw.cmd -o -B -ntp clean compile | Código 0, BUILD SUCCESS, 33 fuentes principales compiladas con release 21 |
| mvnw.cmd -o -B -ntp test | Código 0, BUILD SUCCESS, 62 tests, cero fallos, errores u omitidos |
| py -3.14 scripts/validate_repository.py | Código 0, RESULTADO CORRECTO; 137 destinos locales, seis especialistas TOML, cinco skills y 17 tareas; fuentes nuevas incluidas y target excluido |
| git diff --check y revisión de archivos nuevos | Código 0; sin errores de espacios ni marcadores de conflicto |

El primer ciclo ejecutó 59 tests; tras incorporar las tres comprobaciones del escenario de variedad/vacío sin coincidencias y el negativo de hueco DST, la ejecución final comprende 62. No se omitieron ni desactivaron pruebas para obtener éxito.

| Clase Surefire | Tests / fallos / errores / omitidos |
|---|---|
| BackendApplicationTests, conservado | 1 / 0 / 0 / 0 |
| DemoFlightProviderTests | 18 / 0 / 0 / 0 |
| DemoCorpusValidationTests | 6 / 0 / 0 / 0 |
| DemoIsolationTests | 2 / 0 / 0 / 0 |
| ProviderContractTests | 6 / 0 / 0 / 0 |
| DomainContractTests | 29 / 0 / 0 / 0 |

Evidencia local ignorada: .local/air013/version.log, clean-compile.log, test.log, before.json y scope-and-tests.json. Los reportes Surefire están en backend/target/surefire-reports. Los logs compartibles sanitizan el password generado por Spring Security. Continúa el aviso de autoenganche de Mockito/Byte Buddy en Java 21; no bloquea tests ni se cambió infraestructura para ocultarlo. El modo -o evita consultas de resolución; las referencias a índices de repositorios del log corresponden a metadatos ya cacheados.

Trazas de esta sesión: Wrapper/version 40a8f6, compilación ffd9a5/5e7c6e, ejecución final de tests 6bfb26/bd8ea9, lectura Surefire bddc2c, validador 67e968, diff 1d8805 y alcance SHA-256 d4d774, todos con código final 0. El informe de alcance se actualiza al cierre con los 38 archivos nuevos y 11 documentos existentes modificados. AIR-013 ha satisfecho la DoD tras pasar por En curso y En revisión.

### Cobertura de los criterios solicitados

| Criterios | Evidencia ejecutada |
|---|---|
| Ida, ida/vuelta, varios orígenes | Resultados OPO/SCQ, vuelta vinculada y duración sin estancia |
| Segmentos/conexiones | OPO–BCN–MAD ordenado, conexión 3600 s y total 15000 s; cronología inválida rechazada |
| Moneda, ámbito y equipaje | EUR/USD separados, tarifa parcial, cero frente a null, estados de equipaje conocidos/desconocidos |
| Observación separada | Registro ob_ sin itinerario ficticio, fuera de offers |
| Determinismo/identidad | Vectores q_/of_/g_ ratificados, consultas normalizadas equivalentes, correlationId/deadline/Clock operativo sin efecto funcional |
| Caducidad y reloj | EXPIRED y UNKNOWN en escenario fijo, descriptor forjado rechazado, deadline real agotado |
| Vacío/fallo/parcial | EMPTY 1/1, FAILED 0/1, PARTIAL 1/2 con causa; orígenes con éxito/fallo independientes |
| Admisión/negativos | Calendario/catálogo, consulta inválida, versión/capacidades/reloj alterados, estados y unidades incoherentes |
| Corpus íntegro | Falta/malformación, UTF-8, tamaño, propiedades/records duplicados, rutas/fechas/moneda y límite20 de ofertas/observaciones rechazados |
| Ausencia de llamadas externas | Código sin transporte/credenciales/procesos, inspección automatizada del bytecode nuevo y ejecución offline sin variables de proveedor |

Los 37 casos CT de AIR-012 son una matriz para varios incrementos. AIR-013 ejecuta los casos de su componente y negativos relevantes; no acredita los de HTTP, filtros/páginas ni rankings de comparación todavía inexistentes. La revisión de bytecode y el diseño cerrado del componente no constituyen una auditoría general de todas las dependencias o una captura exhaustiva de red.

### Preservación, documentación y límites

El contraste SHA-256 al inicio confirma intactos todos los archivos backend preexistentes versionados y scripts/validate_repository.py; índice y HEAD sin cambios. El validador conserva el snapshot histórico Initializr: nueve originales idénticos, test autorizado de AIR-011 modificado, 38 archivos nuevos y ninguno ausente. Los artefactos target y evidencias locales siguen ignorados. Se enumeraron 93 candidatos Git, sin incluir build ni evidencia privada.

Se sincronizaron README, DOMAIN_MODEL, MODULES, OVERVIEW, PROVIDERS, guía/inventario técnico, roadmap, backlog, changelog y este registro. Las precisiones reflejan implementación; no cambian los contratos de AIR-012 ni los ADR aceptados.

No se iniciaron PostgreSQL, otros servicios, proveedores reales ni APIs; no se instalaron dependencias ni se hicieron commits/push. PostgreSQL, JPA y Flyway siguen pendientes de integración. Tampoco se comprobaron arranque de ejecución demo, seguridad HTTP, controladores, frontend o comparación. Viajes/precios no acreditan disponibilidad o reserva real.

AIR-013 pasa por En curso y En revisión, y se marca Hecha únicamente tras los resultados satisfactorios y la revisión independiente. AIR-014, AIR-015 y AIR-016 permanecen Pendientes. El siguiente paso recomendado es preparar AIR-016 antes de exponer las operaciones de AIR-014; no se ha iniciado.

## AIR-012 — contratos normalizados ratificados

Validación documental del **12/11/2026**, con AIR-010 y AIR-011 Hechas. El alcance autorizado comprende especificar contratos y ejemplos; no implementa proveedor, controladores ni clases Java.

### Entrega y decisiones verificadas

| Requisito | Fuente revisable |
|---|---|
| Búsqueda ida/ida-vuelta, varios orígenes, canonicalización, identidad, filtros, orden y páginas | [Contrato normativo](../architecture/NORMALIZED_CONTRACTS.md) y [DTO HTTP](../api/API_DESIGN.md) |
| Campos/tipos/nulls de vuelos, dinero, precios, cobertura, equipaje y tiempos | Contrato normativo; DOMAIN_MODEL conserva vocabulario y fundamento |
| Puerto, capacidades y estados completos/vacíos/parciales/fallidos | Contrato normativo y [PROVIDERS](../architecture/PROVIDERS.md) |
| Tres endpoints, errores sanitizados, límites y correlationId | API_DESIGN y [18 ejemplos JSON](../api/EXAMPLES.md) |
| Paquetes acíclicos e incremento vertical pequeño | [MODULES](../architecture/MODULES.md), sin directorios/clases nuevos |
| Test frente a ejecución demo y persistencia futura | [Guía de desarrollo](README.md), sin cambiar configuración |
| Casos positivos/negativos sin proveedores | Matriz CT-01 a CT-37 del contrato normativo, pendiente de ejecutar como tests de producto |

Se conservan los cuatro límites de AIR-010 y ausencia de persistencia de negocio. Una FlightOffer exige itinerario completo para la modalidad, aunque su importe/cobertura sean desconocidos o parciales; PriceObservation carece de itinerario completo y queda fuera de selección/comparación. La evidencia no depende del conocimiento del importe. No se inventan regreso, equipaje, moneda, TTL ni disponibilidad.

La identidad demo usa SHA-256 sobre consulta canónica/versión y recordKey inmutable; filtros/página y reloj operativo no la alteran. Hay grupos separados por evidencia, moneda, ámbito y condiciones. Los subtotales suman únicamente vuelo y componentes requeridos de usuario, sin FX, y soportan el máximo de entradas válidas. segmentId es único en todo el itinerario. La normalización diferencia atributos opcionales recuperables de estructura contradictoria que exige aislar el registro.

El ranking fija bloques de igual primaria. Un desempate comercial desconocido en un bloque empatado produce TIE_UNRESOLVED y rango común; si es el líder, no hay recomendación. Orden conocido-primero/ID es presentación. Un empate completo conocido conserva ganadores empatados. La respuesta incluye PriceGroup para explicar sus condiciones.

### Delegación real y revisión independiente

Se invocaron los agentes personalizados mediante la herramienta de colaboración con agent_type backend y security_qa. Ambos recibieron análisis de solo lectura, límites y entrega concretos; el Orchestrator fue el único escritor de los documentos.

- backend: /root/air012_backend_contracts. Revisó valores, invariantes, límites, puertos, normalización e identidad. Detectó cinco precisiones; después de integrarlas confirmó que no quedaban contradicciones materiales. Relectura final ejecutada con código 0, chunk_id=825d28.
- security_qa: /root/air012_security_contracts. Revisó entradas, errores, sanitización, parciales y casos negativos. Confirmó resolución de identidad de segmentos, desempates, agregación de incidencias y metadata del comparador. Relectura final con código 0, chunk_id=53dfe9.

Las entregas y los resultados de herramientas de esos agentes forman parte de la sesión; no se simularon desde el coordinador. No se invocó database: la separación dominio/DTO/persistencia ya estaba decidida y se ratificó sin tablas ni JPA. Se aplicaron task-planning, api-integration para semántica/procedencia sin investigación remota, y documentation-sync.

### Comprobaciones ejecutadas

| Comando o comprobación local | Resultado |
|---|---|
| py -3.14 .local/air012/check_examples.py | Código 0: 18 bloques JSON, 1531 aserciones documentales |
| py -3.14 scripts/validate_repository.py | Código 0, RESULTADO CORRECTO; 128 destinos locales, seis especialistas TOML, cinco skills y 17 tareas |
| git diff --check | Código 0; avisos existentes LF/CRLF, sin errores de espacios |
| Enumeración git ls-files --cached --others --exclude-standard | 55 candidatos; revisión del alcance documental y ausencia de archivos locales/build entre candidatos |
| SHA-256 contra la instantánea al inicio de AIR-012 | Los 19 archivos backend actuales, incluido target, idénticos; script validador e índice Git idénticos; HEAD sin cambios |

El comprobador local de ejemplos usa solo Python estándar y está en .local, ignorado. No es una herramienta de producto versionada. Lee los bloques de EXAMPLES, rechaza claves duplicadas y contrasta campos, consulta normalizada, SHA-256, IDs de ofertas/observación/grupo, fechas/offsets del corpus invernal, duraciones, estados/conteos, nulabilidad, frescura, selección y sumas de 130/160 EUR. Comprueba también la solicitud inválida y el límite derivado de Money. No acredita cobertura general de zonas IANA ni ejecución de algoritmos Java.

Resultados de la revisión final de esta sesión: validador chunk_id=ed938d, ejemplos chunk_id=db2670, diff chunk_id=a27c8b y alcance/candidatos chunk_id=51a15e, todos con código 0. El contraste de inicio identifica 19 documentos creados/actualizados en AIR-012 y ninguna eliminación; la lista queda en el informe local ignorado .local/air012/scope-review.json.

Se conserva el registro histórico de los diez archivos Initializr: nueve siguen idénticos y el test difiere por el cambio autorizado y validado en AIR-011. AIR-012 no altera ese test ni ningún otro archivo backend. Las modificaciones previas de AIR-010/011 siguen en el working tree y se distinguen mediante la instantánea de inicio.

### Límites y cierre

No se ejecutó Maven de nuevo: esta tarea solo cambia Markdown. Se conserva el resultado de AIR-011 sin atribuirlo a una ejecución nueva. Los 37 casos CT son requisitos de pruebas futuras; no son tests de negocio ejecutados. No existen todavía endpoints, adaptador demo, corpus implementado ni perfil de ejecución demo.

PostgreSQL, JPA y Flyway continúan pendientes de integración. Quedan para tareas autorizadas materializar fixtures/versiones/escenarios, verificar metadata y licencia del catálogo, configurar y comprobar arranque demo y seguridad HTTP. Travelpayouts/SerpApi siguen deshabilitados y UNVERIFIED; permisos, contratos actuales y cuotas se verificarán antes de cualquier integración autorizada. No se realizaron consultas externas, instalaciones, cambios globales, commits ni push. AIR-013 y AIR-016 permanecen Pendientes.

Tras la revisión independiente y las verificaciones documentales satisfactorias, AIR-012 satisface su DoD documental; el backlog registra la transición En curso → En revisión → Hecha.

## AIR-011 — corrección autorizada y cierre del contexto demo

El usuario autorizó el cambio de un único archivo backend, `BackendApplicationTests.java`, y la corrección de alcance del validador. Las siguientes comprobaciones actualizan el diagnóstico inicial conservado más abajo.

### Cambio y cobertura de la prueba

`@SpringBootTest` excluye únicamente `org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration` mediante una propiedad local al test. La clase corresponde al artefacto resuelto de Spring Boot 4.1.2 y el test recompiló con Java 21.

El método `demoContextLoadsWithoutPersistence` comprueba tres condiciones reales del contexto inicializado.

- `ConfigurableApplicationContext.isActive()` devuelve verdadero.
- Existe el bean `BackendApplication`, que representa la configuración principal cargada.
- La colección de beans DataSource está vacía.

`mvnw.cmd test` finalizó con **BUILD SUCCESS y código 0**. Surefire registra **un test, cero fallos, cero errores y cero omitidos**, con el nombre de método nuevo. El log confirma `Started BackendApplicationTests` y actividad de la autoconfiguración Security. Sus credenciales generadas se sanitizaron en la evidencia compartible.

La exclusión resultó suficiente. El contexto completo de prueba inició con las dependencias JPA/Flyway presentes y sin DataSource. Esto acredita el alcance demo sin persistencia. PostgreSQL, JPA, Flyway, transacciones y migraciones permanecen pendientes de integración. El arranque con la configuración de producción y su política HTTP también requieren verificaciones propias.

No se creó un perfil Spring de producción denominado demo. El alcance demo se establece en las propiedades de esta prueba y el perfil Spring registrado sigue siendo el predeterminado. Los nueve archivos originales restantes, incluidos POM, configuración, Wrapper y código de producción, conservan su contenido.

### Validador y conservación del histórico

[scripts/validate_repository.py](../../scripts/validate_repository.py) excluye exactamente `backend/target/` en la enumeración, el escaneo de fuentes y el contraste histórico. Carpetas llamadas target bajo `src/` se siguen analizando. El script comprueba POM, existencia de archivos backend esenciales, metadatos, enlaces y posibles secretos.

El snapshot original registra los diez archivos de fase 1 y conserva su SHA-256. La comparación actual informa nueve idénticos y un test modificado, con su ruta. Es información histórica revisable junto al alcance autorizado y sus pruebas. El validador permite evolución de contenido y detecta la ausencia de sus archivos esenciales actuales.

`py -3.14 scripts/validate_repository.py` terminó con **código 0 y RESULTADO CORRECTO**, con las salidas de compilación presentes.

Se ejecutaron cinco comprobaciones aisladas del validador mediante fixtures temporales.

| Caso | Resultado |
|---|---|
| Salida de build y carpeta fuente homónima | backend/target excluido y src/main/resources/target incluido |
| Test evolucionado frente al histórico | Diferencia informada y validación satisfactoria |
| Marcador sensible simulado en artefacto | Excluido del escaneo de fuentes |
| Marcador sensible simulado en fuente | Detectado, incluso dentro de una carpeta fuente llamada target |
| Clase principal ausente | Error de archivo esencial detectado |

La batería temporal requirió un reintento autorizado por permisos del sandbox y un ajuste del arnés para comparar rutas Windows. La ejecución final pasó los cinco casos con código 0. Las fixtures quedaron retiradas de su carpeta local de pruebas.

### Comandos y evidencia de esta corrección

| Comando / comprobación | Resultado ejecutado |
|---|---|
| `.\\mvnw.cmd test -B -ntp "-Dmaven.repo.local=<cache local>"` desde backend | Código 0, Surefire 1/0/0/0 para ejecutados/fallos/errores/omitidos |
| `py -3.14 scripts/validate_repository.py` | Código 0, seis TOML, cinco skills, 17 tareas y contraste histórico informativo |
| Batería aislada del validador | Código 0, cinco casos |
| Revisión de security_qa | Visto bueno del ajuste y de los archivos esenciales, lectura código 0 |
| Enlaces, diff y alcance final | 107 destinos locales válidos e incluibles; diff código 0 y cero espacios finales. Ocho archivos modificados en esta continuación, incluido un único archivo fuente backend |

Evidencia local ignorada `.local/air011/test-attempt3.log` y reporte Surefire del método nuevo. Trazas de herramientas `e96ecd`/`84b8be` para Maven, `a0525d` para el validador, `3d2f4f` para la batería, `8c67de` para el contraste del reporte y `b73b9c` para la relectura del especialista. Solo se invocó de nuevo a security_qa para esta revisión acotada. El Orchestrator realizó las ediciones y ejecuciones.

Los avisos HTTP 401 de prefijos de repositorios adicionales de Flyway siguen apareciendo durante Maven. El goal solicitado completó con éxito. AIR-012 conserva su estado Pendiente.

Los ocho archivos de esta continuación son el test, el validador, TECHNOLOGY_INVENTORY, este registro, la guía de desarrollo, README raíz, BACKLOG y CHANGELOG. El snapshot, HEAD y el índice mantienen sus hashes. Se conservaron los cambios documentales previos de AIR-010 y del diagnóstico inicial.

Los criterios de cierre quedan satisfechos dentro del alcance autorizado. AIR-011 pasa de Bloqueada a En curso, En revisión y Hecha tras los resultados ejecutados y el visto bueno de la revisión. Permanecen pendientes la integración PostgreSQL/JPA/Flyway y el arranque con la configuración principal.

## AIR-011 — diagnóstico inicial del 12/11/2026 (histórico)

Este apartado conserva el estado bloqueado y las propuestas previas a la autorización. P1 y la corrección de alcance de P3 se resolvieron en la continuación documentada anteriormente.

**Estado Bloqueada** por el error reproducido de carga del contexto y la autorización pendiente para modificar el test. El checkout inicial contenía los cambios documentales de AIR-010, seis documentos nuevos y tres archivos previos en `backend/target/`. Se capturaron hashes antes de ejecutar Maven.

### Agentes y entorno de ejecución

Se invocaron realmente `backend`, `database` y `security_qa` mediante `collaboration.spawn_agent`. Los hilos `/root/air011_backend_review`, `/root/air011_database_review` y `/root/air011_security_review` entregaron informes de solo lectura. El Orchestrator ejecutó Maven e integró la documentación.

Backend revisó POM/Wrapper con lecturas de código 0 (`a9ee01`, `5e89d3`, `182f87`). Database inspeccionó fuentes y condiciones de los JARs con código 0 (`eb8020`, `8fe218`, `560662`, `25b12e`, `a08624`, `e7fee4`, `eca1cb`). Security QA revisó configuración, variables por nombre y reporte Surefire con código 0 (`008d8d`, `e0bb95`, `53626d`, `d347d4`, `3267be`). Son identificadores de herramientas de esta conversación.

Entorno efectivo Windows 11 amd64, Temurin 21.0.12+8-LTS de Eclipse Adoptium y Maven Wrapper 3.3.4 que ejecutó Maven 3.10.0. El Maven instalado 3.9.16 se inspeccionó mediante `mvn -version`. Los comandos de proyecto utilizaron el Wrapper.

Se eligieron cachés de proceso dentro del workspace para reproducir la ejecución. `MAVEN_USER_HOME=.local/air011/maven-home`, repositorio mediante `-Dmaven.repo.local=<ruta absoluta a .local/air011/repository>` y `TEMP`/`TMP` en `.local/air011/tmp`. Los procesos hijos excluyeron las dos variables de proveedor y opciones externas de Java/Maven/Spring. Se conservó JAVA_HOME y el transporte del entorno. No había settings de usuario ni `maven.config` o `jvm.config` de proyecto. Los logs locales se sanitizaron.

### Comandos y resultados ejecutados

Desde `backend/`, con `-B -ntp` y el repositorio local indicado para los goals Maven.

| Comando | Código y resultado | Evidencia local ignorada |
|---|---|---|
| `java -version` y `mvn -version` | Entorno identificado, Temurin 21.0.12 y Maven instalado 3.9.16 | Traza de herramienta `41afd7` |
| `.\mvnw.cmd --version` | Primer intento código 1, error DownloadFile/recepción dentro del sandbox. Reintento autorizado fuera del sandbox código 0, Maven 3.10.0 | `.local/air011/--version.log`, traza `e31f90` y `8e5a87` |
| `.\mvnw.cmd clean compile` | Código 0, BUILD SUCCESS, una fuente principal compilada con release 21 | `.local/air011/clean-compile.log` |
| `.\mvnw.cmd test` | Repetición verificada código 1, BUILD FAILURE. Un test, cero fallos de aserción, un error y cero omitidos | `.local/air011/test-attempt2.log` y `backend/target/surefire-reports/` |
| `.\mvnw.cmd help:effective-pom -Dverbose "-Doutput=../.local/air011/effective-pom.xml"` | Código 0, Help Plugin 3.5.2 | `.local/air011/effective-pom.xml` y `help-effective-pom-attempt2.log` |
| `.\mvnw.cmd dependency:tree -Dverbose -DoutputType=text "-DoutputFile=../.local/air011/dependency-tree.txt"` | Código 0, Dependency Plugin 3.10.0 | `.local/air011/dependency-tree.txt` y `dependency-tree.log` |

La captura inicial del test sufrió un UnicodeEncodeError al imprimir su salida. Se corrigió la codificación del capturador y se repitió el test original, confirmando el mismo fallo de contexto y el código Maven 1. El primer intento de exportar el POM efectivo sufrió un argumento dividido por PowerShell. La repetición con el argumento entrecomillado terminó con código 0. Esas incidencias de instrumentación quedan diferenciadas del fallo reproducido de la aplicación.

POM efectivo y árbol confirmaron parent `spring-boot-starter-parent:4.1.2` y gestión `spring-boot-dependencies:4.1.2`. Versiones relevantes en el [inventario actualizado](TECHNOLOGY_INVENTORY.md). Jupiter/Platform resueltos son 6.0.3. Compiler 3.15.0 y Surefire 3.5.6 compilaron/ejecutaron con Java 21.

Hubo advertencias HTTP 401 para `/.meta/prefixes.txt` de los repositorios adicionales flyway-community-db-support y MavenFeed. Su origen se localizó en el POM resuelto flyway-parent 12.4.0. Las operaciones de compilación, árbol y POM efectivo completaron correctamente. Las claves de proveedores permanecieron fuera del entorno hijo.

### Primer fallo relevante y alcance comprobado

Surefire XML confirma `BackendApplicationTests.contextLoads`, con `tests=1`, `errors=1`, `failures=0` y `skipped=0`. La fuente principal y el test compilaron. Boot 4.1.2 intentó cargar el contexto bajo el perfil default.

```text
entityManagerFactory -> flyway -> dataSource (Hikari)
Failed to configure a DataSource: 'url' attribute is not specified
and no embedded datasource could be configured.
Reason: Failed to determine a suitable driver class
```

PostgreSQL JDBC 42.7.14 está en el árbol resuelto. La ausencia de URL impide configurar el DataSource automático. El fallo observado se produce antes de una conexión PostgreSQL. JPA/Flyway se activan desde las dependencias existentes pese a que las fuentes todavía carecen de entidades, repositorios y migraciones. Las propiedades principales contienen únicamente `spring.application.name=backend`.

| Categoría | Estado |
|---|---|
| Declarado | Java 21, parent Boot 4.1.2 y quince dependencias |
| Resuelto | Parent/BOM, quince dependencias directas, transitivas y plugins relevantes comprobados |
| Compilado | Fuente principal y fuente del test, release 21 |
| Ejecutado | Wrapper/Maven, Jupiter y tentativa de carga de contexto |
| Probado | Un test disponible ejecutado y reproducido con error de configuración |
| Pendiente | Contexto satisfactorio, arranque completo, acceso HTTP/Actuator, PostgreSQL, JPA/Flyway y seguridad efectiva |

### Correcciones propuestas por prioridad

**P1** requiere autorización sobre un único archivo, [BackendApplicationTests.java](../../backend/src/test/java/com/airwise/backend/BackendApplicationTests.java). Para el MVP demo sin persistencia, proponer un contexto de prueba explícitamente delimitado mediante esta anotación y un nombre de prueba que describa ese alcance.

```java
@SpringBootTest(properties =
    "spring.autoconfigure.exclude=" +
    "org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration")
```

Database confirmó la clase exacta y las condiciones en los JARs de Boot 4.1.2. Hibernate requiere un DataSource y Flyway condiciona su activación a fuentes de conexión. Con el entorno utilizado, esta exclusión limitada al test es una corrección candidata mínima. Su eficacia queda pendiente de aplicar el cambio autorizado y volver a ejecutar las pruebas.

La anotación conserva las autoconfiguraciones de Security, Actuator y Validation. Una prueba satisfactoria acreditaría el contexto demo sin infraestructura JDBC. La configuración principal y las integraciones de persistencia seguirían pendientes de sus verificaciones. Se conserva en este registro el resultado original.

**P2** permite validar el contexto completo cuando se autorice persistencia real. Requeriría PostgreSQL aislado, configuración externa y perfil de integración. Los archivos candidatos serían el test existente y un recurso específico bajo `backend/src/test/resources/`. Testcontainers añadiría cambios al POM y requisitos de contenedores que deben justificarse entonces. H2 está ausente y su comportamiento no acreditaría PostgreSQL/Flyway.

**P3** afecta al validador histórico. Su comparación SHA-256 incluye artefactos de `target/`, mientras el snapshot de fase 1 contiene diez archivos originales. Conviene distinguir fuentes originales de salidas generadas y conservar el snapshot histórico. También imprime una línea de preservación incondicional aunque el resultado global falle. La evolución propuesta deberá corregir esa ambigüedad y gestionar expresamente futuros cambios autorizados de fuentes. La integridad de los originales se contrasta también por separado.

Como mejora informativa futura del Wrapper, puede proponerse `distributionSha256Sum` con checksum oficial verificado. La distribución HTTPS se ejecutó correctamente. Su incorporación necesita autorización sobre el archivo generado.

### Estrategia de pruebas y reproducción

| Nivel | Ejecución inmediata o condición futura |
|---|---|
| Contexto generado | Ejecutado en AIR-011 y fallido, con reporte Surefire conservado |
| Dominio | Tras crear objetos autorizados, tests unitarios de dinero, viajes, horarios y desconocidos |
| Casos de uso/servicios | Dobles de puertos, reloj controlado y fixtures, con errores y parcialidad |
| Controladores/validación | Tras existir controladores, slices HTTP con filtros Security y errores públicos |
| Contratos | Fixtures sintéticas para normalización, capacidades y aislamiento de adaptadores |
| Persistencia | PostgreSQL aislado cuando existan entidades, consultas o migraciones aprobadas |
| Local y futura CI | Wrapper con JDK 21, goals sin omitir tests y reportes. Comandos verificados antes de automatizarlos |

MVP demo utiliza catálogo/fixtures y estado transitorio. La presencia de JPA/Flyway/PostgreSQL responde al generado y a capacidades futuras. El diagnóstico actual justifica una decisión explícita del alcance del test. La ejecución local se describe en la [guía del desarrollador](README.md).

### Verificación documental e integridad

| Comprobación ejecutada | Resultado |
|---|---|
| `py -3.14 scripts/validate_repository.py` | Código 1, un error por conjunto backend distinto del snapshot. Hay diez originales y nueve salidas actuales en target. El mensaje global de error prevalece sobre la línea de preservación incondicional |
| Funciones documentales del validador, invocadas mediante runpy | Código 0 para TOML, skills, enlaces, backlog y seguridad. Se declara este alcance complementario expresamente |
| Destinos contra candidatos Git | 106 enlaces internos válidos e incluibles, 53 candidatos, seis especialistas, cinco skills y 17 tareas |
| Integridad de fuentes | Diez originales idénticos al inicio y al snapshot histórico, incluidos POM, Wrapper, propiedades, Java y test |
| `git diff --check` y revisión de documentos nuevos | Código 0 y ausencia de espacios finales. Avisos LF/CRLF de la configuración existente |
| Alcance de Git | Índice y HEAD idénticos al inicio. Los cambios documentales previos de AIR-010 se conservan |

Las comprobaciones se ejecutaron con código 0 salvo el validador completo indicado. Evidencia de herramientas `ae3632` para ese fallo histórico, `970c48` para comprobación documental complementaria y `c3fba8` para diff. Los nueve archivos de target son salidas ignoradas del build. El script y el snapshot mantienen su contenido original.

En AIR-011 se actualizaron TECHNOLOGY_INVENTORY, este registro, BACKLOG, la guía de desarrollo, README raíz y CHANGELOG. AIR-011 queda Bloqueada hasta autorizar una corrección, ejecutarla y comprobar sus resultados. AIR-012 conserva estado Pendiente.

## AIR-010: diseño posterior al primer commit

Punto de partida: primer commit local `439826c`, checkout limpio. AIR-010 autoriza exclusivamente análisis/documentación; no ejecuta AIR-011, código Java, BD, migraciones, React, proveedores o instalaciones. Los apartados posteriores conservan las evidencias previas al commit y de la fase organizativa.

### Especialistas realmente invocados

`collaboration.spawn_agent` seleccionó cada `agent_type` real, sin cambios de modelo, esfuerzo o permisos. Los cuatro hilos devolvieron informes finales de solo lectura; el Orchestrator integró y escribió la documentación.

| Rol / hilo | Aportación y evidencia de lecturas con código 0 |
|---|---|
| backend: `/root/air010_backend_design` | Módulos, dominio, proveedores, HTTP y comparación; `chunk_id=6286ac`, `89469e` |
| database: `/root/air010_database_design` | Persistencia inicial innecesaria, recursos versionados y esquema posterior condicional; `921c8d`, `6485e4` |
| frontend: `/root/air010_frontend_design` | Dos vistas, estados/accesibilidad y contrato para selección/paginación; `de2d20`, `760e90` |
| security_qa: `/root/air010_security_design` | Fronteras, límites, errores, dinero y matriz de pruebas; `d8ed9e`, `49d429` |

Se integró el acuerdo común: sin cuentas/BD de negocio, comparación reconstruida en servidor y demo versionado. Se corrigió la ambigüedad “confirmado por vendedor” separando anuncio y confirmación de reserva. Los IDs de herramienta corresponden a esta conversación, no a artefactos públicos. DevOps y Documentation no fueron necesarios.

### Criterios de aceptación de AIR-010

| Criterio | Documento y decisión de diseño revisable |
|---|---|
| 1. MVP delimitado | [OVERVIEW](../architecture/OVERVIEW.md): MVP-01 a MVP-09 y exclusiones; un adulto/turista, demo sin cuentas |
| 2. Módulos proporcionados | [MODULES](../architecture/MODULES.md): cuatro límites, interfaces, grafo acíclico y dependencias prohibidas |
| 3. Dominio esencial | [DOMAIN_MODEL](../architecture/DOMAIN_MODEL.md): ida/vuelta, segmentos, tiempos/zonas, dinero y procedencia |
| 4. Proveedores separados | [PROVIDERS](../architecture/PROVIDERS.md): capacidades, observaciones/ofertas y admisión futura sin gasto |
| 5. Comparación explicable | [TRAVEL_COST_ENGINE](../architecture/TRAVEL_COST_ENGINE.md): grupos, desempates, casos límite y subtotales |
| 6. Persistencia justificada | MODULES y [ADR-0004](../decisions/0004-demo-mvp-and-persistence.md): cero tablas/migraciones iniciales; casos futuros condicionados |
| 7. HTTP coherente | [API_DESIGN](../api/API_DESIGN.md): tres rutas demo, parámetros, errores, filtros/páginas y selección sin confiar precios del cliente |
| 8. Riesgos y pruebas | [BASELINE](../security/BASELINE.md): amenazas y matriz de pruebas futuras; ningún test de producto declarado pasado |
| 9. Planificación | [Roadmap](../../planning/ROADMAP.md) y [backlog](../../planning/BACKLOG.md) sincronizados; AIR-011 y siguientes no iniciadas |
| 10. Coherencia/evidencia | ADR con transición explícita, autorización por tarea en AGENTS y verificación local del cierre |

### Verificaciones del cierre

Revisión final acotada de `security_qa` completada: diez criterios cubiertos, sin bloqueos materiales tras explicitar KNOWN_SUBTOTAL como cuarta primaria y la parcialidad por unidades requeridas no soportadas. Lecturas con código 0 (`chunk_id=b593ae`, `e341f9`, `7ca3aa`, `d66a2f`) y relectura de correcciones con código 0 (`8b92db`). Integrado también el ajuste editorial para impedir cambio silencioso de primaria si faltan estimaciones.

| Verificación ejecutada | Resultado |
|---|---|
| `py -3.14 scripts/validate_repository.py` | Código 0, RESULTADO CORRECTO: seis TOML, cinco skills, 101 enlaces locales, 17 tareas y diez archivos backend preservados |
| Enlaces contra candidatos Git y grafo de tareas | 101 destinos locales válidos e incluibles; grafo completo de dependencias sin ciclos; 53 candidatos tras añadir seis documentos, sin archivos sensibles nuevos |
| `git diff --check` y revisión adicional | Código 0; sin errores de espacios. Git avisa de futura normalización LF/CRLF según configuración existente, que no se modifica. Archivos nuevos revisados aparte, sin espacios finales |
| Preservación y alcance | Los diez SHA-256 backend iguales al inicio y snapshot histórico; backend y script sin diff. Validador idéntico por SHA-256; `.codex/`, `.agents/` y `.gitignore` sin cambios |
| Git | HEAD `439826c` e índice idénticos al inicio; sin contenido preparado para commit, commits nuevos o push |

La transición de AIR-010 fue Pendiente → En curso → En revisión → Hecha tras integración y verificaciones. El resultado es aceptación de diseño, no compilación o disponibilidad funcional. Ninguna tarea AIR-011 a AIR-020 cambia de Pendiente.

El validador se conserva: sus invariantes de fase 1 siguen siendo correctos mientras AIR-010 no cambia backend. La [guía](README.md) propone separar chequeo histórico y validación de proyecto para una futura tarea autorizada, sin borrar/regenerar el snapshot ni debilitar controles. No se ha implementado ese cambio.

**Pendiente de ejecución de producto:** resolver dependencias, compilar, probar contexto JPA/Flyway y arrancar Spring (AIR-011); contratos finales/fixtures (AIR-012/013), seguridad ejecutable, frontend y permisos reales. La aceptación de estos diseños no acredita ninguna de esas capacidades.

## Estado validado antes del primer commit (histórico)

Actualización del **2026-11-11**, posterior al cierre inicial de AIR-001 a AIR-005. Se conservan más abajo sus comandos, resultados y limitaciones históricos.

| Comprobación | Resultado verificado |
|---|---|
| AIR-006 | Completada y marcada Hecha en el backlog; catálogo efectivo y prueba acotada de delegación real |
| Backend Agent | Invocación mediante `collaboration.spawn_agent` con `agent_type="backend"`; hilo `/root/air006_backend_readonly` completado, informe propio y dos lecturas con código 0. Mecanismo y trazabilidad en [CODEX_SETUP.md](CODEX_SETUP.md) |
| Otros cinco especialistas | `frontend`, `database`, `security_qa`, `devops` y `documentation` detectados en el selector con descripciones coincidentes con sus TOML. AIR-006 no los invocó todos; `security_qa` se ejecutó después para la revisión previa al commit |
| Skills | Las cinco disponibles en el catálogo de la sesión; sus archivos y metadatos comprobados por el validador local |
| Revisión de seguridad previa al commit | Completada por `security_qa` en `/root/precommit_security_readonly`: 47 candidatos, sin secretos, credenciales ni datos privados detectados; PoC limitadas a resúmenes agregados. Escaneo y exclusiones con código 0 (`chunk_id=c47667`, `f67906`, `1030ea`, `8828d5`). Revisión acotada, sin garantía absoluta de ausencia de secretos |
| Correcciones preventivas | Añadidas diez exclusiones al [.gitignore raíz](../../.gitignore), conservando todas las anteriores; contrastadas mediante rutas sintéticas sin crear archivos |
| Validación del repositorio | `py -3.14 scripts/validate_repository.py`: código 0 y RESULTADO CORRECTO; seis especialistas TOML, cinco skills, enlaces internos y 17 tareas comprobados; diez archivos backend preservados mediante SHA-256 |
| Construcción del backend | Compilación, tests y arranque todavía NO EJECUTADOS. Continúan pendientes en AIR-011; no se modifica POM, Java, Spring, wrapper ni `backend/.gitignore` |

Las nuevas reglas `*.tmp`, `*.temp`, `*.bak`, `*~`, `*.swp`, `credentials.json`, `secrets.json`, `id_rsa` e `id_ed25519` se aplican a esos nombres o sufijos en cualquier nivel. `reports/private/` solo protege esa ruta desde la raíz; no excluye todos los informes ni carpetas homónimas dentro de otros directorios. Los documentos privados deben guardarse en `.local/` o en esa ubicación protegida. `.env.example` sigue siendo una excepción deliberada y debe contener solo ejemplos sin secretos.

Se comprobaron exclusiones mediante `git check-ignore -z --no-index --verbose --non-matching --stdin`, con rutas sintéticas ignorables y controles de archivos legítimos. Los 47 candidatos originales siguen visibles, incluidos los nueve archivos versionables de Initializr, configuración compartida de Codex y cinco skills. `backend/HELP.md` conserva su exclusión generada; no existe un repositorio Git anidado en backend. Las excepciones de `target` bajo fuentes de Initializr se mantienen expresamente.

`git status --short --untracked-files=all` confirma los candidatos sin seguimiento y el índice vacío; `git diff --check` termina sin errores. Como ese diff no cubre archivos sin seguimiento, se revisaron también los cambios contra el contenido capturado al inicio y los espacios finales de los documentos modificados. Los enlaces internos se comprobaron además contra el conjunto candidato, para evitar destinos presentes solo en archivos ignorados. No se consultaron URLs externas.

No se ejecutaron `git add`, commits ni push, instalaciones, cambios globales, desarrollo de producto o llamadas a proveedores. Los cambios son preventivos y documentales; no cierran ninguna tarea de producto.

## Evidencia histórica inicial de AIR-001 a AIR-005

La tabla y los párrafos de este apartado describen el cierre inicial, anterior a AIR-006 y a la revisión previa al commit; su estado de agentes y sus recuentos de enlaces son históricos.

| Comprobación | Estado y evidencia |
|---|---|
| Inspección del backend | Ejecutada: POM, estructura, clase de arranque, test, configuración y wrapper; inventario en TECHNOLOGY_INVENTORY.md |
| Conservación del backend | Ejecutada: los mismos 10 archivos, hashes SHA-256 idénticos y sin construcción dentro de backend/ |
| Herramientas | Java Temurin 21.0.12, Maven 3.9.16, Python 3.14.7; wrapper declara otra distribución, no ejecutada |
| Extensión / binario | Metadatos locales de openai.chatgpt 26.51106.51428; codex-cli 0.167.0-alpha.4.1 |
| Documentación oficial Codex | Consultada; fuentes y mecanismo en CODEX_SETUP.md |
| Configuración de arranque Codex | Comando nativo estricto terminó con código 0; no prueba registro de cada especialista |
| Instrucciones y skills visibles | Renderizador local terminó con código 0 tras autorización de acceso temporal; AGENTS raíz y catálogo con nombre/descripción de las cinco skills presentes; rutas expuestas mediante alias del catálogo |
| Agentes ejecutables | Seis archivos configurados; selección/invocación de esos agentes no comprobada. Coordinador es la sesión principal |
| Validador oficial de skills | Intentado: falta PyYAML; no instalado. Validación local del subconjunto de metadatos preparada |
| Metadatos, enlaces y backlog | Ejecutado `scripts/validate_repository.py`: RESULTADO CORRECTO; 6 especialistas TOML, 5 skills, 59 enlaces locales y 17 tareas AIR |
| Secretos y directorios vacíos | Sin coincidencias de los 2 valores de proveedores disponibles en el entorno ni marcadores de claves privadas; sin nuevos directorios vacíos. Se preservaron los 3 vacíos de backend/. No es auditoría general |
| Compilación/tests/arranque Spring | NO EJECUTADOS: fuera del alcance organizativo, backend conservado; AIR-011 |
| Frontend, BD, Docker y CI | No generados; no se presentan comandos o servicios como disponibles |
| APIs de vuelos | Cero llamadas durante esta fase; sin consumo de créditos |
| Publicación y Git | Sin commits, push ni publicación realizados por esta tarea; rama inicial sin commits al inspeccionar |

Los temporales de evidencia se guardan en `.local/`, excluida de Git. El renderizador nativo falló inicialmente por acceso denegado a temporales fuera del workspace; se repitió únicamente tras autorización específica. No se modificó configuración global ni se ejecutó una tarea adicional de inferencia.

La validación local se ejecutó sobre archivos aún no añadidos a Git. `git diff --check` terminó sin errores, pero no verifica por sí solo archivos nuevos sin seguimiento; sus rutas, metadatos, enlaces y coherencia se comprobaron con el script. No se crearon commits. En aquel cierre, AIR-001 a AIR-005 estaban cerradas con evidencia y AIR-006 y las tareas de producto permanecían pendientes. El estado posterior de AIR-006 se recoge en la actualización anterior; las tareas de producto siguen pendientes.

## Reproducir las comprobaciones documentales

```powershell
py -3.14 scripts/validate_repository.py
git diff --check
git status --short
```

Requiere Python 3.11+ para TOML. El script no usa red, no inicia Spring y no instala paquetes. Si la instantánea local del backend no existe en otro clon, indica que no puede comprobar la preservación histórica; no la inventa. No se debe regenerar para ocultar cambios. Este snapshot pertenece al cierre de la fase 1; una fase futura que autorice cambios de backend deberá revisar ese criterio explícitamente.

## Árbol de entrega

```text
airwise/
├── AGENTS.md
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── .gitignore
├── .codex/
│   ├── config.toml
│   └── agents/
│       ├── backend.toml
│       ├── frontend.toml
│       ├── database.toml
│       ├── security-qa.toml
│       ├── devops.toml
│       └── documentation.toml
├── .agents/skills/
│   ├── task-planning/SKILL.md
│   ├── api-integration/SKILL.md
│   ├── database-migrations/SKILL.md
│   ├── testing-and-review/SKILL.md
│   └── documentation-sync/SKILL.md
├── .github/
│   ├── ISSUE_TEMPLATE/bug_report.md
│   ├── ISSUE_TEMPLATE/feature_request.md
│   └── pull_request_template.md
├── backend/                         # Los 10 archivos iniciales, sin modificar
├── planning/
│   ├── ROADMAP.md
│   ├── BACKLOG.md
│   ├── IMPROVEMENTS.md
│   └── CHANGELOG.md
├── docs/
│   ├── user-manual/README.md
│   ├── developer-guide/
│   │   ├── README.md
│   │   ├── TECHNOLOGY_INVENTORY.md
│   │   ├── CODEX_SETUP.md
│   │   └── VALIDATION.md
│   ├── architecture/
│   │   ├── OVERVIEW.md
│   │   └── PROVIDER_EVIDENCE.md
│   ├── api/PROVIDER_POLICY.md
│   ├── security/BASELINE.md
│   └── decisions/
│       ├── README.md
│       ├── 0001-preserve-generated-backend.md
│       ├── 0002-modular-monolith.md
│       └── 0003-provider-boundaries.md
└── scripts/validate_repository.py
```

`.git/` y `.local/` no se incluyen en el árbol de archivos de entrega. No se crearon directorios vacíos ni un proyecto de aplicación nuevo. Se conservaron los tres directorios vacíos del backend generado (`static`, `templates` y `db/migration`) por la instrucción de mantener esa base intacta.

## AIR-014 — comprobación adicional de classloaders

Tras la primera suite de180 pruebas, el proceso Java independiente encontró un fallo que SpringBootTest no reproducía: goteo400 tras8,09s. DevTools había cargado BodyReadDeadline en AppClassLoader y RestartClassLoader; Protocol y filtro no compartían el ThreadLocal. La traza `.local/air014/deadline-classloaders.log` confirma la causa. Se añadió una guarda previa al bind por identidad real del handler/loader y una regresión con URLClassLoader aislado, sin puentes globales, reflexión propia, cambio del main o retirada de la dependencia.

Receta corregida: `-Dspring.devtools.restart.enabled=false` en la JVM, antes del main; application-demo.properties desactiva además defaults de desarrollo. Java independiente/curl repetido con DevTools presente: cuatro estados esperados y goteo400 en5,01s. Arranque negativo con restart habilitado: mensaje fijo de guarda y Spring abortado sin puerto abierto, `.local/air014/restart-guard-results.json`. DevTools RestartLauncher devolvió código0 a pesar del fallo; no se confunde con un contexto arrancado. Todos los procesos de verificación se detuvieron. La suite final se repitió desde limpio después de esta guarda, con el total indicado en el cierre AIR-014.

AIR-025: cierre verificado26/11/2026 tras QA conforme. `py -3.14 scripts/validate_repository.py` exit0 (451 destinos/22 tareas/6 roles/5 skills); `git diff --check` exit0; guard local de alcance exit0,218 archivos trackeados y208 protegidos intactos, informe histórico77070 bytes preservado como prefijo exacto. La primera validación detectó en AIR-024 la etiqueta «Evidencia histórica» en vez de «Evidencia»; se normalizó solo la etiqueta sin alterar hechos o estado. Limpieza de los dos pares Java/Vite propios y de ambas sesiones de navegador confirmada; la limitación visual permanece. Sin código backend/config/deps/CI/Docker o proveedores.
