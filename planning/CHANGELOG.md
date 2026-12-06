# Changelog

## Unreleased

### 2026-12-06 — AIR-030: bootstrap limpio verificado

- Comprobada exportación limpia del código con caches Wrapper/Maven/npm inicialmente vacías y aisladas; sin clon remoto, artefactos históricos o configuración privada necesaria.
- Checksum mínimo del Wrapper derivado del ZIP contrastado con SHA512 oficial Apache; pruebas positiva/negativa reales, sin cambiar versión/POM/dependencias.
- Ejecuciones4/12: clean verify online/offline/literal con280tests cadauno, JAR ejecutable; npm ci/type/lint/113PASS+1omitida/build, UI/HTTP/browser y arranque posterior offline correctos. Fallo inicial de lint por frontera Git de la exportación resuelto sin cambiar reglas o producto.
- Quick start JAR/Vite en dos terminales y documentación sincronizada; sin scripts de producto innecesarios. Salvedad de234entradas del target original recompiladas/diferentes(6auxiliaresausentes), aceptada por el usuario: se conserva el estado actual sin restauración y no se afirma inmutabilidad completa.
- AIR-023/AIR-024 siguen Bloqueadas, AIR-022 aplazada; sin commit/push o publicación. Cierre verificado: guard314fuentes y8931runtimeintactos+234excepciones aceptadas, validador documental/diff correctos y limpieza solo de recursos propios. AIR-032/IMP-016 Propuesta, sin iniciar.

### 2026-12-04 — AIR-031: limpieza de archivos prescindibles

- Eliminadas 37 copias PNG idénticas por SHA-256; 94 imágenes únicas conservadas. Enlaces y tres manifiestos apuntan a archivos canónicos, con alias de procedencia y los 97 eventos originales intactos. Las cifras históricas de capturas no se reescriben.
- Retiradas dos cachés npm locales, dos directorios de bytecode Python y frontend/dist: 1419 archivos y 304076239 bytes de contenido retirado en total (289,99 MiB, tamaño lógico). Se mantienen dependencias instaladas, caché Maven, clases backend y evidencias de tareas bloqueadas.
- Sin cambios de producto, dependencias, configuración o proveedores; verificaciones de referencias/hashes/documentación y diff-check, sin repetir pruebas funcionales históricas ni hacer commit/push.

### 2026-12-02 — AIR-029: exploración de escenarios demo

- Promovida IMP-012: tres búsquedas principales y tres estados diferenciados, definición central ligada al corpus, carga compartida con ejemplo sin HTTP y contexto anterior explícito.
-20regresiones nuevas;113PASS/1opt-inomitida, typecheck/lint/build0; integraciónUI separada1PASS/6HTTP,12HTTP generales y10HTTP de presets/comparaciones correctos. Anuncio obsoleto al cambiar modalidad corregido y reverificado.
-27PNG reales con metadatos:2antes,18después aceptadas y7parciales de intento fallido de harness conservado.275acciones posteriores correctas; cinco anchos, teclado, contraste/axe parcial y guía de estimaciones ilustrativas. No certificaciónWCAG ni bootstrap limpio.
- F004 enlazado a resolución, documentación sincronizada; AIR-030/IMP-015 soloPropuesta de reproducibilidad. Backend/REST/fixtures/deps/CI/Docker/proveedores intactos, sin commit/push. AIR-023/AIR-024 permanecen Bloqueadas.

### 2026-12-02 — AIR-028: comparador inteligente

- Promovida IMP-011: selección con contexto, criterio respondido visible, métricas paralelas y modo/desglose de estimaciones accesible, conservando recomendaciones del servidor y grupos/monedas/unknown.
- Doce regresiones nuevas y un caso503/reintento;93tests/1opt-inomitida, typecheck/lint/build e integraciónHTTP/UI correctos. Regresión de nombre accesible corregida en fuente sin debilitar tests, errores asociados al control correspondiente.
-49PNG reales con metadata y comparación de altura honesta (aumenta);706acciones posteriores correctas,2/3/4,empates/EURUSD/40+0/missing. Sin certificaciónWCAG; pulido móvil queda PropuestaP3.
- Documentación/trazabilidad actualizadas; AIR-029/IMP-012 soloPropuesta. Sin backend/REST/fixtures/deps/CI/Docker/proveedores, commit o push; AIR-023/AIR-024 siguen Bloqueadas.


