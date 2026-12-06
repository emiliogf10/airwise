# Backlog de Airwise

Fuente de estado del trabajo. Las tareas futuras necesitan una petición autorizada; el backlog no concede por sí mismo permiso para ejecutarlas. El responsable es un rol funcional, no una afirmación de que se haya invocado un subagente.

## Estados y prioridades

Estados: **Propuesta** (sin aprobar alcance), **Pendiente** (definida, sin iniciar), **En curso**, **En revisión**, **Bloqueada**, **Hecha**, **Cancelada**. Prioridades: **P0** intervención inmediata/bloqueo esencial; **P1** antes del siguiente hito afectado; **P2** mejora importante posterior; **P3** secundaria; **P4** oportunidad futura. No equivalen a gravedad ni autorizan implementación; ver [protocolo de revisión](../docs/developer-guide/REVIEW_PROTOCOL.md).

Transiciones: Propuesta → Pendiente cuando se acuerde alcance; Pendiente → En curso al autorizar su ejecución y comprobar dependencias; En curso → En revisión con entrega y evidencia; En revisión → Hecha solo tras la DoD. Cualquier estado activo puede quedar Bloqueada con causa y condición para reanudar; vuelve al estado activo al resolverse. Una revisión fallida vuelve a En curso. Cancelada conserva motivo e historial. No se marca Hecha por tener archivos o un plan.

## Definition of Done

- Alcance y criterios de la tarea satisfechos; dependencias o excepciones justificadas.
- Resultado revisable, sin cambios ajenos ni credenciales, y con errores/desconocidos correctamente representados.
- Verificaciones pertinentes ejecutadas y registradas con resultado; límites y pruebas no ejecutadas explícitos. Para documentación basta comprobar fuentes, formatos, enlaces y coherencia; no inventar tests de producto.
- Documentos/ADR afectados y este backlog sincronizados. No confundir configuración escrita con disponibilidad o invocación comprobada.
- Autorizaciones específicas respetadas, sin gasto de API, publicación o cambios globales no permitidos.

## Fase 1 — entrega organizativa

### AIR-001 — Inventariar y preservar el backend generado

- Descripción: inspeccionar POM, estructura, código generado, wrapper y herramientas sin alterar backend/.
- Prioridad: P0.
- Estado: Hecha.
- Responsable: Backend Agent.
- Dependencias: ninguna.
- Aceptación: distinguir dependencias declaradas/resueltas y stack previsto; verificar preservación de todos los archivos iniciales.
- Evidencia: [inventario](../docs/developer-guide/TECHNOLOGY_INVENTORY.md) y [validación](../docs/developer-guide/VALIDATION.md); inspección XML/archivos y comparación SHA-256, sin compilar ni arrancar Spring.

### AIR-002 — Establecer documentación y planificación inicial

- Descripción: preparar README, manuales iniciales, ADR, roadmap, backlog, mejoras y changelog sin documentar funciones inexistentes.
- Prioridad: P0.
- Estado: Hecha.
- Responsable: Documentation Agent.
- Dependencias: AIR-001.
- Aceptación: enlaces internos válidos, estados reales, decisiones aceptadas/propuestas distinguidas y DoD operativa.
- Evidencia: documentos enlazados desde [README](../README.md) y resultados del validador en [VALIDATION.md](../docs/developer-guide/VALIDATION.md).

### AIR-003 — Preparar instrucciones, agentes y skills compatibles

- Descripción: configurar coordinador, seis especialistas y cinco procedimientos locales usando formatos oficiales.
- Prioridad: P0.
- Estado: Hecha.
- Responsable: Orchestrator Agent.
- Dependencias: AIR-001.
- Aceptación: TOML válido, metadatos de skills correctos, delegación selectiva y estado de disponibilidad expresamente documentado; sin cambios globales.
- Evidencia: [configuración Codex](../docs/developer-guide/CODEX_SETUP.md), [AGENTS](../AGENTS.md) y validación de archivos. No se declara invocación de especialistas; esa comprobación separada está en AIR-006.

### AIR-004 — Preparar contribución y plantillas GitHub

- Descripción: establecer proceso de revisión, convenciones de commits, incidencias y PR, con política de seguridad inicial.
- Prioridad: P1.
- Estado: Hecha.
- Responsable: DevOps Agent.
- Dependencias: AIR-002.
- Aceptación: plantillas locales utilizables, sin workflows, commits, push, publicación ni contactos inventados.
- Evidencia: [CONTRIBUTING](../CONTRIBUTING.md), [SECURITY](../SECURITY.md) y `.github/`; ningún pipeline generado.

### AIR-005 — Verificar la entrega organizativa

- Descripción: comprobar estructura, metadatos, enlaces, coherencia AIR, ausencia de secretos y preservación del backend.
- Prioridad: P0.
- Estado: Hecha.
- Responsable: Security & QA Agent.
- Dependencias: AIR-001, AIR-002, AIR-003, AIR-004.
- Aceptación: validador local sin errores; resumen con resultados reales y limitaciones, sin APIs de vuelos ni desarrollo de producto.
- Evidencia: `scripts/validate_repository.py` terminó con RESULTADO CORRECTO: seis TOML de especialistas, cinco skills, 59 enlaces locales, 17 tareas y diez archivos backend preservados; límites del chequeo documentados en [VALIDATION.md](../docs/developer-guide/VALIDATION.md).
- Seguimiento previo al primer commit (11/11/2026): revisión real de `security_qa` sobre 47 candidatos sin secretos ni datos privados detectados; aplicadas diez exclusiones preventivas al `.gitignore` raíz y actualizado el informe de validación sin eliminar la evidencia inicial. `py -3.14 scripts/validate_repository.py`, comprobación de enlaces, `git diff --check` y pruebas de `git check-ignore` satisfactorios; los 47 candidatos se conservan y los diez archivos backend mantienen sus SHA-256. Sin compilaciones, cambios del backend, instalaciones, llamadas a proveedores ni operaciones de escritura en Git.

### AIR-006 — Confirmar selección e invocación de agentes en una sesión nueva

- Descripción: comprobar que una sesión IDE del proyecto confiable descubre y puede seleccionar los seis agentes y las cinco skills, sin implementar producto.
- Prioridad: P2.
- Estado: Hecha.
- Responsable: Orchestrator Agent.
- Dependencias: AIR-003.
- Aceptación: evidencia de catálogo/selección o prueba acotada de un especialista; distinguir límites de la sesión actual y no invocar todos automáticamente.
- Evidencia: 11/11/2026, los seis especialistas expuestos en `collaboration.spawn_agent.agent_type`, con descripciones coincidentes con sus TOML; invocación real de `backend` en `/root/air006_backend_readonly`, confirmada por `list_agents` como `completed` y por su informe final. Dos lecturas con código 0 (`chunk_id=3165b7` y `c16188`): Java 21, Spring Boot 4.1.2 y 15 dependencias declaradas. Las cinco skills figuran en el catálogo de esta sesión. `py -3.14 scripts/validate_repository.py` dio código 0 y RESULTADO CORRECTO: seis TOML, cinco skills, 60 enlaces, 17 tareas y diez archivos backend preservados mediante SHA-256. Revisión de fuentes, documentos y límites completada; DoD satisfecha tras pasar por En curso y En revisión. Mecanismo, informe, trazabilidad y límites en [CODEX_SETUP.md](../docs/developer-guide/CODEX_SETUP.md).
- Límites al cierre de AIR-006: ejecución individual de los otros cinco sin probar entonces; el seguimiento de AIR-010 registra después `frontend`, `database` y `security_qa`. Selector visual y otras sesiones/clientes no verificados. No se invocaron todos ni se ejecutaron compilaciones, instalaciones o APIs externas; backend preservado.

## Diseño y fases posteriores

AIR-010 autoriza únicamente análisis y documentación de diseño. Las tareas de implementación, validación ejecutable e integración posteriores necesitan petición expresa.

### AIR-010 — Validar alcance MVP y arquitectura modular

