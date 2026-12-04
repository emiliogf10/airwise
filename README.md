# Airwise

Proyecto de portfolio full stack para explorar y comparar alternativas de viaje: precio del vuelo, aeropuerto de origen, fechas, escalas, duración y estimaciones de transporte terrestre. Su propuesta es explicar los compromisos entre coste y comodidad con información trazable.

**Estado actual: backend demo operativo y frontend AIR-018 completado.** El cliente incorpora búsqueda, filtros, paginación, selección y comparación, con revisión de flujos, teclado y responsive en navegador real. El perfil `demo` arranca sin PostgreSQL ni ledger de admisión activo. La evidencia backend más reciente es la regresión de 280 pruebas de AIR-021 del 19/11/2026; AIR-017 revisa diseño sin repetir esos tests. Las verificaciones frontend y sus límites se detallan por separado. Consulte la [guía frontend](docs/developer-guide/FRONTEND.md), el [manual de usuario](docs/user-manual/README.md), la [revisión de navegador](docs/developer-guide/BROWSER_REVIEW.md) y la [evidencia por nivel](docs/developer-guide/VALIDATION.md).

Para explorar la demo local, abre **Explora Airwise** en el buscador y carga uno de los tres recorridos: ida sencilla, aeropuertos y traslados o precios y conexiones. Revisa los campos y pulsa **Buscar vuelos**; cargar no consulta ni selecciona ofertas. Todos los datos son sintéticos. Los [escenarios y sus límites](docs/developer-guide/DEMO_SCENARIOS.md) y el [arranque local](docs/developer-guide/DEMO_RUNTIME.md#arranque-conjunto-desde-powershell--revisión-post-air-027) están documentados; el bootstrap desde un clon sin caché sigue pendiente.

## Qué está presente y qué está previsto

| Área | Presente en este checkout | Previsto, aún sin implementar o validar |
|---|---|---|
| Backend | Java21, Spring Boot4.1.2, dominio/proveedor demo, catálogo/búsqueda/comparación REST y perfil aislado | Controles de publicación y evolución autorizada |
| Dependencias backend | Web MVC, Security, Data JPA, Validation, Flyway, PostgreSQL, Actuator y DevTools resueltos | Configuración de persistencia/seguridad de negocio e integración completa |
| Pruebas | Backend: Jupiter6.0.3 y regresión de 280 pruebas del 19/11/2026. Frontend: 53 casos ordinarios, 1 integración opt-in y revisión asistida en navegador; build/typecheck/lint correctos | Persistencia, TLS/HTTP2 y publicación pendientes; sin certificación integral de accesibilidad |
| Persistencia | Demo sin PostgreSQL; núcleo AIR-021 sintético y aislado, solo en memoria | [Diseño AIR-017](docs/architecture/PERSISTENCE_STRATEGY.md): ledger durable compartido antes de consumo real; implementación AIR-022 propuesta, sin iniciar |
| Frontend | React/TypeScript/Vite; búsqueda, filtros/páginas servidor, selección y comparación; responsive/teclado revisados; AIR-018 Hecha | Usuarios, persistencia y proveedores reales aplazados |
| Infraestructura | Git, plantillas GitHub y [workflow CI](docs/developer-guide/CI.md) con tres jobs; evidencia local AIR-020 e información remota separadas en [VALIDATION](docs/developer-guide/VALIDATION.md) | Docker Compose, observabilidad y despliegue; sin nueva verificación remota en AIR-017 |
| Documentación | Instrucciones, roles, skills, planificación, ADR y [contratos normalizados](docs/architecture/NORMALIZED_CONTRACTS.md) con [ejemplos JSON](docs/api/EXAMPLES.md) | OpenAPI, Javadoc del dominio y manual de funciones cuando existan |

El [inventario tecnológico](docs/developer-guide/TECHNOLOGY_INVENTORY.md) detalla las 15 dependencias directas y las comprobaciones pendientes. Una dependencia declarada no demuestra que una funcionalidad esté implementada o que el contexto Spring arranque.

## Alcance del MVP acordado

El MVP será demo determinista sin Internet: búsqueda ida/ida-vuelta, 1–3 aeropuertos de origen, un destino, un adulto/turista, itinerarios, filtros/orden/paginación y comparación explicable. Las preferencias son transitorias y las estimaciones terrestres manuales opcionales. Cuentas, favoritos persistentes, historial, alertas, compra/pagos y proveedores reales se aplazan; no se necesita BD de negocio inicial. Requisitos y UX en la visión arquitectónica.

La arquitectura aceptada como diseño es un monolito con cuatro límites: Airport, Flight Search, Flight Provider y Flight Comparison. El [adaptador demo](docs/architecture/PROVIDERS.md) ya implementa el puerto de Search; Travelpayouts/SerpApi siguen sin implementar. Las capas se introducirán donde aporten valor, sin estructuras vacías. Véanse la [visión arquitectónica](docs/architecture/OVERVIEW.md) y las [decisiones](docs/decisions/README.md).

Toda presentación deberá distinguir **precio observado**, **resultado reciente**, **precio anunciado por vendedor**, **confirmación en reserva**, **estimación** y **desconocido**. Demo siempre significa datos sintéticos. No se inventarán disponibilidad, equipaje, tarifas ni datos ausentes.

## Evidencia previa de proveedores

Resultados aportados por el usuario, sin repetir las pruebas ni copiar las PoC en este checkout:

- Travelpayouts: 16 consultas HTTP 200 y 25 registros de precios observados; exploración económica, cobertura irregular, caché y equipaje insuficiente.
- SerpApi: 6 peticiones HTTP 200, incluida una de cuenta; 61 entradas con fases y solapamientos; segmentos, múltiples orígenes, regreso y vendedor comprobados; equipaje parcial y plan observado de 250 búsquedas mensuales.

El presupuesto de API es **0 €**. AIR-019 está **Hecha** como investigación documental de fuentes oficiales públicas del **19/11/2026**, con revisión independiente y validación local. La [evaluación de proveedores](docs/api/PROVIDER_ASSESSMENT.md) reúne fuentes, condiciones, dudas pendientes y el plan de consumo de 0 €, todavía sin implementar. Publicación, conservación, reutilización y cuota efectiva requieren evidencia adicional antes de habilitar fuentes reales.

**DEMO sigue siendo la única fuente habilitada.** Travelpayouts Data API y SerpApi Google Flights quedan **PENDIENTES DE ACLARACIÓN** para el portfolio público; UNVERIFIED describe su estado documental, sin adaptadores ni instancias operativas reales en `backend/`. Las dudas bloquean su habilitación posterior; esta investigación no autoriza llamadas, contactos ni integración. La evaluación incluye matriz técnica y topes diarios/mensuales. Consulte [ADR-0007](docs/decisions/0007-real-provider-admission.md), la [política de proveedores](docs/api/PROVIDER_POLICY.md) y la [evidencia previa](docs/architecture/PROVIDER_EVIDENCE.md).

IMP-008 se ha promovido con autorización a **AIR-021, Hecha**: un [núcleo de admisión sintético](docs/architecture/PROVIDER_ADMISSION.md) Java independiente, sin conexión al demo, Spring, endpoints o transporte real. Su ledger en memoria solo coordina servicios que comparten el mismo objeto; no recupera estado tras reinicio ni coordina procesos. [ADR-0008](docs/decisions/0008-synthetic-admission-ledger.md) fija esos límites y el [registro de validación](docs/developer-guide/VALIDATION.md) recoge 42 tests nuevos y regresión de 280 satisfactorios del 19/11/2026. No habilita proveedores reales; su implementación se conserva intacta en AIR-017.

**AIR-017: diseño completado y validado, sin implementación.** La [estrategia de persistencia](docs/architecture/PERSISTENCE_STRATEGY.md) y [ADR-0009](docs/decisions/0009-progressive-persistence.md) mantienen la demo sin BD ni ledger activo (A), exigen estado durable antes de un futuro consumo real con una instancia (B) y un mismo ledger autoritativo compartido entre procesos (C). PostgreSQL y acceso JDBC/transacciones Spring con migraciones Flyway son diseño futuro condicionado a autorización y validación; no hay servidor seleccionado, esquema o integración implementados. La [propuesta AIR-022](planning/BACKLOG.md#air-022--propuesta-de-implementación-local-del-ledger-durable) plantea implementación y pruebas locales con dobles, sin iniciarlas. Los permisos de proveedores y el presupuesto de 0 € mantienen sus condiciones propias.

## Estructura actual

```text
airwise/
├── AGENTS.md                         # Acuerdos y coordinador
├── .codex/
│   ├── config.toml                   # Configuración de agentes del proyecto
│   └── agents/                       # Seis especialistas TOML
├── .agents/skills/                   # Cinco procedimientos reutilizables
├── .github/                         # Plantillas y workflows/ci.yml; evidencia en VALIDATION
├── backend/                         # Base Initializr conservada; dominio y API demo añadidos
├── frontend/                        # React/TypeScript/Vite; cliente demo AIR-018 verificado
├── planning/                        # Roadmap, backlog, mejoras y changelog
├── docs/
│   ├── user-manual/                  # Uso del cliente demo y límites
│   ├── developer-guide/              # Entorno real, flujo Codex y validación
│   ├── architecture/                 # Diseño y contratos; implementación parcial con demo
│   ├── api/                          # Límites del contrato y política de proveedores
│   ├── security/                     # Criterios iniciales y gestión de secretos
│   └── decisions/                    # ADR y estado de cada decisión
├── scripts/validate_repository.py    # Validación documental local, sin red
├── CONTRIBUTING.md
├── SECURITY.md
└── .gitignore
```

El frontend tiene su [estructura y comandos](docs/developer-guide/FRONTEND.md); los resultados están en [VALIDATION.md](docs/developer-guide/VALIDATION.md). No se ha creado un proyecto Maven raíz ni una base de datos.

## Trabajar desde PowerShell

Para abrir la aplicación completa en el workspace existente, siga el [arranque conjunto de backend demo y Vite](docs/developer-guide/DEMO_RUNTIME.md#arranque-conjunto-desde-powershell--revisión-post-air-027). La [revisión post-AIR-027](docs/audits/POST-AIR-027-REVIEW.md) confirma ejecución local y límites de caché, recoge hallazgos y prepara AIR-028 solo como propuesta.

Abra la raíz `airwise/` en VS Code. No regenere el backend ni cambie su POM para ajustarlo a documentación previa.

```powershell
java -version
mvn -version
py -3.14 scripts/validate_repository.py
```

Python 3.11+ se usa para validación documental, no forma parte del runtime de Airwise. El Wrapper ejecutó `clean test` offline con éxito. Arranque Java independiente y curl verificados en loopback; `package` offline encontró un plugin ausente y no generó un JAR. La [guía de desarrollo](docs/developer-guide/README.md) distingue comandos comprobados y limitaciones.

## Uso de Codex

El agente principal sigue `AGENTS.md` como **Orchestrator**. Los seis especialistas están definidos en `.codex/agents/`: Backend, Frontend, Database, Security & QA, DevOps y Documentation. Configuración escrita y validación estática no equivalen a una invocación real comprobada: el [informe de Codex](docs/developer-guide/CODEX_SETUP.md) registra versión, descubrimiento y límites.

Ejemplo de petición: «Revisa AIR-010 como Orchestrator; utiliza el rol Backend solo si necesitas una revisión independiente. No cambies código». Si la sesión no permite seleccionar el agente personalizado, el principal puede leer su TOML y aplicar esas instrucciones, informando que es un rol sin proceso independiente.

Skills locales: `$task-planning`, `$api-integration`, `$database-migrations`, `$testing-and-review` y `$documentation-sync`. Su uso no autoriza por sí mismo llamadas reales, cambios del backend ni pasar de fase.

## Planificación y colaboración

- [Roadmap](planning/ROADMAP.md): fases, dependencias y entregables.
- [Backlog](planning/BACKLOG.md): tareas AIR, estados, Definition of Done y evidencia.
- [Mejoras propuestas](planning/IMPROVEMENTS.md): ideas no aprobadas para desarrollo.
- [Changelog](planning/CHANGELOG.md): cambios sin versión publicada.
- [Contribución y revisión](CONTRIBUTING.md), [seguridad](SECURITY.md) y [manual de usuario](docs/user-manual/README.md).

AIR-011 conserva su test de contexto. AIR-012/013/014 constan Hechas, AIR-015 incorpora comparación verificada el17/11/2026 y AIR-018 completa el cliente demo con revisión de navegador el18/11/2026. PostgreSQL, JPA y Flyway mantienen integración pendiente. El [registro de validación](docs/developer-guide/VALIDATION.md) conserva histórico y resultados actuales. No se inicia otra tarea, se publica una versión ni se hacen commits durante este cierre.