### 2026-11-30 — revisión post-AIR-027 y preparación de propuesta

- Revisados producto/contratos/UX y ejecución local:280testsbackend,80frontend/1opt-inomitida, HTTP/UI y326acciones CLI con21capturas actuales; límites separados de la evidencia histórica.
- Registrados hallazgos estables y evidencias con metadatos/condiciones; protocolo permanente enlazado desde acuerdos y flujo de trabajo, sin duplicar DoD ni tocar skills.
- Consolidado arranque conjunto PowerShell con caché existente y corregido inventario documental de pruebas; sin cambios de código de producción.
- Preparado AIR-028 solo como Propuesta para IMP-011; IMP-012/013 independientes. AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas. Sin implementación del comparador, proveedores, instalaciones, Docker, commit o push.


### 2026-11-29 — AIR-027: resultados, filtros y tarjetas

- Promovida IMP-010: horarios/IATA/fechas por trayecto, precio único con alcance/evidencia/vigencia, selección nativa y detalles completos; observaciones diferenciadas.
- Filtros plegables y sidebar desde65rem; ocho campos, borrador/aplicados, orden y página explícitos, sin consultas automáticas ni cambiar reglas/REST.
- Diez regresiones nuevas;80tests/1opt-inomitida, typecheck/lint/build e integracionesHTTP/UI correctos.20PNG reales y medición comparable: tarjeta375 reduce12.22%; escritorio aumenta4.91%, documentado.
- QA independiente y revisiones responsive/contraste/teclado/axe acotadas; etiqueta ARIA redundante corregida. Sin certificar WCAG completa; cierre verificado501destinos/24tareas,216archivos protegidos intactos y diff-check0. Sin backend/fixtures/deps/CI/Docker/proveedores, commit o push.


### 2026-11-28 — AIR-026: sistema de diseño y página principal

- Cierre verificado:470 enlaces/23 tareas, diff-check0 y211 archivos protegidos intactos; nueve capturas reales. AIR-023/AIR-024 siguen Bloqueadas.

- Tokens CSS semánticos con aliases existentes; cabecera móvil compacta, introducción más breve y formulario protagonista, conservando identidad y transparencia demo.
- Modalidad nativa al principio y formulario/landmark nombrados; reglas y payloads intactos. Dos regresiones nuevas;70 tests ordinarios y1 opt-in omitida, integraciones aparte satisfactorias, typecheck/lint/build0.
- Nueve capturas reales nuevas y comprobaciones responsive/teclado/contraste acotadas documentadas, sin afirmar WCAG completa. Sesión y procesos propios cerrados; sin backend/deps/CI/Docker/proveedores o commit/push.


### 2026-11-26 — AIR-025: concordancia de textos dinámicos

- Promovida IMP-009: corregidos contador visible y anuncio accesible singular/plural sin cambiar filteredCount; utilidad mínima compartida y concordancias equivalentes justificadas.
- Añadidos15 casos de regresión;68 pruebas frontend satisfactorias y1 integración opt-in omitida. Typecheck/lint/build correctos; QA conforme. Revisión visual intentada sin evidencia válida por límites del entorno local, documentada sin capturas ficticias.
- AIR-023/AIR-024 permanecen Bloqueadas; seguimiento AIR-024 archivado íntegro. Sin backend, dependencias, contratos, estilos, CI, Docker, proveedores, commit o push.


### 2026-11-26 — consolidación y verificación final del diagnóstico AIR-024

- Integrados el informe y dictámenes previos y sincronizados los cinco documentos previstos, conservando las operaciones Docker del25/11 con sus fechas reales.
- Verificados integridad de producto/herramientas/evidencias, informe histórico íntegro, enlaces y diff-check sin incidencias. Sin reejecutar auditoría, suites, proveedor o lifecycle Docker.
- AIR-024 y AIR-023 permanecen Bloqueadas; checkpoint conservado y propuesta de otro reinicio pendiente de permiso específico. Sin instalación, modificación de producto, commit o push.