- Descripción: acordar MVP demo ida/ida-vuelta, módulos, dominio, persistencia, proveedores, comparación, contratos HTTP conceptuales, UX y riesgos; convertir propuestas relevantes en decisiones de diseño.
- Prioridad: P0.
- Estado: Hecha.
- Responsable: Orchestrator Agent.
- Dependencias: AIR-001, AIR-002, AIR-005.
- Aceptación: límites funcionales explícitos; cuatro módulos sin sobreingeniería; dominio para ida/ida-vuelta, tiempos y dinero; proveedores/capacidades diferenciados; reglas de comparación; persistencia justificada; contratos HTTP conceptuales coherentes; riesgos/pruebas; roadmap/backlog y documentos verificables. Sin código, BD, llamadas externas o estructuras vacías.
- Evidencia: 11/11/2026, dependencias AIR-001, AIR-002 y AIR-005 satisfechas; análisis real de `backend`, `database`, `frontend` y `security_qa`, todos de solo lectura. Diseño integrado en [OVERVIEW](../docs/architecture/OVERVIEW.md), MODULES, DOMAIN_MODEL, PROVIDERS, TRAVEL_COST_ENGINE, API_DESIGN y BASELINE; ADR-0002/0003 aceptados con historial y ADR-0004 añadido. `security_qa` revisó el diseño y confirmó resueltas sus dos observaciones. `py -3.14 scripts/validate_repository.py`: código 0, RESULTADO CORRECTO (101 enlaces, seis TOML, cinco skills, 17 tareas, diez archivos backend con SHA-256 preservados); `git diff --check` código 0 y revisión de archivos nuevos sin errores. Diez criterios, comandos y trazabilidad en [VALIDATION](../docs/developer-guide/VALIDATION.md); DoD satisfecha tras En curso y En revisión. Validador, backend, HEAD e índice preservados. Sin ejecutar AIR-011 ni otras tareas.

### AIR-011 — Validar construcción y entorno del backend existente

- Descripción: comprobar wrapper, dependencias resueltas, versión de Jupiter y requisitos del test de contexto sin sustituir la base.
- Prioridad: P0.
- Estado: Hecha.
- Responsable: Backend Agent.
- Dependencias: AIR-010.
- Aceptación: Wrapper test satisfactorio e inicialización real del contexto demo sin persistencia; exclusión local al test y comportamiento de producción preservado. Validador satisfactorio con artefactos excluidos e histórico conservado. Integración PostgreSQL/JPA/Flyway pendiente explícitamente; documentación y pruebas pertinentes verificadas.
- Evidencia: 12/11/2026, diagnóstico inicial de `backend`, `database` y `security_qa` conservado, con Temurin 21.0.12+8, Wrapper 3.3.4/Maven 3.10.0 y Boot 4.1.2. Tras autorización expresa se modificó solo BackendApplicationTests.java dentro del backend. `mvnw.cmd test` código 0, un test, cero fallos/errores/omitidos; contexto activo, bean BackendApplication y cero DataSources comprobados. Exclusión DataSourceAutoConfiguration compatible con Boot 4.1.2, sin exclusiones adicionales. `py -3.14 scripts/validate_repository.py` código 0, 107 enlaces, seis TOML, cinco skills y 17 tareas; cinco regresiones aisladas del validador satisfactorias. Relectura real de security_qa aprobada. `git diff --check` código 0; snapshot histórico intacto, nueve originales idénticos y test autorizado modificado. Comandos, logs, alcance y limitaciones en [VALIDATION](../docs/developer-guide/VALIDATION.md). DoD satisfecha tras reanudar En curso y pasar por En revisión. AIR-012 sigue Pendiente.
- Límites: se valida el contexto demo configurado en el test. PostgreSQL, JPA y Flyway requieren integración posterior, y el arranque con configuración principal sigue pendiente. El histórico SHA-256 es informativo y las fuentes esenciales continúan comprobándose.

### AIR-012 — Definir contrato normalizado y capacidades de proveedores

- Descripción: separar DTO externo, itinerario, trayectos y ámbito monetario; representar fuente, tiempos, moneda, errores y desconocidos.
- Prioridad: P0.
- Estado: Hecha.
- Responsable: Backend Agent.
- Dependencias: AIR-010, AIR-011.
- Aceptación: campos, tipos, nulabilidad e invariantes de búsqueda, vuelos/precios, puerto/capacidades y DTO HTTP precisos; identidad demo, estados/errores, límites y ejemplos coherentes; sin implementación ni tokens externos en dominio.
- Evidencia: 12/11/2026, contratos airwise-v1, 18 ejemplos JSON y matriz CT-01 a CT-37; delegación real y relecturas conformes de backend y security_qa. Comprobador documental local código 0, 1531 aserciones; validador del repositorio código 0; git diff --check código 0. SHA-256 confirma los 19 archivos backend, validador e índice intactos respecto al inicio; HEAD sin cambios. Puertos/normalización, moneda/ámbito, identidad de segmentos y ranking con TIE_UNRESOLVED revisados. Registro y límites en [VALIDATION](../docs/developer-guide/VALIDATION.md), tipos en [contrato normativo](../docs/architecture/NORMALIZED_CONTRACTS.md), HTTP y ejemplos enlazados desde allí. DoD documental satisfecha tras En curso → En revisión → Hecha. Tests Java de contratos, ejecución demo e integración PostgreSQL/JPA/Flyway pendientes; AIR-013/AIR-016 no iniciadas.

### AIR-013 — Implementar proveedor demo identificado

- Descripción: crear datos sintéticos y adaptador demo explícito como primera fuente de desarrollo.
- Prioridad: P1.
- Estado: Hecha.
- Responsable: Backend Agent.
- Dependencias: AIR-012.
- Aceptación: origen demo visible, fixtures/catálogo/calendario/reloj por versión, resultados e IDs deterministas; ida/ida-vuelta, varios orígenes, vacío, desconocidos, monedas y fallos parciales/totales probados; ningún fallback silencioso; sin red ni BD de negocio.
- Evidencia: 13/11/2026, proveedor demo puro con 32 fuentes Java nuevas, recurso demo-v1 (11 escenarios/16 registros) y cinco clases nuevas de tests. Delegación real backend y revisión security_qa conforme (539229); Orchestrator integra/ejecuta. Wrapper offline clean compile y test con código 0: 33 fuentes compiladas, 62 tests, cero fallos/errores/omitidos, incluido contexto existente. Validador y diff código 0; 38 archivos backend nuevos, preexistentes/POM/Wrapper/configuración/testcontexto intactos, HEAD/índice sin cambios. Escala, ida/vuelta/múltiples orígenes, empates, monedas, desconocidos/cero, parcialidad, caducidad, vacío/fallo, corpus inválido y aislamiento probados. Evidencia y límites en [VALIDATION](../docs/developer-guide/VALIDATION.md), escenarios en [PROVIDERS](../docs/architecture/PROVIDERS.md). Sin REST, comparación, BD ni APIs; AIR-014/015/016 no iniciadas.

### AIR-014 — Implementar búsqueda y normalización con demo

- Descripción: exponer catálogo y búsqueda demo por aeropuertos/fechas bajo contrato aprobado, con validación, filtros, orden, paginación y errores explícitos.
- Prioridad: P1.
- Estado: Hecha.
- Responsable: Backend Agent.
- Dependencias: AIR-013, AIR-016.
- Aceptación: ida/ida-vuelta y 1–3 orígenes, búsqueda reproducible, paginación estable, observaciones separadas, validación/vacío/fallo total/parcial diferenciados y tests; API documentada según implementación, sin fuente real oculta.
- Evidencia: 16/11/2026, incrementos A–D completos; O-01, perfil demo/guardas, catálogo/búsqueda REST con DTO, validación, filtros/orden/páginas y causas parciales. Wrapper offline `clean test`: BUILD SUCCESS, 181 pruebas, cero fallos/errores/omitidas; Java independiente/curl y Tomcat real verifican catálogo200, búsqueda200, fallo503 y comparación403. Plazo absoluto5s corregido y probado en HTTP/1.1 NIO, incluidos chunked/trailers/bloqueo/desconexión y permisos liberados. Revisiones estáticas reales Backend sobre aplicación/transporte y entrega Security integradas; coordinador ejecuta y cierra tras En curso → En revisión → corrección → En revisión → Hecha. Validador documental y diff sin errores, ejemplos/enlaces/secretos revisados. POM/Wrapper/base protegida intactos, sin nuevas dependencias, APIs de vuelos, commits o push. `package` offline sigue sin plugin JAR en caché; no es un artefacto publicado. Evidencia y limitaciones en [VALIDATION](../docs/developer-guide/VALIDATION.md), arranque en [DEMO_RUNTIME](../docs/developer-guide/DEMO_RUNTIME.md). AIR-015 no iniciada.

### AIR-015 — Comparar alternativas de viaje con criterios transparentes

