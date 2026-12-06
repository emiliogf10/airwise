# Ejecución demo reproducible — AIR-030

## Arranque recomendado desde PowerShell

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

La receta se verificó en AIR-030 con una copia limpia controlada de HEAD y el cambio de integridad del Wrapper, con cachés inicialmente vacías. No se afirma un clon remoto real ni una nueva ejecución en Linux/macOS. Los apartados siguientes amplían los requisitos, pruebas, uso posterior offline y problemas habituales; [VALIDATION](VALIDATION.md) registra resultados y límites.

## Requisitos y alcance de la comprobación

| Requisito | Uso y versión comprobada |
|---|---|
| JDK 21 | Compilar, probar y ejecutar backend. Temurin 21.0.12+8 comprobado. |
| Maven Wrapper | Distribución 3.10.0 fijada por el proyecto; Maven global opcional. |
| Node.js/npm | Instalar y desarrollar frontend. Node 24.21.0/npm 11.7.0 comprobados; otros rangos declarados no equivalen a una matriz ejecutada. |
| Git | Obtener el repositorio. La validación usó una exportación controlada de HEAD y un overlay mínimo de AIR-030, no un clon remoto. |
| Navegador | Utilizar la demo y comprobar el flujo renderizado. |
| Red | Necesaria inicialmente para distribución Wrapper, plugins/dependencias Maven y paquetes npm del lockfile. No para consultar proveedores de vuelos. |
| Puertos | Loopback 8080 para backend y 5173 para Vite; deben estar libres. |
| Python 3.11+ | Solo validación de documentación, no runtime. |
| Docker/PostgreSQL/credenciales/Codex | No requeridos por el perfil demo. |

Windows y PowerShell 5.1 se comprobaron directamente. No se ejecutó una nueva validación de Linux/macOS ni un workflow remoto en AIR-030. La información histórica de CI no sustituye esa comprobación.

En una shell Bash, la equivalencia prevista usa `bash ./mvnw` desde `backend/` y `npm` en lugar de `npm.cmd`; CI ya invoca el Wrapper de ese modo porque su archivo no tiene permiso ejecutable versionado. Estas equivalencias no se ejecutaron en Linux/macOS durante AIR-030 y no acreditan compatibilidad multiplataforma completa.

`clean verify` compila fuentes, ejecuta las pruebas y genera `backend/target/backend-0.0.1-SNAPSHOT.jar`. El artefacto reempaquetado permite arrancar sin clases de tests, argumentos preparados por otra tarea o el classpath histórico de Surefire. La propiedad de logging del comando evita imprimir la contraseña efímera del test de contexto original; no omite pruebas ni desactiva controles del perfil demo. El JAR comprobado excluye DevTools, por lo que su arranque no necesita la propiedad JVM temprana usada por el classpath histórico.

La conexión es exacta: el navegador usa 127.0.0.1:5173, Vite envía `/api` a 127.0.0.1:8080 y el backend permite ese origen concreto. No sustituya 127.0.0.1 por localhost, amplíe CORS o abra el firewall. `npm run preview` sirve en 4173 sin el proxy API y no sustituye esta receta.

## Construcción, pruebas y uso posterior offline