### 2026-11-25 — recuperación Docker AIR-024 y sincronización del bloqueo

- Registrados los intentos previos de adquisición/inicio y la recuperación controlada actual, conservando informes, entradas y evidencia Windows originales.
- Ejecutadas las consultas de Docker/WSL y un único reinicio oficial con timeout: terminación inesperada, motor Linux no disponible y pipe ausente después. Documentado que info0 con campos vacíos/stderr no acredita salud; causa raíz sin demostrar y limitación del entorno mínimo separadas de hechos.
- Sincronizados informe, VALIDATION, backlog y roadmap: AIR-024/AIR-023 Bloqueadas; imagen ya autorizada, ambos CLI Linux sin ejecutar y seguimiento conservado. Sin cambios de producto, herramientas instaladas, reset/prune/borrado, proveedores, commits o push.


### 2026-11-24 — AIR-024, diagnóstico de validadores entregado con resolución bloqueada

- Releída skill global íntegra y guía de validación; delegación efectiva a Security & QA, DevOps y Documentation. Identidades/guards y ambos CLI Windows reproducidos sin cambios: exit1 por constantes OS ausentes, antes de validar las entradas.
- Confirmados Docker29.9.3 Linux/amd64 operativo sin imágenes locales, WSL solo docker-desktop sin Node en PATH y Git Bash con Node Windows. CI histórica del mismo HEAD consultada en lectura, sin ejecución nueva ni validadores de la skill.
- Ampliado el [informe canónico](../docs/audits/AIR-023-PRODUCT-AUDIT.md), preservando íntegros el informe anterior y los artefactos estáticos. Sincronizados validación/planificación; AIR-024 y AIR-023 Bloqueadas hasta autorizar un runtime adicional y obtener ambos PASS oficiales. Plan local de imagen Node24 y contenedores limitados preparado, sin descargarlo ni ejecutarlo.
- Sin cambios de producto, dependencias, infraestructura, skill global, proveedores, instalaciones, commits o push. Diagnóstico no equivale a certificación de seguridad.


### 2026-11-24 — continuación integral AIR-023 entregada con bloqueo de cierre

- Conservado el informe estático íntegro y sus artefactos; incorporadas ejecuciones reales21–24/11 de demo,280pruebas backend,53frontend y caso opt-in HTTP separado, typecheck/lint/build e integración de los tres endpoints.
- Documentada revisión real Chrome: flujo de búsqueda/comparación,375/768/1440, teclado, axe con controles incompletos, métricas de desarrollo y tamaños comprimidos teóricos. Root completó carga/vacío/parcial/503 y conservó cinco capturas inspeccionadas sin alteración.
- Registrado AIR023-V01: concordancia «1 alternativas», gravedad baja/P3, IMP-009 Propuesta sin implementar. No se confirma vulnerabilidad nueva ni conformidad WCAG completa.
- Ambos validadores oficiales siguen código1 en Windows; AIR-023 Bloqueada y protocolo incomplete, con AIR-024 PropuestaP1 para resolver entorno sin quitar guards. Sin instalaciones, APIs, cambios de producto/infraestructura, commits o push.
- Cerrados la sesión de navegador y los servidores propios, con identidad de procesos comprobada y puertos8080/5173libres. Se conserva seguimiento recuperable para el bloqueo pendiente.
- Validador documental y guard propio satisfactorios:166archivos/43artefactos/11docs anteriores preservados, histórico exacto,5capturas idénticas,165enlaces/37anclas,437destinos globales y21tareas; diff-check0. Sin equivalencia con los CLI oficiales bloqueados.

### 2026-11-21 — continuación de auditoría integral AIR-023 en curso