- Descripción: comparar precio, escalas y duración con preferencias acotadas; introducir costes terrestres solo con fuente o supuestos aprobados.
- Prioridad: P1.
- Estado: Hecha.
- Responsable: Backend Agent.
- Dependencias: AIR-014.
- Aceptación: selección de 2–4 ofertas reconstituida en servidor; grupos de moneda/evidencia/ámbito, prioridades/desempates explicables y desconocidos probados. Estimaciones opcionales separadas, sin duplicación ni total exacto; sin inventar equipaje o viaje completo desde un trayecto.
- Evidencia: alcance autorizado el16/11/2026 e implementado/revisado el17/11. Baseline AIR-014:23 pruebas correctas; motor20, aplicación/DTO21 y nuevas pruebas HTTP/errores16. Wrapper offline `clean test`: BUILD SUCCESS,238 pruebas, cero fallos/errores/omitidas,74 fuentes principales y25 de test. Java independiente/curl:24 comprobaciones correctas, incluidos cuatro criterios, selección entre páginas, grupos/unknown/vigencia, estimaciones/subtotal incompleto, CORS y errores422/409/400/503; proceso detenido. Delegación real Backend, Security & QA y Documentation; revisión estática de Security y revisión documental conformes. Validador documental código0,203 destinos locales y17 tareas;18 bloques JSON válidos, captura de subtotal idéntica al ejemplo y diff sin errores. Ocho archivos protegidos, incluido corpus demo-v1, sin cambios; POM/Wrapper/base conservados, sin dependencias nuevas, persistencia, APIs externas, commits o push. DoD satisfecha tras En curso → En revisión → Hecha. Evidencias y límites de empaquetado/TLS/HTTP2 en [VALIDATION](../docs/developer-guide/VALIDATION.md). AIR-018 no iniciada.

### AIR-016 — Definir seguridad y estrategia de pruebas del MVP

- Descripción: concretar superficies públicas/operativas, configuración de seguridad y estrategia de pruebas del MVP a partir de la baseline conceptual de AIR-010 y el entorno validado en AIR-011.
- Prioridad: P0.
- Estado: Hecha.
- Responsable: Security & QA Agent.
- Dependencias: AIR-010, AIR-011.
- Aceptación: política HTTP exacta y compatible, perfil demo sin PostgreSQL diseñado, superficies y riesgos revisados, matriz por niveles y controles pendientes explícitos; documentación/validaciones pertinentes satisfactorias, sin modificar producción ni iniciar AIR-014/015.
- Evidencia: 13/11/2026, diseño integrado en [BASELINE](../docs/security/BASELINE.md), [DEMO_RUNTIME](../docs/developer-guide/DEMO_RUNTIME.md) y [TESTING_STRATEGY](../docs/developer-guide/TESTING_STRATEGY.md): 49 casos y 12 riesgos. Revisión real de security_qa y backend conforme tras precisar CSRF/sesión, Accept406, 10000tokens y admisión única/ERROR. APIs/metadata verificadas estáticamente en JAR locales Boot4.1.2/Security7.1.2/Jackson3.1.7. O-01 capacidades all-UNVERIFIED con outputKinds no vacío documentada como desviación contractual interna de prioridad baja, corrección autorizada posterior; no vulnerabilidad remota confirmada. Verificador estático independiente código 0 (167 destinos locales, seis TOML, cinco skills, 17 tareas, 18 ejemplos); git diff --check código 0. Los 130 archivos backend, validador versionado, HEAD e índice intactos. Evidencia en [VALIDATION](../docs/developer-guide/VALIDATION.md); DoD documental satisfecha tras En curso → En revisión → Hecha. No Maven nuevo ni cambios backend/configuración. Los 62 tests se conservan como evidencia histórica AIR-013; AIR-014/015 no iniciadas.

### AIR-017 — Acordar persistencia y entorno de pruebas, si lo exige el MVP

- Descripción: decidir persistencia para demo, proveedores reales con una instancia y con varios procesos; diseñar ledger durable mínimo, transacciones/recuperación y pruebas, sin implementarlo. Adjuntos AIR-019/021 delimitan permisos y núcleo sintético existente.
- Prioridad: P1.
- Estado: Hecha.
- Responsable: Database Agent.
- Dependencias: AIR-010, AIR-011, AIR-016.
- Aceptación: decisiones explícitas para escenarios A/B/C y necesidad/ausencia de PostgreSQL justificada; modelo conceptual mínimo e invariantes, algoritmos atómicos/idempotencia/recuperación y riesgos HTTP-commit; estrategia Flyway/JPA frente a JDBC y matriz verificable por niveles, con garantías actuales/propuestas separadas. ADR y documentación coherentes, dependencias verificadas, revisión especializada y validación documental/diff/integridad satisfactorias. Sin SQL ejecutable, Java/POM/tests/frontend, infraestructura, APIs, dependencias o implementación posterior.
- Evidencia: adjunto de diseño autorizado el20/11/2026; AIR-010/011/016 satisfechas y código AIR-019/021 inspeccionado. Pendiente → En curso → En revisión → Hecha para diseño. Tres escenarios, cuatro grupos conceptuales y protocolo futuro en [PERSISTENCE_STRATEGY](../docs/architecture/PERSISTENCE_STRATEGY.md)/ADR-0009, con19casos de pruebas futuros. Database/Backend/QA/DevOps revisaron realmente y dieron conformidad acotada tras precisiones; Documentation sincronizó tres guías y comprobó85enlaces/anclas. `py -3.14 scripts/validate_repository.py`, verificación de alcance/hash/seguridad y `git diff --check` código0;166archivos previos intactos y solo15rutas Markdown autorizadas. Detalles y límites en [VALIDATION](../docs/developer-guide/VALIDATION.md). Sin Java/tests nuevos, POM/dependencias, BD/SQL/entidades/migraciones, APIs, infra, commits/push o ejecución posterior; AIR-022 permanece Propuesta. Tests durables pendientes, no esenciales para cerrar este diseño; no se declaran garantías implementadas.
- Vínculo propuesto por AIR-021: estudiar ledger transaccional compartido, fencing/idempotencia, conciliación y recuperación de reservas antes de uso real. El prototipo en memoria no satisface esas garantías; este vínculo no inicia AIR-017 ni autoriza persistencia.
- Alcance del adjunto20/11/2026: ese vínculo pasa a diseño autorizado de AIR-017; AIR-021, código e infraestructura se preservan. La implementación futura será una propuesta separada.

### AIR-018 — Implementar frontend React y TypeScript sobre demo local

- Descripción: implementar experiencia React/TypeScript/Vite de catálogo, búsqueda y comparación sobre los tres endpoints demo locales. El adjunto AIR-018 autoriza expresamente ampliar la preparación inicial a implementación completa; backend protegido.
- Prioridad: P1.
- Estado: Hecha.
- Responsable: Frontend Agent.
- Dependencias: AIR-014, AIR-015, AIR-016.
- Aceptación: frontend funcional responsive/accesible, catálogo real local, formulario validado, filtros/orden/páginas de servidor, selección2–4 conservada dentro de consulta/versión y comparación de cuatro criterios por grupos con estimaciones explícitas. Errores/parcialidad/desconocidos/demo claros; typecheck/build/lint/tests satisfactorios, integración UI local y documentación actualizada; backend íntegro y sin credenciales ni APIs de vuelos.
- Evidencia: implementación verificada el18/11/2026 tras autorización ampliada: estructura/dependencias justificadas en ADR-0006, React/TS/Vite, controles nativos, filtros/orden/páginas servidor y comparación de cuatro criterios con estimaciones explícitas. Delegación real Frontend, Security & QA y Documentation; hallazgos corregidos e integrados por Orchestrator. `npm test`:53 pasadas, cero fallos y una integración omitida por ser opt-in; `npm run test:integration:ui`:esa prueba pasada con6HTTP reales entre React/jsdom, proxy y backend; `npm run test:integration`:12HTTP reales del cliente con tres endpoints/cuatro criterios, subtotal, desconocidos/cero, parcial/vacío y409/503. Typecheck/build/lint código0 sin avisos;22pares de contraste de la paleta calculados satisfactoriamente (no auditoría renderizada). SHA-256 de109archivos backend idéntico al inicio. Evidencia y límites en [VALIDATION](../docs/developer-guide/VALIDATION.md); guía [FRONTEND](../docs/developer-guide/FRONTEND.md). Sin claves, APIs de vuelos, cambios globales, commits ni push.
- Cierre de DoD,18/11/2026: tras el bloqueo histórico de Computer Use, el usuario pidió expresamente `agent-browser`. Revisión asistida en Chrome155.0.8059.39 con CLI0.39.1, perfil temporal y dominio local: tres endpoints por UI, cuatro criterios/estimaciones, filtros/paginación/selección, monedas/desconocidos/cero, vacío/parcial/error y teclado. Viewports1440/768/720/390/320 sin desbordamiento observado; texto CSS al200% probado en escritorio. Se detectó ISSUE-001 de contraste efectivo1.97:1 y se corrigió la prioridad de la regla hero entre capas; renderizado8.31:1. Ocho auditorías axe posteriores con cero violaciones y una regla incompleta de glifos decorativos `aria-hidden`, revisada manualmente. Tests53pasados+1opt-inomitido, typecheck/build/lint repetidos satisfactoriamente tras CSS. Security & QA revisó independientemente JSON/capturas/diff y dio conformidad acotada; documentación sincronizada y seguimiento temporal retirado al terminar las verificaciones. Informe y límites en [BROWSER_REVIEW](../docs/developer-guide/BROWSER_REVIEW.md). No se acredita zoom nativo, lector de pantalla, todos los navegadores ni certificación WCAG integral. Backend109hashes intactos; navegador y servidores detenidos, sin APIs externas, commits/push ni siguiente fase iniciada.

