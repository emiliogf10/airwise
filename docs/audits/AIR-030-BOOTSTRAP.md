# AIR-030 — arranque reproducible desde fuente limpia

**Hecha**, cierre6/12/2026; ejecuciones principales del4/12. Petición autorizada a1b03266, [plan](../../planning/AIR-030-PLAN.md) y [evidencia estructurada](assets/air-030/evidence.json). Orchestrator integra DevOps, Backend, Frontend, Security & QA y Documentation, realmente delegados y con máximo tres especialistas activos. No ejecución de Database, CI remoto, Docker, WSL, proveedores o servicios de pago.

## Qué se ha acreditado

El proyecto puede instalar dependencias, compilar, probar, empaquetar y arrancar en una **copia limpia controlada de fuente**, con cachés Wrapper/Maven/npm inicialmente vacías y separadas. No se ha realizado un clon remoto. Git estaba limpio al iniciar: `fc67ac6a89b3c85c981005bcf68de840dac188a4`. Se exportaron sus327archivos y se superpuso únicamente la nueva propiedad SHA-256 del Wrapper. Los hashes, ausencias iniciales y comandos están en el manifiesto; la documentación AIR-030 se actualiza después de comprobar la receta.

No se copiaron `.local` histórico, `target`, `dist`, `node_modules`, classpaths Surefire, credenciales o cachés existentes. La distribución Wrapper, repositorio Maven, caché npm, home de JVM, temporales, settings Maven y configuración npm tienen ubicaciones propias; los tres almacenes de dependencias tenían cero archivos. Entorno hijo allowlisted, sin variables de proveedores/proxy privado/JAVA_TOOL_OPTIONS ni opciones personales, con `MAVEN_SKIP_RC`. Los settings user/global y npmrc user/global usados eran vacíos conocidos. No se cambia configuración global.

La copia exportada requirió después una frontera Git nueva y vacía, sin índice, commits o remotos, para evitar que oxlint heredase el ignore de `.local` del repositorio padre. Se conserva el fallo inicial. No se cambia lint, sus reglas o la aplicación para hacerlo pasar. Véase F001.

## Requisitos efectivos

| Uso | Requisito y comprobación nueva |
|---|---|
| Backend |Java21, Temurin21.0.12+8; MavenWrapper3.3.4 only-script/Maven3.10.0, sin Maven global obligatorio|
| Frontend |Node compatible con engines del proyecto; probado24.21.0 y npm11.7.0 con lockfilev3|
| Obtener fuente |Git2.52.0.windows.1 comprobado; exportación local para esta validación, no clon remoto|
| Plataforma ejecutada |Windows/PowerShell5.1.26100.10068; Linux/macOS no ejecutados en AIR-030|
| Usar demo |Navegador y puertos loopback8080/5173, perfil demo; sin PostgreSQL, Docker o credenciales|
| Red |Necesaria para resolución inicial Maven/npm; solo repositorios oficiales configurados, presupuesto0€|
| Validación/documentación opcional |Python3.14 y agent-browser0.39.1 son herramientas de revisión, no requisitos para ejecutar la aplicación|

Las versiones restantes admitidas por engines no se convierten en plataformas probadas. El workflow existente usa Ubuntu24.04, Java21.0.12+8, Node24.21.0 y npm ci sin caché automática de setup-node; hace clean test y checks frontend, pero no acredita por sí solo el JAR, las integraciones o esta ejecución. No se modificó ni disparó CI.

## Diagnóstico e integridad

El fallo histórico de `spring-boot:help -o` correspondía a cinco dependencias del plugin ausentes en el repositorio local: buildpack-platform/loader-tools4.1.2, shade3.6.0, commons-logging1.3.5 y micrometer-observation1.16.8. Anteriormente también faltaba maven-jar-plugin3.5.1 para package. La resolución online nueva y los tres clean verify satisfactorios muestran que no hacía falta cambiar POM, dependencias o versiones: era una limitación de caché offline, no un defecto demostrado de Maven o Spring Boot. F007 de la [revisión post-AIR-027](POST-AIR-027-REVIEW.md) queda resuelto para este procedimiento; se mantiene su historia.