- Reabierto AIR-023 por petición expresa para ejecutar demo local/pruebas existentes y completar revisión visual, responsive, accesible, funcional y de rendimiento, sin modificar producto ni infraestructura.
- Conservados informe y artefactos estáticos anteriores; evidencias nuevas en continuación separada. El cierre previo se limita a entrega parcial, con protocolo security-audit incomplete por validadores Windows.
- Delegadas realmente revisión Frontend, Backend y Security & QA; consolidación documental y verificaciones finales pendientes. Sin correcciones autorizadas, APIs externas, instalaciones globales o commits/push.

### 2026-11-21 — entrega parcial de auditoría de seguridad AIR-023

- Entregado [informe AIR-023](../docs/audits/AIR-023-PRODUCT-AUDIT.md) sobre frontend/backend, configuración y dependencias mediante security_qa y skill global security-audit; origen/huella y restricciones registrados.
- Cuatro reconocimientos, seis hunters y tres críticos: 28 unidades/39 checks fuente,151archivos y3árboles. Dos huecos de cobertura detectados y revisados, cero candidatos o vulnerabilidades confirmadas; recomendaciones/riesgos futuros separados, sin autorizar implementaciones correctivas ni certificar ausencia de vulnerabilidades.
- Ejecución del proyecto omitida al no acreditarse el sandbox OS completo. Ambas CLI oficiales bloqueadas por no-follow/nonblocking enWindows; protocolo estricto **incomplete**, comprobación semántica adicional PASS sin sustituirlo. Artefactos internos ignorados e informe versionable, sin herramientas nuevas.
- AIR-023 Hecha solo para la entrega parcial permitida; revisión Orchestrator e integridad/enlaces/diff satisfactorios,166archivos protegidos; de15documentos previos,11idénticos y4rutas de planificación/validación actualizadas conservando su contenido anterior. AIR-022 sigue Propuesta. Sin código, APIs, producción, commits o push.

### 2026-11-20 — diseño de persistencia AIR-017 completado

- Decidida persistencia progresiva: demo sin PostgreSQL/ledger activo; consumo real, incluso un nodo, exige estado durable; varios procesos comparten el mismo almacén autoritativo. Sin aprovisionar servicios.
- Añadidos diseño conceptual de cuatro grupos, guard transaccional compartido, reserva/ARMED/idempotencia/recuperación y ADR-0009; preferencia futura JDBC explícito frente a elegir JPA por defecto. Ninguna tabla, Java, SQL ejecutable o migración generados.
- Matriz de19casos futuros separa unitarios, integración PostgreSQL, dos procesos/crash/restore y seguridad;42tests sintéticos/280previos no acreditan esas garantías. Propuesta AIR-022 sin iniciar.
- Revisiones Database/Backend/QA/DevOps conformes, Documentation sincronizada y validación documental/hash/diff satisfactoria;166archivos previos intactos. AIR-017 Hecha solo como diseño. Permisos de proveedores y estado operativo durable siguen pendientes; sin APIs, dependencias, commits/push o implementación posterior.

### 2026-11-19 — promoción IMP-008 y núcleo sintético AIR-021 completado

- Autorizado núcleo Java puro de admisión y estimación con dobles; contratos de cuota/intentos/coste, ledger atómico limitado y estados explícitos. Sin conectar al demo ni añadir dependencias o transporte.
- ADR-0008 delimita memoria compartida en un escenario sintético y bloqueo de recuperación/multiproceso/uso real. Durabilidad futura vinculada a AIR-017, sin tablas, JPA, Flyway o infraestructura.
- Implementadas5clases y4clases de tests; Wrapper offline clean compile,42tests específicos y regresión limpia280/0fallos/0errores/0omitidas. Corregida carrera de reloj encontrada por QA, con regresión; revisiones Database/DevOps/Security & QA conformes y documentación sincronizada.
- Base previa, frontend, POM, Wrapper y endpoints preservados, sin dependencias nuevas. AIR-021 Hecha tras comprobaciones de alcance/documentación; cambios previos AIR-019 preservados, sin commits/push o consumo de proveedores. Durabilidad y permisos reales siguen pendientes.

### 2026-11-19 — ampliación AIR-019 según adjunto detallado