### AIR-019 — Aclarar permisos y presupuesto antes de adaptadores reales

- Descripción: revisar condiciones concretas de publicación, almacenamiento, reutilización y cuota de cada proveedor.
- Prioridad: P0.
- Estado: Hecha.
- Responsable: Orchestrator Agent.
- Dependencias: AIR-012, AIR-016.
- Aceptación: alcance permitido/prohibido/no aclarado y dudas registrados con fuentes oficiales; clasificación explícita de los dos proveedores para portfolio público, matriz técnica con PoC separadas de condiciones actuales, plan persistente de consumo de 0 € por proveedor/operación con límites diarios/mensuales y propuesta del siguiente incremento. Autorización específica antes de cualquier prueba real o contacto externo; sin implementar adaptadores ni política.
- Evidencia: autorización expresa el19/11/2026; investigación de fuentes públicas oficiales registrada en [PROVIDER_ASSESSMENT](../docs/api/PROVIDER_ASSESSMENT.md), con matriz, fecha, fuentes y preguntas Q-T/Q-S/Q-B. [ADR-0007](../docs/decisions/0007-real-provider-admission.md) mantiene solo DEMO habilitado. Plan persistente0€ documentado, distingue intentos HTTP y créditos, todas las fases y reservas durables/atómicas futuras; control no implementado. Revisión real independiente Security & QA sin bloqueos e integrada precisión de acceso Aviasales; Documentation sincronizó README/ROADMAP/CHANGELOG. `py -3.14 scripts/validate_repository.py`, verificación local de hashes/URLs/seguridad y `git diff --check` satisfactorios:153archivos protegidos idénticos (109backend/31frontend/5skills/7Codex/1script) y2artefactos previos AIR-018 intactos. DoD documental satisfecha tras En curso → En revisión → Hecha; evidencia en [VALIDATION](../docs/developer-guide/VALIDATION.md). Cero llamadas a APIs/cuenta/continuaciones, sin contacto con proveedores ni código de aplicación; preguntas de permisos/cuota pendientes bloquean futura habilitación, no el cierre investigador. Sin commits/push ni otra fase iniciada.

- Ampliación completada,19/11/2026: adjunto detallado amplía los criterios de la entrega anterior, cuya evidencia se conserva. Matriz11capacidades, clasificación explícita PENDIENTE DE ACLARACIÓN de ambos, topes diarios/mensuales por operación/cuenta y propuesta IMP-008 sin aprobar para código. Backend/Documentation/Security & QA delegados realmente en solo lectura; QA dio conformidad tras resolver seis huecos de diseño. Validador documental0/299destinos/seisTOML/cincoskills/17tareas; verificación de ámbito/hash/secretos0:157archivos protegidos y CI intactos,11documentos modificados; diff-check0. Reapertura En curso → En revisión → Hecha para alcance documental, no para permisos resueltos. Solo fuentes públicas e interfaces, sin código, dependencias, consultas autenticadas ni implementación posterior; detalle en el registro VALIDATION ya enlazado.

### AIR-020 — Planificar CI y entorno sobre comandos comprobados

- Descripción: definir automatización mínima cuando los componentes y pruebas reales estén disponibles; separar validación y publicación.
- Prioridad: P2.
- Estado: Hecha.
- Responsable: DevOps Agent.
- Dependencias: AIR-011, AIR-016, AIR-018.
- Aceptación: plan o workflow autorizado basado en comandos ejecutados, mínimos permisos y secretos externos; ningún despliegue automático no solicitado.
- Evidencia: autorizada el19/11/2026; creado [ci.yml](../.github/workflows/ci.yml) con tres jobs sobre componentes existentes, SHA oficiales, permisos de lectura, timeouts y concurrencia. [Guía CI](../docs/developer-guide/CI.md) separa comprobación local de ejecución GitHub/Linux pendiente. Revisión DevOps real sin bloqueos; integrado matiz de jobs paralelos. Wrapper existente offline `clean test` con logger temporal limitado:238/0fallos/0errores/0omitidas; `npm ci` con descarga autorizada tras caché offline incompleta, `npm test`:53pasadas/1opt-inomitida; typecheck/lint/build0. Parser SnakeYAML seguro/política0, validador documental0 y diff-check0;152hashes backend/frontend/skills/Codex idénticos y validador original sin cambios. En curso → En revisión → Hecha para entrega local; comandos/evidencia/límites en [VALIDATION](../docs/developer-guide/VALIDATION.md). Sin cambios de aplicación, activación remota, publicación, contenedores o APIs; configuración y primera ejecución GitHub siguen pendientes y no son condición acreditada del cierre local.

### AIR-021 — Implementar núcleo de admisión sintético de IMP-008

- Descripción: promoción expresamente autorizada de IMP-008; núcleo Java independiente de proveedor para estimación, reserva y consumo bajo dobles, separado del demo y sin transporte real.
- Prioridad: P1.
- Estado: Hecha.
- Responsable: Backend Agent, coordinado por Orchestrator.
- Dependencias: AIR-012, AIR-016, AIR-019. AIR-017 vinculada a persistencia futura, no prerrequisito para el alcance sintético sin BD.
- Aceptación: proveedor/operación/cuenta y fases explícitos, coste monetario conocido exactamente0€, cuota/intentos independientes, límites diarios/mensuales y agregados, reloj inyectado y reserva anterior a cada petición sintética. Flujos multipaso no sobrepasan lo concedido, reintentos requieren nueva admisión; estados confirmados/inciertos y denegación ante presupuesto desconocido/agotado/fallo. Operaciones atómicas solo dentro de garantías declaradas; memoria nunca protege reinicio/múltiples procesos y dichos usos quedan bloqueados. Pruebas de carreras, ventanas, reservas, fallos, incertidumbre, reintentos, reinicio y ausencia de transporte externo; Wrapper compile/tests pertinentes/regresión, revisión de seguridad y documentación/ADR coherentes. Sin cambios de base previa/POM/dependencias/frontend/endpoints ni persistencia real. DoD general y evidencia ejecutada obligatorias.
- Evidencia: adjunto de promoción autorizado el19/11/2026; IMP-008 trazada desde AIR-019, Pendiente → En curso → En revisión → Hecha. Cinco fuentes nuevas Java puro y cuatro clases de tests; Wrapper offline clean compile0(79fuentes), específico42/0fallos/0errores/0omitidas y regresión clean test0/280tests/28clases,79main+29tests compiladas. Revisiones Database/DevOps favorables a alcance de memoria compartida; QA detectó carrera funcional del reloj y confirmó corrección con regresión; Documentation sincronizó guías. Validador y diff-check0,157hashes previos intactos y9adicionesJava autorizadas; detalle en [VALIDATION](../docs/developer-guide/VALIDATION.md). Ledger sin transporte ni wiring, no durable; alcances reales/reinicio/multiproceso rechazados, sin cuotas minuto/hora o conciliación externa. Se conservan11documentos previos sincommit; sin POM/dependencias/frontend/endpoints/BD/APIs/credenciales/commits/push ni otra tarea iniciada. AIR-017 vinculada a diseño de persistencia futura, sin iniciarla.

### AIR-022 — Propuesta de implementación local del ledger durable