La única configuración de backend modificada es `distributionSha256Sum` en [propiedades del Wrapper](../../backend/.mvn/wrapper/maven-wrapper.properties). SHA-256 fijado: `1f6d9909266510f039f59aa0e13dcd2c66da85f043e56276e41f2918f8bddaff`. Central `.sha256` devolvió404; se descargó el [SHA-512 publicado por Apache](https://archive.apache.org/dist/maven/maven-3/3.10.0/binaries/apache-maven-3.10.0-bin.zip.sha512) y el [ZIP exacto configurado en Maven Central](https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.10.0/apache-maven-3.10.0-bin.zip). Coinciden en SHA-512; el SHA-256 procede de ese archivo ya contrastado, no de una descarga sin procedencia. Fuente/fecha/status/digests en manifiesto. Se acredita origen HTTPS y checksum oficial, sin afirmar verificación de firma PGP.

El Wrapper real descargó la distribución en su almacén vacío y aceptó el digest bueno. Una segunda copia y almacén vacíos, con digest deliberadamente incorrecto, devolvieron1 y el mensaje exacto de rechazo SHA-256; no se instaló ningún ejecutable Maven. Es un test negativo PASS por rechazo esperado, no un fallo del producto. No se alteró la implementación del Wrapper. Las distribuciones ya cacheadas no vuelven a verificarse por ese mecanismo: no equivale a una comprobación continua de integridad. Se atiende la recomendación P2 de AIR-023, no se cierra esa auditoría ni AIR-024.

Frontend:170entradas del lockfile,169paquetes con origen HTTPS registry.npmjs.org e integridad; el único hasInstallScript es fsevents2.3.3, opcional para Darwin. No hay lifecycle de instalación raíz, scripts remotos arbitrarios, repositorios añadidos o configuración privada necesaria. `npm ci` instaló100paquetes aplicables a Windows; `npm ls --depth=0` terminó0 y el lockfile no cambió. No se desactivaron indiscriminadamente scripts ni se usó npm install para sortear problemas.

## Evidencia ejecutada

IDs prefijados AIR-030; fecha/revisión/entorno comunes anteriores. Los comandos exactos, directorio, fecha UTC, duración y exit están en el manifiesto público; los logs extensos privados permanecen en `.local/air030` sin secretos publicados.

| ID | Tipo y responsable | Verificación nueva y resultado |
|---|---|---|
| AIR-030-EV-001 |E1/Root, Backend, DevOps, Frontend, QA|POM/Wrapper/perfiles/guards/CI/lock/scripts y327fuentes identificados; versiones y cachés vacías comprobadas|
| AIR-030-EV-002 |E2/E7/Root y Backend|Checksum oficial, Wrapper bueno0/9.980s y negativo1esperado/6.120s, cachés distintas|
| AIR-030-EV-003 |E2/Root|clean verify online0/71.973s:79fuentes main y29test compiladas,280pruebas/0fallos/0errores/0omitidas; JAR nuevo|
| AIR-030-EV-004 |E2/Root y Frontend|npm ci0/11.360s, npm ls0; typecheck/lint0,29archivos lint,113PASS/0fallos/1opt-inSKIPPED, build0. No resultados históricos reutilizados|
| AIR-030-EV-005 |E2/Root|clean verify offline0/57.163s y280pruebas; build frontend con npm offline0/9.442s, cachés propias ya pobladas|
| AIR-030-EV-006 |E2/E3/Root|Receta literal de build0/52.057s/280pruebas, misma lista de argumentos del quick start; settings/cache adicionales solo en entorno de validación conocido|
| AIR-030-EV-007 |E3/Root|JAR/Vite por comandos públicos, ambos loopback; verify-demo12HTTP0, verify-ui1PASS/6HTTP0 y verify-scenarios10HTTP0, repetidos en fase posterior offline|
| AIR-030-EV-008 |E4/Root y Frontend|43comandos CLI0, dos capturas1440×844, cargar sin POST/buscar/filtrar/restablecer/ordenar/seleccionar/comparar/estimar;100/110→140/110 y recomendaciónSCQ del servidor|
| AIR-030-EV-009 |E6/QA|Precheck guidance supply-chain y revisión independiente de resultados; dictamen final integrado al cierre|
| AIR-030-EV-010 |E2/Root|Guard de fuentes/artefactos/cachés originales, documentación, secretos ydiff; cierre posterior a su ejecución|

El JAR de60299811bytes incluye87librerías y Boot JarLauncher/BackendApplication en su manifest; no contiene DevTools ni clases de tests. Se ejecuta `java -jar`, sin classpath Surefire o archivos de argumentos históricos. Las tres suites backend son ejecuciones separadas de280casos, no840pruebas distintas: primera construcción limpia online, repetición offline y comprobación literal del quick start. No se cambiaron tests de producto ni aserciones. La integración omitida por defecto en la suite frontend se ejecutó por separado satisfactoriamente; jsdom no se presenta como navegador real.

Los servicios partieron de esa copia, con CORS exacto `http://127.0.0.1:5173`, Vite proxy actual y perfil demo. No se ampliaron CORS, reglas de seguridad o interfaces de escucha. Las dos parejas de procesos propios y la sesión air030-review se cerraron y los puertos se liberaron. El recorrido renderizado se ve en [portada](assets/air-030/clean-copy-home-1440.png) y [subtotal comparado](assets/air-030/clean-copy-ground-comparison-1440.png); Root inspeccionó ambas capturas originales. La recomendación se obtiene del servidor con estimaciones ilustrativas manuales40/0, nunca precios reales, reservas o importes precargados. No es otra auditoría visual integral o certificación de accesibilidad.

## Receta recomendada y funcionamiento posterior

El [quick start](../../README.md) y [DEMO_RUNTIME](../developer-guide/DEMO_RUNTIME.md) indican requisitos, dos terminales, construcción estándar, JAR demo, npm ci/run dev, URL y Ctrl+C. Se comprobaron los mismos argumentos de usuario, con aislamiento adicional explícito de settings/cachés solo para la prueba. No se introducen scripts de producto cuando pocos comandos bastan. Los helpers privados de evidencia no son dependencia del proyecto.

La instalación inicial necesita Internet. Después se acreditan Maven --offline con caché poblada, build frontend con paquetes instalados y arranque JAR/Vite e integraciones locales con npm offline. No se instrumentó bloqueo de red del SO ni captura completa de tráfico: esos modos no prueban una primera instalación sin Internet o ausencia absoluta de tráfico externo. El runtime demo no requiere proveedores, Docker, PostgreSQL o credenciales.

## Hallazgos, límites y trazabilidad

| ID | Tipo/gravedad | Prioridad/esfuerzo/confianza | Evidencia | Verificación/resolución |
|---|---|---|---|---|
| AIR-030-F001 |Bloqueo de instrumentación; no defecto de producto/No aplicable|P2/XS/Alta: impedía acreditar lint de la copia|EV001/004/009|Confirmado/Resuelto|
| REV-POST-AIR027-20261130-F007 |Bloqueo de caché/canal offline/No aplicable|P2/M/Alta|EV002/003/005/006|Confirmado/Resuelto para el arranque estándar nuevo|

F001: reproducir exportando dentro de `.local` sin frontera Git y ejecutando npm run lint; oxlint hereda el ignore padre y devuelve1 por0archivos. Causa confirmada por configuración y rerun: inicializar únicamente metadatos Git vacíos en la copia, con configuración global/system excluida y template vacío propio. No se hace add/commit/remote ni se cambia el índice del usuario. Mantiene fuente/cachés iniciales y permite el comando sin bypass de reglas:29archivos,0warnings/0errores. Testigo del fallo conservado; no vulnerabilidad ni nueva funcionalidad. Criterio resuelto: mismo npm run lint analiza archivos reales en copia limpia manteniendo producto/ignores intactos. Depende solo de Git ya requerido y de la copia propia autorizada.

Otros límites: Windows comprobado; Linux/macOS y nuevo CI remoto no ejecutados. No clon remoto, firma PGP, sandbox OS estricto de security-audit, despliegue o auditoría integral. Las limitaciones previas de seguridad permanecen. La skill global security-audit se leyó íntegramente (sin versión semántica declarada; SHA-256 `2a68ab5531dfccedac2b054e0814f2b6517daae9887b3ee40afcc5d8a7063c3a`) y solo se aplicó como guidance: fuentes/integridad/límite de confianza/entorno/evidencia. No hunters ni validadores oficiales. Skills locales task-planning/testing-and-review/documentation-sync y agent-browser/core aplicadas; modern-web-guidance no pertinente al no cambiar UI. No instalación de skills o herramientas globales.

El alcance conserva negocio Java, REST, fixtures, comparación/admisión/persistencia/proveedores, POM, scripts Wrapper, dependencias/lockfile/CI, configuración global y evidencias históricas. Único cambio backend: checksum autorizado, misma versión y URL. AIR-022 permanece aplazada y AIR-023/AIR-024 bloqueadas y recuperables. La recomendación P3 sobre aserciones de red del cliente no se implementa en esta tarea.

## Cierre y siguiente propuesta

Al redactar el informe inicial quedaban revisión, sincronización, guard y limpieza; su resultado final se registra al cierre. Se conservarán manifiestos/checksums/logs necesarios, sin incorporar cachés, JAR o node_modules a Git. La recuperación de tareas bloqueadas y los artefactos habituales del usuario permanecen protegidos.

Siguiente recomendado: **AIR-032, propuesta de presentación profesional del portfolio y preparación de una futura demo pública**. ID libre comprobado antes de registrarlo, sin iniciar. Prioridad P2/esfuerzo S: seleccionar evidencias existentes, explicar recorrido diferencial y arquitectura y concretar puertas de publicación aporta más valor que añadir funcionalidad indefinidamente. No autoriza despliegue: AIR-023/AIR-024, contrato de red, TLS/cabeceras, límites de recursos y configuración del host deben resolverse o evaluarse antes de exposición pública. IMP-013/014 y nuevas métricas siguen propuestas separadas; no se implementan ahora.

## Preservación del target original y decisión — 6/12/2026

**AIR-030-F002 — diferencia en artefactos compilados originales.** Observación confirmada, categoría entorno/concurrencia, gravedad informativa, prioridad P2 durante el cierre, esfuerzo S, confianza alta en los datos y limitada en la atribución de escritura. No se clasifica como vulnerabilidad o defecto de negocio. Evidencia **AIR-030-EV-011**, inspección estática de Root/DevOps/QA y comparación con el baseline previo, mismo HEAD/entorno anterior; diagnóstico del6/12 sobre cambios fechados el4/12. No se ejecutó ni recompiló el target original.

La comparación de9165archivos locales detectó234entradas de `backend/target` distintas o ausentes, de las que6son auxiliares sintéticas; los8931restantes mantienen su hash, incluidos dependencias, cachés requeridas y recuperación AIR-023/AIR-024. Las clases presentes cambiaron el4/12 a19:18:06–19:18:08UTC, antes del primer Wrapper de la copia a19:20 y su build a19:22. Los56reportes Surefire y4metadatos Maven originales permanecen idénticos. No afirmar que los9165archivos quedaron inmutables.

El target actual tiene228clases comunes Java21, frente a234de Maven. Las seis auxiliares de enum switch se sustituyen por métodos `$SWITCH_TABLE$` en sus contenedoras; no hay referencias actuales a las auxiliares ausentes. Los228pares no presentan diferencias en campos/métodos públicos o protegidos no sintéticos; los234archivos de Maven coinciden exactamente con los hashes del baseline previo. El patrón corresponde a la estrategia de [tablas sintéticas documentada por Eclipse](https://github.com/eclipse-jdt/eclipse.jdt.core/wiki/ECJ-Bindings). El proyecto del servidor JDT está vinculado al backend original, usa sus salidas target y sus índices se actualizaron a19:18:10UTC, coherente con la cronología. Son indicios sólidos de recompilación del IDE; no existe captura forense de quién escribió cada archivo. Igualdad de API y ausencia de referencias rotas no acreditan equivalencia funcional completa ni una ejecución de tests del target actual.

El usuario eligió expresamente el6/12 **conservar el target actual y cerrar con la salvedad documentada**. No se restauran, borran ni recompilan esos archivos, respetando la sección7 de la petición. La reserva de inmutabilidad queda reconocida y aceptada, no transformada en un PASS de hashes. El bootstrap limpio se acredita por separado con los builds y runtime de la copia. F002 queda documentado y cerrado por decisión de conservación, sin atribuir una reparación o test inexistentes. La decisión y cifras constan en el manifiesto público; los detalles locales permiten revisar cada entrada.

## Cierre final — 6/12/2026

DoD acreditada tras QA favorable con la excepción expresamente aceptada. Guard:314archivos protegidos de fuente idénticos;8931archivos locales intactos y234excepciones compiladas del target, incluidas6auxiliares ausentes. No se restauran ni recompilan originales; no se afirma inmutabilidad completa ni equivalencia funcional probada de ese target. HEAD e índice sin cambios, dos capturas conSHA válidos, historia y recuperación AIR-023/AIR-024 preservadas. Validador documental y git diff --check correctos; búsqueda limitada de nuevas rutas privadas/credenciales sin coincidencias, sin auditoría exhaustiva de secretos.

Las copias de validación, caches nuevas y ZIP de distribución/exportación se retiraron tras comprobarlos:8831archivos/377005595bytes lógicos. Se conservan logs (incluido lintFAIL), prueba negativa del Wrapper, checksum oficial y procedencia, manifiestos de inputs/resultados, diagnósticos y decisión, además del informe y las dosPNG públicas. Los helpers locales son evidencia privada, no requisitos de ejecución. Las cachés y artefactos habituales del usuario permanecen como estaban salvo la salvedad de clases ya aceptada; limpieza no toca ese target.

AIR-030/IMP-015 quedan Hechas, con transición En curso→En revisión→Hecha tras evidencia y autorización de la salvedad. AIR-032/IMP-016 se registra solo como Propuesta; AIR-022 aplazada, AIR-023/AIR-024 Bloqueadas. No commit, push o publicación. El checkpoint activo se retira después de la reverificación final.
