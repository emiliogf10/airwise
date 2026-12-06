# Airwise

Proyecto de portfolio full stack para explorar y comparar alternativas de viaje: precio del vuelo, aeropuerto de origen, fechas, escalas, duración y estimaciones de transporte terrestre. Su propuesta es explicar los compromisos entre coste y comodidad con información trazable.

**Estado actual: demo funcional de búsqueda, descubrimiento de escenarios, filtros y comparación inteligente.** El perfil `demo` funciona sin PostgreSQL, Docker ni credenciales de proveedores. Los escenarios son sintéticos: no hay compra, reservas o disponibilidad comercial. El servidor conserva la autoridad sobre precios, grupos y recomendaciones; el cliente permite añadir estimaciones terrestres manuales.

## Probar la demo en Windows

Requisitos: **JDK 21**, **Node.js y npm** compatibles con `frontend/package.json`, Git para obtener el código y un navegador. Se comprobaron Temurin 21.0.12+8, Node 24.21.0, npm 11.7.0 y Windows PowerShell 5.1. El Wrapper obtiene Maven 3.10.0; no hace falta instalar Maven globalmente. La primera resolución requiere Internet. Docker, PostgreSQL, claves de proveedores y Codex no son requisitos de la demo.

Clona este repositorio con su URL de GitHub y abre `airwise/`. Las dos terminales siguientes comienzan en esa raíz.

Terminal 1: construir y arrancar backend.

```powershell
Set-Location backend
.\mvnw.cmd --batch-mode --no-transfer-progress "-Dlogging.level.org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration=ERROR" clean verify
if ($LASTEXITCODE -ne 0) { throw 'La construcción del backend ha fallado.' }
Set-Location ..
java -jar backend/target/backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=demo --server.address=127.0.0.1 --server.port=8080 --airwise.demo.cors.allowed-origins=http://127.0.0.1:5173
```

Terminal 2: instalar desde el lockfile y arrancar frontend.

```powershell
Set-Location frontend
npm.cmd ci --no-audit --no-fund
if ($LASTEXITCODE -ne 0) { throw 'La instalación del frontend ha fallado.' }
npm.cmd run dev
```

Abre **http://127.0.0.1:5173**. En **Explora Airwise**, carga un escenario, revisa los campos y pulsa **Buscar vuelos**. Selecciona de dos a cuatro alternativas para comparar. **Ctrl+C** en cada terminal detiene su servicio.

La receta se verificó en AIR-030 con una copia limpia controlada de HEAD y el cambio de integridad del Wrapper, con cachés inicialmente vacías. No se afirma un clon remoto real ni una nueva ejecución en Linux/macOS. Los [requisitos, pruebas, uso posterior offline y problemas habituales](docs/developer-guide/DEMO_RUNTIME.md) amplían esta guía; [VALIDATION](docs/developer-guide/VALIDATION.md) registra resultados y límites.


## Qué está presente y qué está previsto

| Área | Presente en este checkout | Previsto, aún sin implementar o validar |
|---|---|---|
| Backend | Java21, Spring Boot4.1.2, dominio/proveedor demo, catálogo/búsqueda/comparación REST y perfil aislado | Controles de publicación y evolución autorizada |
| Dependencias backend | Web MVC, Security, Data JPA, Validation, Flyway, PostgreSQL, Actuator y DevTools resueltos | Configuración de persistencia/seguridad de negocio e integración completa |
| Pruebas | Backend: Jupiter 6.0.3 y 280 pruebas satisfactorias; frontend: 113 satisfactorias y una integración optativa omitida en la suite, ejecutada por separado. Resultados de AIR-030 en [VALIDATION](docs/developer-guide/VALIDATION.md) | Persistencia, TLS/HTTP2 y publicación pendientes; sin certificación integral de accesibilidad |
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

## Desarrollo y verificación

La [guía de desarrollo](docs/developer-guide/README.md) y la [guía frontend](docs/developer-guide/FRONTEND.md) describen las herramientas, pruebas e integraciones. Python 3.11+ se usa únicamente para el validador documental; no es necesario para ejecutar la aplicación. La construcción y el arranque actuales usan el JAR estándar y Vite; no dependen de recuperar `.local/`, generar un classpath de Surefire o instalar herramientas de agentes.

La primera resolución de dependencias requiere acceso a los repositorios oficiales. Después puede repetirse parte del trabajo con las cachés ya pobladas; esto no acredita una instalación inicial sin Internet ni aislamiento de red del sistema operativo. Las recetas anteriores y sus fallos se conservan como [histórico](docs/developer-guide/DEMO_RUNTIME.md#recetas-históricas-y-auxiliares).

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

Los incrementos AIR-025–029 incorporan textos coherentes, sistema de diseño, resultados, comparador y descubrimiento de escenarios; AIR-030 acredita la construcción y el arranque de una copia limpia controlada. PostgreSQL y las funciones de persistencia siguen sin integrar. AIR-022 está aplazada y AIR-023/AIR-024 permanecen bloqueadas: la reproducibilidad no autoriza una publicación ni cierra la auditoría de seguridad. El [registro de validación](docs/developer-guide/VALIDATION.md) conserva resultados actuales e históricos.