- Descripción: implementar y probar el contrato durable de AIR-017 con PostgreSQL aislado y proveedores exclusivamente sintéticos, manteniendo demo y fuentes reales deshabilitadas. Propuesta, sin iniciar ni autorizar infraestructura/dependencias.
- Prioridad: P1.
- Estado: Propuesta.
- Responsable: Backend y Database Agents, con revisión Security & QA/DevOps.
- Dependencias: AIR-017, AIR-021, AIR-016. Los permisos de AIR-019 no se consideran resueltos ni se necesitan llamadas reales para este ensayo local.
- Aceptación: petición expresa de implementación y entorno/coste de pruebas aprobado; versión PostgreSQL compatible con driver/Flyway y herramientas/dependencias autorizadas antes de instalar/provisionar. Contrato durable estable, cuatro grupos conceptuales refinados, migraciones revisadas y transacciones cortas/guard/idempotencia/ARMED sin red bajo lock. Matriz U/PG/R/S/Z de AIR-017 satisfecha con evidencia de conexiones/procesos y crash/restore, sin reenvío por commit incierto ni doble liberación; roles/secretos/retención y reconciliación delimitados. Sin activar proveedores, credenciales o datos reales, endpoints/frontend/BD de negocio/pagos/despliegue; DoD y evidencia propias.
- Evidencia: propuesta creada durante el diseño AIR-017,20/11/2026. Ninguna implementación, SQL, migración, BD, contenedor, instalación o test durable ejecutados; requiere aprobar alcance antes de Propuesta → Pendiente/En curso.

### AIR-023 — Auditar seguridad del producto con security-audit

- Descripción: auditoría integral técnica, visual, funcional y de seguridad de la demo local; conservar la pasada de fuentes mediante security_qa/security-audit y completar ejecución, integración, navegador, responsive, accesibilidad y rendimiento sin modificar producto.
- Prioridad: P1.
- Estado: Bloqueada.
- Responsable: Orchestrator, con Backend, Frontend, Security & QA y Documentation Agents.
- Dependencias: AIR-018, AIR-016, AIR-021; AIR-019/017 como contexto de límites. AIR-022 no es prerrequisito ni se inicia.
- Continuación autorizada21/11/2026 (adjunto b64a9442): reabrir el alcance integral técnico, visual, funcional y de seguridad. Conservar la entrega estática anterior y añadir arranque real demo/frontend, integración de tres endpoints, navegador renderizado, responsive375/768/1440, accesibilidad, flujo completo y rendimiento con herramientas existentes. No modificar producto/tests/dependencias/infraestructura ni instalar herramientas globales; detener procesos propios. Identificar alternativas a los validadores sin rebajar sus controles. El cierre anterior solo acreditó la entrega parcial descrita en su evidencia, no esta auditoría integral.
- Aceptación adicional: resultados ejecutados y limitaciones separados por nivel (mocks/jsdom/HTTP/navegador); hallazgos nuevos sin duplicaciones conID/gravedad/tipo/evidencia/reproducción/impacto/recomendación/prioridad/esfuerzo; recomendaciones como propuestas sin implementar. Conservar artefactos anteriores y comprobar integridad/limpieza de procesos. No cerrar integralmente mientras falten criterios, salvo documentar expresamente los bloqueos y su resolución requerida.
- Evidencia de continuación21–24/11: backend/frontend demo arrancados e integración de tres endpoints real; Maven280/28clases y Vitest53pasadas/1omitidaopt-in, typecheck/lint/build0. Integraciones cliente12HTTP y UIjsdom1test/6HTTP, más17casosdirectos/16invariantes conformes; no se llaman E2E navegador. Frontend y Root verificaron navegador Chrome155/agent-browser0.39.1, ida/ida-vuelta, alternativas, filtros/orden/páginas/selección, desconocido/cero/USD, estimaciones y validación por teclado;375/768/1440sin overflow observado en estados medidos. Root completó24/11 carga/vacío/parcial/503 reales con DOM/HTTP y anuncios, sin mocks; cinco capturas inspeccionadas versionadas. Axe0violaciones en tres estados, con contraste incompleto y límites manuales explícitos; no certificaciónWCAG. Nuevo AIR023-V01 de concordancia «1 alternativas», baja gravedad/P3, propuesto como IMP-009 sin corregir. Navegador cerrado y procesos originales detenidos tras verificar identidad;8080/5173libres. Informe preserva histórico y detalla límites, comandos y fechas reales en [VALIDATION](../docs/developer-guide/VALIDATION.md).
- Bloqueo de cierre vigente25/11: ambos CLI originales siguen sin PASS Linux. La descarga de una imagen oficial Node ya está autorizada; el bloqueo actual es el motor Docker local indisponible. Las lecturas actuales observaron Desktop stopped, distribución docker-desktop Stopped/WSL2 y API sin servidor; el único reinicio normal autorizado terminó1 con «Docker Desktop terminated unexpectedly», y version/info posteriores terminaron1 por pipe local no encontrado. No se ejecutaron imagen/preflight/validadores. Causa raíz no demostrada; el entorno mínimo del launcher tampoco se ha probado equivalente al perfil habitual de Desktop. No atribuir a Resource Saver. AIR-024 conserva el seguimiento; cierre condicionado a ambos CLI intactos exit0, limpieza y DoD. Los resultados Windows/incomplete y las revisiones de producto anteriores se conservan como historia, no se repiten ni sustituyen por un checker propio.
- Verificación de entrega24/11: coordinador revisó informe y evidencias; guard propio código0 (166hashes/43artefactos/11docs anteriores preservados, histórico exacto,5PNG idénticos,165enlaces/37anclas/líneas válidos,scopeGit ypuertos cerrados). Validador documental existente código0:437destinos/21tareas/6rolesTOML/5skills, ejecutado en entorno saneado sin valores de proveedor; diff-check0. Detalles y límites en VALIDATION. La entrega revisable está consolidada; el estado Bloqueada se conserva por el criterio de validadores oficiales aún no satisfecho.
- Aceptación: skill íntegra y origen/huella registrados; procedimiento compatible con las restricciones, cobertura trazable, hallazgos deduplicados con gravedad solo para confirmados, evidencia/impacto/recomendación y verificación independiente. Riesgos potenciales y hechos no verificables separados, sin garantía de ausencia de vulnerabilidades. Informe docs/audits/AIR-023-PRODUCT-AUDIT.md con fuentes/componentes/procedimientos ejecutados y omitidos; controles de esquema/cobertura y documentación/integridad comprobados. Sin código, herramientas/dependencias nuevas, producción, pruebas ofensivas externas, credenciales/API autenticadas, debilitamiento de controles o implementación de correcciones. Tareas futuras solo propuestas si evidencia suficiente; desviaciones de skill documentadas según autorización del usuario para omitir acciones incompatibles.
- Evidencia: solicitud autorizada20/11/2026; revisión y entrega20–21/11, En curso → En revisión → Hecha para la revisión parcial permitida. [Informe AIR-023](../docs/audits/AIR-023-PRODUCT-AUDIT.md) con skill global íntegra/origen/SHA-256, 13 agentes hijos reales y dos reanudaciones; cuatro reconocimientos, seis hunters y tres críticos. Dos huecos de cobertura detectados y revisados; ledger final28unidades/39checks fuente,151archivos y3árboles, cero candidatos/confirmados/needs_validation/rechazados. Sin hallazgos inventados ni nuevas tareas correctivas. Ambos CLI oficiales código1 por falta de no-follow/nonblocking enWindows: ejecución estricta de la skill **incomplete / mandatory_validator_cli_unavailable_windows**, no certificada como completa. Funciones puras complementarias PASS28/0registros/0errores, sin equivalenciaCLI. Orchestrator revisó informe y comprobó integridad/alcance/enlaces/anclas y coherenciaJSON con helper propio código0;166archivos protegidos intactos; de15docsAIR017previos,11idénticos y4rutas de planificación/validación actualizadas conservando el contenido previo; diff-check0. Evidencia, omisiones y adaptación al workspace en [VALIDATION](../docs/developer-guide/VALIDATION.md). Sin código/tests/builds/escáneres nuevos, proveedores, producción, instalaciones, commits/push o correcciones autorizadas. AIR-022 permanece Propuesta; cierre documental con limitaciones admitidas por el usuario, sin afirmar ausencia de vulnerabilidades.

### AIR-024 — Propuesta de completar los validadores de auditoría en un entorno compatible