- Añadidas clasificación PENDIENTE DE ACLARACIÓN para ambos proveedores y tabla de usos previstos, prohibiciones y dudas específicas, sin convertir condiciones provisionales en permisos.
- Incorporada matriz técnica de11capacidades con PoC/documentación/contrato separados y estimaciones de fases para1/3orígenes. Inspección real de interfaces y DemoSearchService sin cambios de código; no existe coordinación genérica real habilitable por un flag.
- Precisados topes diarios/mensuales por operación y agregados de cuenta, ventanas UTC/ciclo comercial, reservas inciertas, concurrencia, fallo de registro y exclusión de credenciales/llamadas de proveedores en tests/CI. Todo es diseño, con0intentos y0€ autorizados.
- Registrada IMP-008 como propuesta de núcleo sintético, sin iniciar desarrollo. Preservadas las entregas anteriores AIR-019/020 y evidencias históricas; revisión/validación de esta ampliación en su registro propio.

### 2026-11-19 — workflow local de CI AIR-020

- Añadido `.github/workflows/ci.yml` con tres jobs: validador documental Python, compilación/tests backend mediante Wrapper y frontend con instalación por lockfile, tipos, lint, tests y build.
- Acciones oficiales fijadas por SHA completo; permisos de lectura, checkout sin persistir credenciales, topes temporales y cancelación por referencia. Sin cachés compartidas, artefactos publicados, despliegue ni secretos de proveedores. Logger de contraseña temporal limitado por argumento de pruebas, sin modificar backend.
- Verificados localmente 238 tests backend, 53 frontend con 1 integración opt-in omitida, npm ci autorizado, typecheck/lint/build, parser YAML y política. DevOps revisó fuentes oficiales y entrega sin bloqueos; documentación y contribución sincronizadas.
- AIR-020 Hecha para preparación local. GitHub/Linux y descarga de herramientas en runner pendientes; sin activación remota, commits/push ni gasto de API. Integridad de aplicación/configuración conservada; evidencia en [VALIDATION](../docs/developer-guide/VALIDATION.md).

### 2026-11-19 — investigación documental AIR-019 completada

- Documentadas condiciones de Travelpayouts Data API y SerpApi Google Flights desde fuentes oficiales públicas, con fecha, alcance acreditado, inferencias y dudas en la [evaluación de proveedores](../docs/api/PROVIDER_ASSESSMENT.md). AIR-019 Hecha tras revisión independiente sin bloqueos y validación documental/local; las dudas externas siguen bloqueando la habilitación real.
- [ADR-0007](../docs/decisions/0007-real-provider-admission.md) mantiene DEMO como única fuente habilitada y los proveedores reales UNVERIFIED, sin adaptadores. Las dudas de publicación, retención, reutilización y cuota bloquean una habilitación posterior.
- Definido un plan documental de consumo de 0 €, pendiente de implementación autorizada. Sin llamadas API/cuenta/continuaciones, contactos, cambios de producto, versión publicada ni siguiente fase iniciada.
- Preservados por SHA-256 los 153 archivos de código/configuración al inicio de AIR-019 y los artefactos previos de revisión AIR-018. Validador y diff-check satisfactorios; evidencia y límites en [VALIDATION](../docs/developer-guide/VALIDATION.md).

### 2026-11-18 — frontend demo AIR-018 completado

- Creado `frontend/` con el generador oficial React/TypeScript/Vite e instalación local reproducible mediante lockfile. Dependencias de pruebas añadidas; se conserva Oxlint del template sin añadir ESLint.
- Implementados cliente HTTP separado, estado transitorio, navegación por anclas, CSS propio, búsqueda/filtros/páginas, selección y comparación con estimaciones. ADR-0006 registra dependencias justificadas, alternativas aplazadas y límites de operación.
- Guía frontend, manual e inventario sincronizados; integración HTTP local real separada de componentes simulados y revisión asistida en navegador. AIR-018 Hecha tras revisión independiente conforme, sin cambios backend, proveedores, publicación ni versión publicada.
- Verificados 53 casos ordinarios, sin fallos y con 1 integración opt-in omitida; esa integración ejecutada aparte pasa con 6 peticiones reales desde App/jsdom. Cliente HTTP real verificado con 12 peticiones; typecheck, build y Oxlint satisfactorios, repetidos tras corregir CSS donde correspondía.
- Completadas 18 comprobaciones asistidas en Chrome real headless: flujos, teclado, estados y cinco viewports. Corregido contraste efectivo del antetítulo (ISSUE-001, 1,97→8,31:1); ocho auditorías posteriores sin violaciones y una regla incompleta de nodos decorativos revisados manualmente. No se afirma zoom nativo, suite E2E completa o certificación WCAG.