Desde `frontend/`, con la instalación completada:

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build
```

Con backend y Vite activos, desde `frontend/`:

```powershell
npm.cmd run test:integration
npm.cmd run test:integration:ui
node scripts/verify-scenarios.mjs
```

Las dos primeras verifican cliente HTTP y UI/jsdom con HTTP local real; no observan un navegador. El tercer comando contrasta las consultas publicadas del [dataset](DEMO_SCENARIOS.md). La prueba de navegador de AIR-030 es un recorrido mínimo del producto recién construido, separado de las auditorías visuales anteriores. Cantidades y resultados actuales en [VALIDATION](VALIDATION.md).

Después de resolver distribución, plugins y dependencias, puede repetirse el comando Maven agregando `--offline`. La construcción frontend se repite con dependencias instaladas y modo offline de npm. El JAR y Vite arrancan con recursos locales ya preparados. Las comprobaciones posteriores de AIR-030 usaron sus propias cachés pobladas: el modo offline del gestor no es un firewall ni demuestra que el primer `npm ci` funcione sin Internet.

## Integridad y resolución de problemas

La [configuración del Wrapper](../../backend/.mvn/wrapper/maven-wrapper.properties) conserva versión y URL HTTPS y fija `distributionSha256Sum`. El ZIP exacto se contrastó con el [SHA-512 publicado por Apache](https://archive.apache.org/dist/maven/maven-3/3.10.0/binaries/apache-maven-3.10.0-bin.zip.sha512); de ese archivo acreditado se obtuvo SHA-256. Se probó aceptación con caché vacía y rechazo de un digest deliberadamente incorrecto en una copia separada. No se afirma verificación de firma PGP ni cierre de AIR-023.

| Problema | Comprobación y actuación |
|---|---|
| Puerto 8080/5173 ocupado | Identifique el proceso; no detenga uno ajeno. La receta usa esos puertos y Vite exige 5173. |
| El navegador no comunica con backend | Arranque ambos procesos y use127.0.0.1:5173; compruebe perfil `demo`, puerto 8080 y origen CORS exacto. |
| No existe el JAR | Ejecute `clean verify` y compruebe su código de salida; no recupere un JAR o classpath de otra tarea. |
| Maven offline no encuentra un plugin/dependencia | Complete primero la resolución online permitida. Una caché incompleta no demuestra un defecto del proyecto. |
| Fallo de red/TLS o integridad | Conserve el error y compruebe acceso al repositorio oficial; no desactive TLS o checksum ni introduzca credenciales/mirrors privados como requisito. |
| Java/Node incompatibles | Compruebe `java --version`, `node --version` y `npm.cmd --version` frente a los requisitos. |
| Vite preview muestra UI sin API | Use `npm.cmd run dev`; preview no incluye el proxy de esta integración. |

La verificación de AIR-030 separó home/configuración, distribución Wrapper, repositorio Maven, caché npm y temporales inicialmente vacíos, sin reutilizar los del workspace habitual. Sus directorios eran instrumentación propia de validación: un desarrollador no necesita copiarlos ni conocer su ubicación para seguir el quick start. No se modifican archivos de configuración global ni se necesitan secretos.

La copia exportada se encontraba dentro de un directorio ignorado del workspace habitual. Oxlint heredó inicialmente esa exclusión; la verificación estableció una frontera Git vacía propia para la copia, sin commits, índice de usuario o remoto. No se cambió la configuración del linter ni se convirtió el intento inicial en satisfactorio. Un clon ordinario ya tiene su propia frontera de repositorio; ese ajuste pertenece al método de verificación, no a la receta del usuario.

## Recetas históricas y auxiliares

Lo que sigue conserva las comprobaciones de AIR-014/AIR-015 y post-AIR-027 con sus fechas, resultados y limitaciones originales. Las referencias a `.local/`, Surefire y propiedades de DevTools pertenecen a esas ejecuciones; no son requisitos del arranque recomendado anterior. No se transforman retrospectivamente sus fallos offline o clases ya compiladas en un bootstrap limpio.


**Actualizada el17/11/2026 con AIR-015.** Perfil explícito, catálogo/búsqueda/comparación, proveedor DEMO único y controles HTTP verificados. La suite integral pasa238 pruebas; resultados en [VALIDATION](VALIDATION.md), política en [BASELINE](../security/BASELINE.md), uso en [DEMO_USAGE](../api/DEMO_USAGE.md) y decisión de transporte en [ADR-0005](../decisions/0005-demo-body-read-deadline.md).

## Perfil y componentes reales

- `application-demo.properties` contiene exclusivamente configuración del modo demo. No se ha tocado application.properties, aplicación principal, POM, Wrapper ni el test original.
- `config.demo.DemoRuntimeConfiguration` registra Clock operativo UTC y DemoFlightProvider solo bajo perfil demo activo explícito. No se acepta demo como perfil por defecto ni combinado con otro perfil.
- Se excluyen únicamente `org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration` y `org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration`. No hay exclusiones preventivas JPA/Flyway.
- `DemoStartupGuard`, BeanFactoryPostProcessor estático, rechaza todas las propiedades spring.datasource.*, spring.flyway.url/user/password y definiciones DataSource, XADataSource, JdbcConnectionDetails, EntityManagerFactory o Flyway antes de instanciar singletons. No imprime valores ni inicia conexiones. No es un sandbox contra código arbitrario.
- `flightsearch.api.DemoSearchConfiguration` compone catálogo y caso de uso con el adaptador demo existente. No se registra ninguna fuente REAL.
- `flightcomparison.api.DemoComparisonConfiguration` añade motor y servicio de comparación sobre `DemoSearchService.reconstruct`, sin almacenamiento o llamadas nuevas de proveedor.
- `http.DemoHttpConfiguration` registra Security, límite de bytes/JSON, admisión, errores y cabeceras. Cobertura de los cinco dispatchers; FORWARD/INCLUDE/ASYNC no ejecutan negocio. ERROR interno solo escribe un error sanitizado, sin CSRF, nueva cuota o nuevo UUID.

Bind predeterminado127.0.0.1, sin confiar en Forwarded/X-Forwarded-*. Actuator web/JMX cerrado, sin usuario/password generado ni sesión. CORS externo vacío. Perfil desactiva LiveReload/defaults de desarrollo, pero la propiedad de perfil restart.enabled=false llega tarde para impedir el primer RestartClassLoader: se exige también `-Dspring.devtools.restart.enabled=false` en la JVM antes del main. Una guarda compara la identidad real del protocolo y los loaders de filtro/deadline y aborta antes de bind ante separación. DevTools permanece como dependencia; no se modifica el main ni se presenta este classpath como distribución de producción.

## Compilar y probar en el entorno comprobado

Se reutilizó únicamente la distribución Maven 3.10.0 y la caché AIR-011 del workspace. Java Temurin 21.0.12+8. Desde una sesión PowerShell dedicada en la raíz, sin variables externas de proveedores/Java/Maven/Spring ni DEBUG/TRACE/LOGGING_LEVEL_* heredadas:

```powershell
$airwiseRoot = (Get-Location).Path
$airwiseCache = Join-Path $airwiseRoot '.local/air011'
$env:MAVEN_USER_HOME = Join-Path $airwiseCache 'maven-home'
Push-Location backend
try {
    .\mvnw.cmd -o -B -ntp "-Dmaven.repo.local=$airwiseCache/repository" clean test
} finally { Pop-Location }
```

Resultado actual ejecutado:74 fuentes principales,25 fuentes de tests,238 pruebas en24 clases JUnit; cero fallos/errores/omitidas. Las asignaciones son de la sesión dedicada; no se modifica configuración global. Offline necesita caché previa y no acredita un clon sin ella. Los resultados181 de AIR-014 se conservan en el histórico de VALIDATION.

En AIR-014, `mvnw.cmd -o ... package` falló por maven-jar-plugin3.5.1 ausente de caché, sin descargar nada o alterar el POM. AIR-015 no repitió ni acredita empaquetado. Se valida arranque Java directo; spring-boot:run y un paquete de producción siguen sin acreditar.

## Arranque Java independiente comprobado

Además de SpringBootTest con servidor real, se lanzó la aplicación principal en un proceso Java separado, perfil demo y puerto aleatorio. Al no disponer del plugin de empaquetado, se reutilizó el classpath resuelto de Surefire, excluyendo test-classes. Esta es una receta local de verificación, no un formato de distribución:

```powershell
$airwiseReport = Get-ChildItem backend/target/surefire-reports/TEST-*.xml | Select-Object -First 1
[xml]$airwiseXml = Get-Content -Raw -LiteralPath $airwiseReport.FullName
$airwiseClasspath = ($airwiseXml.testsuite.properties.property | Where-Object name -eq 'java.class.path').value
$airwiseClasspath = (($airwiseClasspath -split ';' | Where-Object { $_ -notlike '*test-classes*' }) -join ';').Replace('\', '/')
New-Item -ItemType Directory -Force .local/air015 | Out-Null
$airwiseArguments = @('-Dspring.devtools.restart.enabled=false', '-cp', ('"' + $airwiseClasspath + '"'), 'com.airwise.backend.BackendApplication', '--spring.profiles.active=demo', '--server.port=0')
[System.IO.File]::WriteAllLines((Join-Path (Get-Location).Path '.local/air015/demo-java.args'), $airwiseArguments, [System.Text.UTF8Encoding]::new($false))
java '@.local/air015/demo-java.args'
```

Se ejecutó `java @.local/air015/demo-java.args` con esas opciones desde la raíz, entorno hijo saneado y caché existente. En la verificación final AIR-015 Tomcat anunció el puerto temporal63505; curl verificó24 comprobaciones, incluidos catálogo/búsqueda anteriores, comparación200 por las cuatro primarias y errores400/409/422/503. El proceso fue detenido al terminar. Use Ctrl+C cuando lo arranque manualmente. El classpath contiene librerías de pruebas, aunque no sus clases: no se presenta como distribución de producción.

## Relojes, cotas y límites de transporte

El dataset demo-v1 conserva evaluación fija `2027-01-01T00:00:00Z`, calendario 2027 y sus fixtures. Se validan fechas contra ese calendario, independientemente del día real. El reloj operativo del servidor fija UUID/deadline; los buckets usan nanoTime. Ninguno cambia identidades o precios sintéticos.

Fan-out secuencial de hasta tres orígenes, sin reintentos y plazo compartido de hasta dos segundos, truncado a segundos. Chequeos cooperativos antes/después del adaptador demo en memoria; no se promete cancelación dura de un futuro adaptador arbitrario.

Bytes efectivos 65536, lectura máxima65537, incluidos chunked/sin Content-Length; parser profundidad12/tokens10000/cadenas1024/nombres128/números32. Cabeceras del conector8192 bytes y query4096 bytes. Buckets60/IP y300global con recargas1/s y5/s, concurrencia2/IP y8global, mapa10000 claves/TTL10min. Límites observados en pruebas; no defensa distribuida o DDoS completa.

**Lectura absoluta5s comprobada:** BodyReadDeadline delimita el scope síncrono y DemoDeadlineProtocol espera con Selector local únicamente por el tiempo monotónico restante, incluido framing/trailers chunked. BodyReadValve evita drenaje posterior de cuerpos incompletos. Sin tareas lectoras diferidas; recursos retirados en finally. Goteo continuo, bloqueo a4,2s, chunk-header/trailers y desconexión probados; el proceso Java independiente rechazó goteo en5.01s con400 JSON. El diagnóstico anterior6,06s se conserva como fallo corregido, no como garantía actual. Este transporte se configura solo en demo, HTTP/1.1 NIO; TLS/HTTP2 fallan antes del bind y requieren validación propia. No se promete scheduling en tiempo real del SO. [ADR-0005](../decisions/0005-demo-body-read-deadline.md) registra mantenimiento y alcance.

Sin demo no se filtran estos beans/exclusiones. El test original sigue con su exclusión local. Persistencia/producción requerirán tarea autorizada y pruebas reales de PostgreSQL/JPA/Flyway. AIR-015 incorpora comparación manteniendo estas restricciones. El cliente demo AIR-018 está verificado, sin modificar archivos de este arranque; consulte la [conexión frontend](FRONTEND.md) y sus opciones locales de puerto/allowlist. Los proveedores externos siguen sin implementar.

## Verificación de DevTools y classloaders

El primer arranque independiente posterior a180 tests verdes todavía tardó8,09s: DevTools separó el ThreadLocal en dos loaders. Se confirmó con traza de carga de clases. El arranque temprano con la opción JVM indicada rechazó goteo en5,01s, conservando DevTools en classpath. Un segundo arranque con restart habilitado fue rechazado por la guarda antes de abrir el puerto. RestartLauncher devolvió código0 pese a `Application run failed`; en ese modo el código de proceso no basta para declarar arranque correcto. La receta válida desactiva restart antes del main, y las pruebas verifican respuesta HTTP real. Evidencia en VALIDATION.

## Arranque conjunto desde PowerShell — revisión post-AIR-027

Verificado el30/11/2026 en el workspace existente: Java21.0.12+8, WrapperMaven3.10.0, Node24.21.0/npm11.19.0, clases y dependencias locales ya disponibles. La generación de argsfile se ejecutó en PowerShell y Java lo ejecutó con catálogo200/demo-v1/cuatroitems; el mismo perfil/puertos/origen fue probado con Vite, HTTP/UI y navegador. No se comprobó VS Code como interfaz gráfica ni un clon sin caché; las terminales PowerShell no necesitan extensiones especiales.

Requisitos: distribución y repositorio Maven existentes en `.local/air011`, `frontend/node_modules` presente y puertos8080/5173 libres. Sin PostgreSQL, Docker, claves o servicios pagos. Desde sesión dedicada en la raíz airwise, sin opciones externas Java/Maven/Spring que alteren el perfil; no imprima valores sensibles. La guarda demo rechaza DataSource o perfiles combinados. Las variables de la receta son de la sesión, no configuración global. No ejecutar instalaciones/descargas como parte de esta revisión.

Terminal1 (raíz):

```powershell
$airwiseRoot = (Get-Location).Path
$airwiseCache = Join-Path $airwiseRoot '.local/air011'
$env:MAVEN_USER_HOME = Join-Path $airwiseCache 'maven-home'
Push-Location backend
try {
    .\mvnw.cmd -o -B -ntp "-Dmaven.repo.local=$airwiseCache/repository" test
    if ($LASTEXITCODE -ne 0) { throw 'No continúes: Maven ha fallado' }
} finally { Pop-Location }

$airwiseReport = Get-ChildItem backend/target/surefire-reports/TEST-*.xml | Select-Object -First 1
[xml]$airwiseXml = Get-Content -Raw -LiteralPath $airwiseReport.FullName
$airwiseClasspath = ($airwiseXml.testsuite.properties.property | Where-Object name -eq 'java.class.path').value
if (-not $airwiseClasspath) { throw 'Falta classpath Surefire; comprueba el test' }
$airwiseClasspath = (($airwiseClasspath -split ';' | Where-Object { $_ -notlike '*test-classes*' }) -join ';').Replace('\', '/')
New-Item -ItemType Directory -Force .local/demo | Out-Null
$airwiseArguments = @(
    '-Dspring.devtools.restart.enabled=false',
    '-cp', ('"' + $airwiseClasspath + '"'),
    'com.airwise.backend.BackendApplication',
    '--spring.profiles.active=demo',
    '--server.port=8080',
    '--server.address=127.0.0.1',
    '--airwise.demo.cors.allowed-origins=http://127.0.0.1:5173'
)
[IO.File]::WriteAllLines((Join-Path $airwiseRoot '.local/demo/java.args'), $airwiseArguments, [Text.UTF8Encoding]::new($false))
java '@.local/demo/java.args'
```

Terminal2 nueva, desde raíz:

```powershell
Set-Location frontend
npm.cmd run dev
```

Abrir http://127.0.0.1:5173 y pulsar Cargar ejemplo demo → Buscar vuelos. Usar127.0.0.1, no sustituir por localhost: la allowlist y el proxy son exactos. El frontend requiere8080 mientras que la receta histórica anterior con port0 era una verificación aislada. `npm run preview` no incorpora el proxy de desarrollo, por lo que no sustituye este procedimiento. Detener ambos procesos con Ctrl+C en sus terminales.

Escenarios demo-v1 (calendario2027, no el día real): OPO+SCQ→MAD ida/vuelta10–17feb ofrece2ofertas+observación; OPO→MAD soloida12feb ofrece8incluido0/null/USD;14febvacío completo;13febfallo503;11–18feb con dos orígenes parcial. No se espera cobertura de todas las fechas válidas.

El Wrapper offline `test` volvió a ejecutar280pruebas satisfactoriamente, pero las clases estaban actualizadas: no es compilación limpia. `spring-boot:help` offline falló por cinco dependencias del plugin ausentes en caché; no se ejecutó run/package ni se descargó nada. La receta Java es un classpath de verificación con bibliotecas de tests, no una distribución de producción. Resultados, bloqueos y propuesta siguiente en la [revisión post-AIR-027](../audits/POST-AIR-027-REVIEW.md).