- Descripción: resolver, si es posible con herramientas/entornos existentes autorizados, el bloqueo de los dos CLI oficiales de security-audit. El adjunto871f2a5e del24/11/2026 autoriza exclusivamente diagnóstico, ejecución segura de comprobaciones existentes y documentación; sin repetir auditoría integral, modificar guards, producto o dependencias, instalar herramientas o cambiar configuración global. Un fallo1 no se clasifica automáticamente como vulnerabilidad o plataforma sin evidencia.
- Prioridad: P1, antes de cerrar el protocolo de seguridad AIR-023.
- Estado: Bloqueada.
- Responsable: Security & QA Agent, con DevOps y Documentation, coordinado por Orchestrator.
- Dependencias: artefactos estáticos AIR-023 disponibles e inmutables; no requiere declarar AIR-023 integralmente Hecha para resolver su bloqueo.
- Alcance autorizado: promoción Propuesta → En curso solo para el diagnóstico acotado del adjunto. Identidades/origen/huellas, comandos/exits, guards/requisitos, repro y alternativas existentes WSL/local/CI; no instalar/provisionar ni enviar código/datos privados a servicios no autorizados. Preservar evidencias anteriores, clasificar ejecutado/satisfactorio/con hallazgos/bloqueado/no aplicable y separar cierre técnico de afirmaciones de seguridad.
- Aceptación: alcance/entorno/coste aprobados y Node/skill de origen comprobado; capacidades OS no-follow/nonblocking reales, entradas de auditoría mínimas y sin secretos, rutas compatibles y comandos exactos. Ambos CLI oficiales deben ejecutarse sin modificaciones y con código0; registrar salidas y qué acreditan (formato/coherencia, no ausencia de vulnerabilidades). Preservar evidencia anterior y distinguir nueva ejecución, sin llamadas de proveedores ni ejecución de producto fuera de su autorización. Si otro requisito falla, conservar incomplete y documentar la causa; no prometer que Linux baste sin comprobarlo.
- Evidencia: histórico de diagnóstico21–24/11/2026. propuesta original basada en Node24.21.0/win32 sin O_NOFOLLOW/O_NONBLOCK y ambos CLI detenidos antes de validar entradas; WSL solo mostraba docker-desktop y el sondeo no encontró node/nodejs en su PATH. No se instaló Node Linux ni se crearon contenedores/runner/workflow. El adjunto871f2a5e autoriza24/11 este diagnóstico acotado y promueve la tarea; QA reproduce ambos exit1 antes de abrir las entradas: faltan O_NOFOLLOW/O_NONBLOCK en Node24.21.0/win32; no se atribuyen a permisos o JSON. DevOps y Orchestrator confirman Docker29.9.3 Linux/amd64 operativo pero sin ninguna imagen local, WSL solo docker-desktop sin node/nodejs en su PATH y Git Bash con Node Windows. El run CI44603695231 del mismo HEAD fue satisfactorio para sus tres jobs históricos; no contiene estos validadores ni acredita un canal autorizado de ejecución nueva. Evidencia previa en [informe AIR-023](../docs/audits/AIR-023-PRODUCT-AUDIT.md) y [VALIDATION](../docs/developer-guide/VALIDATION.md); evidencia nueva separada en .local/air024. Diagnóstico permitido entregado; ambos CLI siguen sin PASS. Pendiente autorización expresa para descargar la imagen oficial candidata node:24-bookworm-slim y ejecutar solo los CLI existentes con entradas mínimas readonly, sin red y con límites en Docker local; no se descargó ni ejecutó imagen alguna. Plan revisable en .local/air024/devops/PLAN-NODE-LINUX.md. El cierre requiere resultados oficiales y revisión de criterios/DoD, no solo este diagnóstico.

- Continuaciones autorizadas25/11: el adjunto620050a1 permite una imagen oficial Node y contenedores de validación; la petición posterior de recuperación controlada permite las seis consultas de lectura y un único reinicio normal, sin reset, reinstalación, borrado, cambios de Windows/WSL/configuración o herramientas adicionales. Los primeros intentos de adquisición e inicio ya constan en el informe; esta continuación no los sobrescribe.
- Evidencia de recuperación25/11: seis consultas ejecutadas con argv/exits/salidas acotadas en `.local/air024/recovery-20261125/devops/`; ayuda instalada del restart comprobada. Docker cliente29.9.3; status0/stopped; version1/servidor no disponible; info0 con campos vacíos y stderr de error, que no acredita salud. WSLstatus/list0: solo docker-desktop detenida, versión2; booleano del backend no disponible, sin inferir el valor predeterminado. Único `docker desktop restart --timeout 30` exit1/terminated unexpectedly; version/info posteriores1/pipe inexistente y status posterior con timeout. Sin nuevas descargas, contenedores o CLI Linux. Supervisión independiente QA y actualización del [informe](../docs/audits/AIR-023-PRODUCT-AUDIT.md). No causa confirmada de Resource Saver ni reparación determinada; no más lifecycle automático. Conservar checkpoint y el permiso de imagen ya concedido.

- Verificación de consolidación26/11: El26/11/2026, `py -3.14 .local/air024/recovery-20261125/verify_delivery.py` terminó0: 166 archivos de producto/configuración,43 artefactos estáticos,78 archivos de evidencia AIR-024 anterior, 17 cambios previos ajenos al alcance y5 archivos globales de la skill conservan sus SHA-256. El informe previo de67289 bytes aparece exactamente una vez como bloque continuo. Las22 rutas Git están dentro del alcance previo/autorizado;176 enlaces locales y39 anclas/referencias de línea válidos. UTF-8 y búsqueda acotada de patrones de credenciales/URLs autenticadas en los cinco documentos sin incidencias. `git -c core.fsmonitor=false diff --check --no-ext-diff --no-textconv` terminó0. Son verificaciones documentales/de preservación, no ejecución de los validadores oficiales ni auditoría nueva. Las operaciones Docker/WSL descritas son del25/11 y no se reejecutaron al consolidar el26/11. La entrega diagnóstica queda revisada, pero ambos CLI Linux siguen NO EJECUTADOS; los criterios de cierre AIR-024/AIR-023 no se satisfacen. Mantener Bloqueada y checkpoint, sin iniciar otra tarea. Propuesta concreta de otro reinicio con perfil habitual revisada pero no ejecutada ni autorizada.

### AIR-025 — Corregir concordancia de textos dinámicos

- Descripción: promoción autorizada26/11/2026 de IMP-009/AIR023-V01, singular/plural del contador y anuncio de alternativas y defectos equivalentes demostrados del frontend.
- Prioridad: P3.
- Estado: Hecha.
- Responsable: Frontend Agent; revisión Security & QA y coordinación/documentación Orchestrator.
- Dependencias: AIR-018 implementada; evidencia AIR023-V01 disponible. AIR-023/AIR-024 siguen Bloqueadas y no son prerrequisito de cierre de esta corrección.
- Alcance: textos y pruebas frontend; sin cambiar cantidades, filtros, contratos, estilos, backend, dependencias, CI, Docker o proveedores. No i18n completo ni otras tareas.
- Aceptación: cero/una/varias alternativas correctamente visibles y anunciadas; actualización dinámica y significado del contador preservados; otros defectos corregidos justificados por fuente. Pruebas de regresión relevantes; typecheck/lint/tests/build, validador documental y diff-check ejecutados. Revisión visual demo si entorno existente disponible/autorizado, con límites explícitos.
- DoD: criterios anteriores, revisión independiente y evidencias registradas; documentación sincronizada; alcance/integridad comprobados y seguimiento AIR-024 archivado íntegro en .local/air024/ACTIVE_TASK-ARCHIVED-20261126.md. No cerrar tareas bloqueadas.
- Evidencia: petición c3d09f22; identificador disponible comprobado; checkpoint AIR-025 y baseline creados. Implementación terminada y revisión QA conforme, sin bloqueantes. Typecheck, lint y build0; suite completa68 satisfactorias/1 integración opt-in omitida. Quince casos nuevos y actualización de una aserción previa. Visual intentada sin resultado válido: socket/permisos en QA y conexiones rechazadas tras expirar los servidores temporales; sin capturas ficticias. DoD verificada: validador documental0 (451 enlaces/22 tareas), diff-check0 y guard de alcance0 (218 archivos trackeados,208 protegidos intactos; informe previo77070 bytes como prefijo exacto). Transición En curso → En revisión → Hecha, tras QA conforme. Revisión visual limitada según evidencia, no se declara E2E. AIR-023/AIR-024 Bloqueadas.

### AIR-026 — Evolucionar sistema de diseño y página principal