### 2026-11-17 — motor de comparación demo AIR-015

- Implementado POST /api/v1/demo/comparisons: selección servidor de2–4 ofertas sin depender de filtros/páginas, cuatro primarias, grupos compatibles, rankings de competición y recomendaciones limitadas a EVALUABLE_GROUP.
- Estimaciones terrestres explícitas, subtotales de componentes seleccionados, null/cero diferenciados y vigencia/desempates explicados; sin FX, puntuaciones opacas o ganador global entre grupos. Parcialidad operativa conserva causas mediante warning seguro sin ampliar schema.
- Security habilita solo la nueva combinación POST exacta y preflight, conservando CSRF específico, CORS, cuotas, JSON, errores y plazo de lectura. Moneda admitida pero incompatible produce INVALID_COMBINATION conforme a CT-26.
- Wrapper offline clean test:238 pruebas, cero fallos/errores/omitidas;24 comprobaciones con Java independiente/curl y ejemplos capturados. Sin dependencias nuevas, cambios del POM/Wrapper/base protegida o corpus, persistencia, APIs externas, commits o push. No se publica versión ni se inicia AIR-018.

### 2026-11-16 — buscador REST demo AIR-014 completado

- Perfil demo explícito, guardas antes de conexiones, catálogo GET y búsqueda POST sobre DEMO; corregida O-01. DTO HTTP separados, validación estricta, filtros, orden, páginas y causas parciales conservadas.
- Security restrictiva para dos rutas, sin sesión/login, CORS por allowlist, CSRF específico, Actuator cerrado, errores/cabeceras uniformes y admisión acotada. Comparación sigue denegada y AIR-015 sin iniciar.
- Wrapper offline `clean test`: 181 pruebas satisfactorias; HTTP real, chunked, bytes/concurrencia/ERROR GET y POST, proceso Java independiente y curl comprobados. POM/Wrapper/base generada intactos en esta tarea; sin APIs ni nuevas dependencias.
- Corregido el plazo total de lectura lenta mediante NIO demo; goteo, framing incompleto y desconexión probados. HTTP/1.1 local únicamente, TLS/HTTP2 pendientes; ADR-0005 registra decisión y consecuencias. `package` offline no generó JAR por plugin ausente en caché; no se descargó ni alteró configuración para eludirlo.

### 2026-11-13 — diseño de seguridad y pruebas AIR-016

- Definidos permisos exactos, denegación por defecto, gate anterior a CSRF, CORS, errores/cabeceras, cierre Actuator y cotas operativas. Perfil demo y guardas de persistencia diseñados con APIs reales Boot 4.1.2/Security 7/Jackson 3.
- Revisiones reales de security_qa y backend; documentada O-01 de capacidades como desviación funcional interna de prioridad baja. Matriz de 49 casos distingue pruebas históricas de controles HTTP/runtime pendientes.
- Solo documentación y comprobaciones estáticas, sin modificar backend/configuración ni repetir los tests de AIR-013. AIR-014/015 no iniciadas.

### 2026-11-13 — proveedor demo AIR-013