- Descripción: evolución visual autorizada28/11/2026 de tokens, cabecera/navegación, introducción y formulario inicial; conservar identidad, capacidades y transparencia demo.
- Prioridad: P2.
- Estado: Hecha.
- Responsable: Frontend Agent; QA independiente y Documentation, coordinación Orchestrator.
- Dependencias: AIR-018/AIR-025; AIR-023/AIR-024 siguen Bloqueadas, AIR-022 aplazada. No operaciones Docker ni nuevas fuentes/dependencias.
- Aceptación: marca/eslogan conservados, tokens semánticos documentados y contraste comprobado, cabecera compacta y primeros controles visibles a375×844. Reflow320/375/768/1024/1440, teclado/foco/etiquetas/errores/anuncios revisados; sin rediseñar resultados/comparador. Evidencia real nueva de principal/formulario móvil/escritorio y revisión de resultados/comparación. Typecheck/lint/suite/build/integraciones viables/validador documental/diff-check con evidencia; sin cierre visual si faltan comprobaciones.
- DoD: criterios anteriores, QA conforme, alcance preservado y documentación/evidencias sincronizadas. Ningún commit/push ni tarea posterior.
- Evidencia: id libre comprobado; cinco capturas AIR-023 inspeccionadas, previas a AIR-025; estado Git con cambios AIR-025 conservado mediante baseline. Implementación y evidencias reales entregadas:70 tests/1 omitida; typecheck/lint/build0 e integraciones12HTTP/UI1test0. Overview y resultados/comparación en320/375/768/1024/1440 sin overflow observado;375radio termina734.47<844. Nueve capturas nuevas, teclado/errores/anuncio revisados; contraste20pares y axe0viol/1incomplete en dos estados. QA independiente inicial conforme; Orchestrator completó revisión final tras límite de uso QA. DoD verificada: validador documental0 (470destinos/23tareas), diff-check0 y guard0 (219archivosbaseline,211protegidosintactos incluidas5PNGhistóricas y cambios AIR025 previos). Transición En curso → En revisión → Hecha tras evidencia visual, pruebas y revisión final del coordinador. Sin garantía WCAG completa.

### AIR-027 — Rediseñar resultados, filtros y tarjetas de vuelos

- Descripción: promoción explícita de IMP-010; jerarquía compacta y responsive de resultados/filtros/tarjetas, sin reglas nuevas o pérdida de información.
- Prioridad: P2.
- Estado: Hecha.
- Responsable: Frontend Agent; Security & QA independiente, Documentation y Orchestrator.
- Dependencias: AIR-025/AIR-026; AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas, sin recuperación Docker.
- Alcance: frontend de resultados/filtros/orden/paginación/selección y detalles; respetar tokens/capas y container query45rem. Sin backend/REST/fixtures/deps/CI/proveedores/globales ni rediseño del formulario/comparador.
- Aceptación: ida/vuelta/horas locales/fechas/cambios de día/duración y precio exactos; cero distinto de desconocido y monedas sin conversión. Observaciones separadas no seleccionables. Filtros explícitos pendientes/aplicados, todos los campos, reset/orden/páginas/selección persistente/límite/contexto preservados. Responsive320/375/768/1024/1440, teclado/foco/etiquetas/contraste y capturas reales representativas, sin regresión portada/comparador. Medición antes/después misma oferta/expansión. Typecheck/lint/suite/build/integracionesHTTP+UI/documental/diff-check satisfactorios; sin declarar visual completo si faltan evidencias.
- DoD: aceptación anterior, revisión independiente, alcance/integridad y documentación sincronizados, trazabilidad IMP-010; conservar evidencia bloqueada y limpiar únicamente sesiones/procesos propios. Sin commit/push ni fase posterior.
- Evidencia: id libre y baseline real anteriores al cambio; IMP-010 implementada. Frontend, Security & QA y Documentation delegados realmente; QA final sin bloqueadores. Typecheck/lint/build0;80tests/1opt-inomitida e integraciones12HTTP/UI1test0. Navegador final224comandos0,5anchos de resultados y18estados sin overflow/controles sin etiqueta;20PNG reales nuevos. Misma tarjeta375:807.94→709.19px(−12.22%); escritorio396.16→415.63px(+4.91%), sin afirmar reducción uniforme. Axe0violaciones/1incomplete decorativo por pasada y contraste acotado satisfactorio, sin certificación WCAG. Detalles/semántica/selección/filtros/portada/comparador preservados; incidencias operativas y límites en [VALIDATION](../docs/developer-guide/VALIDATION.md). Cierre29/11/2026: documental501destinos/24tareas0, guard230baseline/216protegidosintactos0 y diff-check0; transición En curso → En revisión → Hecha tras DoD. Seguimiento activo finalizado; archivo AIR-024 preservado.

### AIR-028 — Evolucionar el comparador inteligente

- Descripción: candidata a promover IMP-011 tras revisión post-AIR-027; selección reconocible, criterio explícito, métricas alineadas y estimaciones/desglose claros, con autoridad del servidor.
- Prioridad: P2.
- Estado: Hecha.
- Responsable: Frontend Agent; Orchestrator coordina, QA independiente y Documentation; Backend solo consulta de contrato.
- Dependencias: AIR-015/018/025/026/027 y autorización expresa de implementación recibida en adjunto54bdecda. AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas; sin intervención Docker/BD.
- Aceptación: AC01–10 del [plan](AIR-028-PLAN.md), vinculados a REV-POST-AIR027-20261130-F001/F002/F003 y evidencias. Preservar grupos/monedas/unknown/rank/servidor,2–4selección/páginas/contexto; explicar140/110 frente a100/110 y missing→unknown; responsive5anchos, teclado/contraste/evidencia real y checks satisfactorios. Sin backend/REST/deps ni segundo motor; deltas/gráficos/presetsdemo/densidad resultados fuera del MVP obligatorio.
- DoD: autorización y alcance acordados antes de código; aceptación verificable, QA, pruebas/evidencia/documentación/alcance/privacidad/limpieza según plan y DoD general. Preparar este documento no satisface la DoD de implementación.
- Evidencia: revisión y planificación30/11/2026 entregadas en [informe](../docs/audits/POST-AIR-027-REVIEW.md),21PNG actuales/326CLI0,280backend/80frontend y HTTP/UI satisfactorios. Motor existente ya produce recomendaciones/subtotales correctos. Id libre comprobado al formalizar. Implementación autorizada30/11/2026 por adjunto54bdecda, terminada y verificada1–2/12.93tests/1opt-inomitida, typecheck/lint/build0,12HTTP/UI1test0. Before5PNG/82CLI y después44PNG/706CLI;2/3/4,4criterios,40/0→140/110+SCQ,unknown/tie/EURUSD yvalidación acreditados. QA independiente favorable; historial/adenda y métricas honestas en [informe AIR-028](../docs/audits/AIR-028-COMPARISON.md). Cierre2/12/2026: documental595destinos/26tareas0,guard276baseline/264protegidos0,diff-check0; transición En curso → En revisión → Hecha trasDoD. ArchivoAIR024preservado; sin commit/push.

### AIR-029 — Descubrir y explorar escenarios demo

- Descripción: promoción autorizada de IMP-012 para resolver REV-POST-AIR027-20261130-F004; tres consultas principales distintas y tres estados de búsqueda separados, sin conocer fixtures.
- Prioridad: P2.
- Estado: Hecha.
- Responsable: Frontend Agent; Backend de solo lectura, Security & QA independiente, Documentation y Orchestrator.
- Dependencias: AIR-028/IMP-011 Hechas; demo-v1 y autorización expresa del2/12/2026, adjunto daa8c299. AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas.
- Alcance: [plan AC01–12](AIR-029-PLAN.md); escenarios/prefill/contexto/accesibilidad y pruebas frontend, documentación/evidencias. Sin backend, REST, fixtures, motores, dependencias, CI, Docker, globales o proveedores reales.
- Aceptación: corpus vigente y6queries verificados por HTTP; carga sin petición/reset, edición/validación y contexto explícito; gates/incompatibilidad/retirada y estados distintos; recorrido real búsqueda/filtro/selección/comparación/estimaciones40/0→140/110; cinco anchos sin overflow, primera pantalla preservada y teclado/contraste/errores revisados; pruebas y documentación satisfactorias, elementos protegidos intactos.
- DoD: AC01–12, QA favorable y evidencia revisable conforme a REVIEW_PROTOCOL, guard/enlaces/diff/limpieza; no cierre de AIR-023/AIR-024, otra fase, commit o push.
- Evidencia: autorización y baseline328archivos/HEAD anteriores al código; Backend inventario readonly, Frontend20regresiones nuevas y QA/Documentation realmente delegados.113PASS/1opt-inSKIPPED, typecheck/lint/build0; integraciónUI1PASS/6HTTP por separado, verify-demo12HTTP0 y verify-scenarios10HTTP0. Before2PNG/18CLI, final18PNG/275CLI0; intento parcial7PNG/122CLI0 con fallo de harness conservado. Tres consultas/estados, gates y contexto/TCE acreditados; F001menoranuncio corregido/test/browser, F004resolución trazada. [Informe](../docs/audits/AIR-029-DEMO-DISCOVERY.md), [manifest](../docs/audits/assets/air-029/evidence.json), [guía](../docs/developer-guide/DEMO_SCENARIOS.md). Cierre2/12/2026 tras QA favorable y DoD: documental653destinos/27tareas0,guard328baseline/315protegidos(117backend)intactos0,diff-check0. Transición En curso → En revisión → Hecha; archivoAIR024preservado ypuertos/sesionespropiasliberados. No backendtests nuevos:280históricos, fuentes idénticas yHTTP/UI actual.

### AIR-030 — Propuesta de bootstrap reproducible de la demo

- Descripción: resolver REV-POST-AIR027-20261130-F007 y la dependencia actual de cachés/clases/Surefire/.local para arrancar. IMP-015; priorizada tras AIR-029 frente a pulido secundario o ledger durable.
- Prioridad: P1 antes del hito de portfolio reproducible; esfuerzo M, sin estimación de plazo.
- Estado: Hecha.
- Responsable: DevOps y Backend, QA independiente, Documentation y Orchestrator; delegación por necesidad real.
- Dependencias: AIR-029 cerrada, autorización propia de alcance/entorno aislado y descargas de dependencias oficiales de proyecto; ningún permiso de recuperación Docker o publicación implícito. AIR-023/AIR-024 siguen Bloqueadas.
- Alcance propuesto: procedimiento comprobable desde checkout sin cachés/target/node_modules ni archivos temporales anteriores; compilación/tests/build y arranque estándar demo desde fuentes, sin classpath tomado de Surefire. Diagnosticar y resolver disponibilidad de dependencias de plugin de proyecto sin instalaciones globales. Evaluar integridad del Wrapper y controles de red del cliente en coordinación con hallazgos de seguridad; cualquier cambio concreto necesita esa autorización y preserva controles. No negocio/proveedores/BD/pagos/deploy ni reinicios Docker automáticos.
- Aceptación: otro desarrollador puede seguir README con requisitos explícitos; evidencia de entorno aislado/descargas permitidas/versiones/errores/checks; backend/frontend desde fuentes, endpoints demo yUI funcionales sin claves; sin dependencia de artefactos generados previos; limpiar solo recursos creados para la prueba. No declarar bootstrap probado mediante inspección del caché actual.
- DoD: alcance autorizado antes de ejecutar, pruebas y revisión independientes, docs sincronizadas y límites/publicación/seguridad separados. Sin commit/push o cierre implícito AIR-023/AIR-024.
- Evidencia: ID libre comprobado el2/12/2026; F007 del informe post-AIR-027 conserva fallo real de spring-boot:help offline por cinco dependencias ausentes; AIR-029 arrancó con clases/caché existentes. Implementación autorizada el4/12/2026 por adjuntoa1b03266; alcance/plan y verificaciones nuevas en preparación. Descargas/entorno fuera del workspace requieren autorización específica cuando corresponda.


- Evidencia de implementación: ejecución4/12, cierre revisado6/12; [plan](AIR-030-PLAN.md) y [reporte](../docs/audits/AIR-030-BOOTSTRAP.md). Copia327fuentesHEAD+SHAoverlay,caches0iniciales; Wrapperbueno0/negativo1esperado; cleanverifyonline/offline/literal0 con280casos cadauno; npmci/ls/type/lint/build0,113PASS+1opt-inSKIPPED/UIseparadaPASS,12HTTP+6UIHTTP+10presetsHTTP0. JAR real y43CLI0/dosPNG,40/0→140/110+SCQ. Reserva targetoriginal234entradasdistintas(6auxiliaresausentes),8931localesintactos: usuario acepta conservar target/cerrar con salvedad6/12; no restauración ni tests originales. Cierre6/12/2026 tras QA favorable con salvedad autorizada, guard314archivos fuente protegidos idénticos y8931runtimeintactos+234excepcionesaceptadas; documentos/diff0 y recursos propios eliminados. No se afirma9165inmutables.

### AIR-031 — Limpiar archivos prescindibles y deduplicar capturas

- Descripción: limpieza expresamente solicitada el4/12/2026, incluidas imágenes; retirar solo copias SHA-256 idénticas y archivos generados prescindibles, conservando evidencia e historial.
- Prioridad: P2.
- Estado: Hecha.
- Responsable: Orchestrator; consulta de referencias delegada a Explorer, sin otros escritores.
- Dependencias: inventario del árbol/Git y protocolos existentes. AIR-030 sigue Propuesta; no se autoriza bootstrap, descarga o trabajo de producto.
- Alcance: deduplicar37PNG mediante alias y referencias canónicas; limpiar dos cachés npm locales, dos directorios de bytecode Python y frontend/dist. Preservar imágenes únicas, eventos/metadatos, informes, código/config/dependencias instaladas/caché Maven/target backend y recuperación AIR-023/AIR-024. No globales, proveedores, instalaciones, commit o push.
- Aceptación: alias verificables por SHA, referencias Markdown/JSON válidas y mismos eventos históricos; lista exacta de descartes y espacio liberado comprobados; archivos protegidos idénticos; documentación y diff-check correctos. No ejecutar suites de producto sin código afectado.
- DoD: comprobaciones anteriores y reglas generales, eliminación restringida al workspace sin seguir enlaces/junctions, seguimiento recuperable hasta cierre. No marcar borrados de evidencia única como limpieza.
- Evidencia: inventario ybaseline `.local/cleanup-20261204/`;131imágenes/24gruposidénticos/37copiasredundantes. Informe de referencias independiente: todas las imágenes enlazadas; se preservan todos los eventos, cambiando solo almacenamiento de contenido duplicado. Eliminados1419archivos/304076239bytes(289,99MiB),37PNGduplicados.94imágenes únicas y97eventos históricos preservados; alias/enlaces/JSON/SHA comprobados.9165archivos de runtime/caché/evidencia requerida idénticos; HEAD yarchivoAIR024intactos. Sin suites/build/navegador nuevos al no cambiar producto. Cierre4/12/2026: revisión independiente PASS sin bloqueantes;317archivos de fuente/evidencia protegidos y9165de runtime/caché requerida idénticos;84linksdeimagenMD/97eventosJSON correctos. Validador documental0(656destinos/28tareas/6roles/5skills),diff-check0. Transición En curso → En revisión → Hecha tras DoD. Fuente de alias en docs/audits/assets/asset-aliases.json; contenido retirado medido por tamaño lógico de archivos, sin medir espacio físico del volumen.

### AIR-032 — Propuesta de presentación profesional y preparación de demo pública

- Descripción: consolidar el portfolio y un recorrido demostrable de Airwise antes de añadir más funcionalidades; preparar una propuesta de publicación, sin desplegar.
- Prioridad: P2, esfuerzo S; las puertas de seguridad conservan prioridad P1 antes de exposición pública.
- Estado: Propuesta.
- Responsable: Documentation, Frontend, Security & QA y DevOps según necesidad; coordinación Orchestrator.
- Dependencias: AIR-029/030/031 cerradas, autorización propia de alcance. AIR-023/AIR-024 continúan Bloqueadas; no se desbloquean por esta propuesta.
- Alcance propuesto: presentación orientada al portfolio, selección acotada de capturas reales existentes, recorrido de demostración precio/aeropuertos/estimaciones, arquitectura y decisiones, requisitos y presupuesto0€, matriz de condiciones para una futura demo pública. Reutilizar quick start y evidencias de AIR-030 sin repetir su bootstrap por defecto.
- Aceptación: un visitante entiende el valor y las limitaciones sin conocer fixtures; README y documentación coherentes, imágenes seleccionadas con procedencia, demo reproducible y plan de publicación con riesgos/recursos/exposición/credenciales/TLS/cabeceras/controles explícitos. Las verificaciones de seguridad pendientes deben resolverse o evaluarse antes de un despliegue autorizado; el documento no los convierte en PASS.
- DoD: autorización independiente, revisión y evidencia proporcional, enlaces/documentación/planificación coherentes; sin nuevos servicios, cuentas de pago, proveedores, cambios de negocio o publicación implícita.
- Evidencia: ID libre comprobado el6/12/2026; AIR-030 acredita build/JAR/frontend/runtime desde caches iniciales vacías. Después de búsqueda, comparación, escenarios y reproducibilidad, consolidar la presentación aporta más valor que ampliar indefinidamente el MVP. No se implementa ni se dispara CI remoto, recuperación Docker o despliegue. Pulido IMP-013/014 y futuras métricas siguen propuestas separadas.