- Implementados modelos inmutables, puerto independiente y proveedor demo sin red, con identidad SHA-256 y corpus sintético versionado: 11 escenarios/16 registros, incluidas escalas, empates, monedas, desconocidos, caducidad y estados vacíos/fallidos/parciales.
- Añadidos 61 casos nuevos automatizados; el total con el contexto conservado es 62, todos satisfactorios. Compilación y tests mediante Wrapper offline; validador documental satisfactorio. Revisión real de backend/security_qa integrada.
- Preservados todos los archivos backend anteriores, POM, Wrapper, configuración y script validador. HTTP, frontend, comparación, wiring demo y persistencia siguen pendientes.

### 2026-11-12 — contratos AIR-012

- Ratificados contratos airwise-v1 de búsqueda, vuelos/precios, proveedores y tres operaciones HTTP, con 18 ejemplos sintéticos y 37 casos de contrato previstos. Separados itinerario completo, observación parcial y desconocidos; definidos identidad estable, estados/errores, cotas, grupos y desempates explicables.
- Revisiones reales de backend y security_qa conformes tras integrar precisiones. Validador y comprobación documental de ejemplos satisfactorios; backend y script validador preservados. Paquetes e incremento vertical propuestos; opciones de arranque demo documentadas sin configurar ni implementar componentes.

### 2026-11-12 — diagnóstico AIR-011

- Tras autorización expresa, ajustado únicamente el test de contexto para el demo sin persistencia y corregido el alcance del validador. Maven Wrapper test y validador completados con código 0; cinco regresiones aisladas satisfactorias. AIR-011 Hecha para ese alcance. Se conserva el diagnóstico fallido inicial y el snapshot histórico de los diez archivos.

- En el diagnóstico inicial se verificaron Temurin 21.0.12, Wrapper Maven 3.10.0, Boot 4.1.2 y árbol resuelto con Jupiter 6.0.3. Compilación correcta y test de contexto reproducido con error DataSource. En esa etapa AIR-011 quedó Bloqueada hasta autorizar su corrección.
- Registrado el límite del validador histórico ante salidas de target y contrastada por separado la integridad de los archivos originales.

### 2026-11-11 — organización y diseño

- AIR-010: acordado MVP demo ida/ida-vuelta y cuatro módulos, dominio, proveedores, comparación, HTTP conceptual, UX, seguridad y persistencia aplazada; ADR-0002/0003 aceptados con historial y ADR-0004 añadido. Análisis reales de backend, database, frontend y security_qa; sin implementación.
- Generalizadas las restricciones de AGENTS por autorización de tarea; backend y validador preservados, con propuesta documentada de evolución del chequeo histórico.

- Inventariado el backend Initializr existente sin cambiar sus archivos.
- Añadidas instrucciones raíz, configuración local de seis especialistas y cinco skills de procedimiento.
- Preparados roadmap, backlog con Definition of Done, mejoras propuestas y documentación inicial con ADR.
- Añadidas plantillas GitHub y proceso de contribución/seguridad, sin pipelines.
- Preparada validación local de metadatos, enlaces, planificación y preservación; resultados en [VALIDATION.md](../docs/developer-guide/VALIDATION.md).
- Aplicadas diez exclusiones preventivas para temporales, nombres de credenciales e informes privados antes del primer commit; actualizado el informe con AIR-006 y la revisión real de `security_qa`, conservando la evidencia histórica y el backend original.

No hay versión publicada. `backend:0.0.1-SNAPSHOT` es la coordenada generada, no una release de Airwise. Existe el primer commit local `439826c`; AIR-010 no hace commits, push, despliegues ni llamadas a las APIs de vuelos.

AIR-025: cierre verificado26/11/2026 tras QA conforme. `py -3.14 scripts/validate_repository.py` exit0 (451 destinos/22 tareas/6 roles/5 skills); `git diff --check` exit0; guard local de alcance exit0,218 archivos trackeados y208 protegidos intactos, informe histórico77070 bytes preservado como prefijo exacto. La primera validación detectó en AIR-024 la etiqueta «Evidencia histórica» en vez de «Evidencia»; se normalizó solo la etiqueta sin alterar hechos o estado. Limpieza de los dos pares Java/Vite propios y de ambas sesiones de navegador confirmada; la limitación visual permanece. Sin código backend/config/deps/CI/Docker o proveedores.
