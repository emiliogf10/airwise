# AIR-030 — bootstrap reproducible

**Estado: Hecha.** Autorización adjunto a1b03266, 4/12/2026. Solo reproducibilidad, documentación y checksum mínimo del Wrapper. AIR-029/IMP-012 y AIR-031 Hechas; AIR-022 aplazada y AIR-023/AIR-024 bloqueadas. Sin fases posteriores, CI remoto, pagos, proveedores o modificaciones de negocio/dependencias/versiones.

## Fuente y aislamiento

Git limpio al iniciar, HEAD `fc67ac6a89b3c85c981005bcf68de840dac188a4`; copia controlada mediante exportación de HEAD y overlay explícito de cambios AIR-030, sin tocar índice/stash/commits. Se acredita esa copia, no clon remoto. Inventario/hash de todos los archivos exportados y ausencia inicial de `.local`, `.git`, `target`, `dist`, `node_modules`, caches y archivos auxiliares anteriores.

Separar copia de fuente, distribución Wrapper, repositorio Maven, home de JVM, settings vacíos sin credenciales/mirrors, configs npm user/global vacías, caché npm y temporales; todos propios bajo `.local/air030`. Childenv por allowlist, sin configuración personal/variables de proveedores, JAVA_TOOL_OPTIONS, MAVEN_ARGS o npmconfig heredados. `MAVEN_SKIP_RC=true`, `MAVEN_USER_HOME` propio para distribución y `-Dmaven.repo.local` para dependencias. No poblar caches desde descargas de investigación ni desde el workspace original. Windows PowerShell5.1 comprobado; plataformas restantes solo si se ejecutan realmente.

## Trabajo y propiedad

1. Root baseline/protección y plan; Backend inspecciona contratos/POM/plugin/Wrapper y procedencia oficial; QA lee `security-audit` íntegra y aplica solo guidance de cadena de suministro. DevOps prepara harness privado y receta estándar; máximo tres especialistas activos.
2. Root acredita ZIP exacto3.10.0 por SHA-512 publicado por Apache HTTPS y deriva SHA-256 del archivo ya contrastado: Central `.sha256` devuelve404, no se inventa digest. Única modificación autorizada backend: `distributionSha256Sum`; versión/URL/scripts/POM intactos. Probar Wrapper bueno con cache vacía y rechazo de digest erróneo en copia independiente, nunca debilitando el Wrapper del producto. No se afirma verificación de firma PGP.
3. Root ejecuta herramientas/harness; DevOps dueño `.local/air030/devops`, Backend notas `.local/air030/backend`; Frontend revisa lock/scripts y prepara E4 mínimo sin tocar UI/deps; QA independiente `.local/air030/qa`. Docs README/DEMO_RUNTIME/guías tras evidencia; planificación, VALIDATION/informe/inventario/cierre Root. Sin escritores concurrentes de los mismos archivos.
4. Copia limpia: Wrapper versión e integridad, `clean verify` backend online, JAR reempaquetado real sin DevTools/testclasses, npm ci con scripts inspeccionados y lock íntegro; typecheck/lint/suite/build. Ejecutar backend JAR y Vite loopback con perfil demo/CORS/proxy actuales, HTTP/UI/scenarios y browser principal (no nueva auditoría visual integral).
5. Cache propia ya poblada: evaluar clean verify Maven offline y builds/arranque locales. Diferenciar offline del gestor de aislamiento de red del SO; no prometer instalación inicial sin Internet.
6. Documentar receta estándar de pocos comandos, probarla literalmente en copia; requisitos y errores claros. Docs/checks/hash/historia/DoD y limpieza solo de recursos propios al finalizar. Sin scripts nuevos de producto si dos terminales bastan.

## Criterios de aceptación

| ID | Criterios de petición y evidencia necesaria |
|---|---|
| AC01 |Requisitos efectivos y versiones comprobados; solo Java/Node/npm/Git/navegador según uso. Python documentación opcional; sin Docker/BD/credenciales.|
| AC02 |Copia controlada identificada por HEAD/overlay/hash y ausencia inicial de artefactos; caches Wrapper/Maven/npm vacías aisladas y settings/env sanitizados.|
| AC03 |Resolución oficial/integridad real Wrapper y lockfile; test positivo/negativo checksum; sin nuevos repositorios/versiones/deps ni configuración global.|
| AC04 |Backend compilado limpiamente desde esa fuente, suite y artefacto nuevos; npm ci/type/lint/suite/build desde fuente y deps nuevas. Registrar PASS/FAIL/SKIPPED exactos, no cifras históricas como actuales.|
| AC05 |JAR/perfil demo y Vite loopback sin PostgreSQL/Docker/keys; endpoints, HTTP/UI/scenarios y TCE100/110→140/110+recomendación del servidor funcionales. Browser mínimo si disponible.|
| AC06 |Receta definitiva literalmente ejecutada, sin Surefireclasspath/.local histórico o rutas personales. Pruebas posteriores offline con cache propia y límites declarados.|
| AC07 |Resultados/fallos/procedencia/limitaciones trazables bajo REVIEW_PROTOCOL, docs/planning sincronizados; sin secrets; QA real y guard de archivos protegidos/caches/entorno, evidencia AIR023/024 preservada.|
| AC08 |Servicios/sesión propios cerrados, puertos liberados y limpieza segura documentada. AIR023/024 siguen bloqueadas; AIR030 soloHecha si objetivo principal acreditado. Siguiente incremento propuesta libre, sin iniciar.|

AC01–08 agrupan los19criterios de la petición, sin excluirlos. DoD general del backlog; conserver checkpoint activo si bloqueado/incompleto. Se aplican task-planning, testing-and-review, documentation-sync, security-audit solo guidance y agent-browser cuando proceda. No modern-web-guidance por no cambiar UI, ni instalaciones adicionales. Esta era la condición del plan inicial; la implementación y el cierre siguientes registran los resultados ejecutados.

## Revisión6/12 y excepción aceptada

El objetivo de bootstrap está acreditado por ejecuciones4/12 y revisión independiente. El6/12 el usuario elige conservar el target original actual y cerrar con salvedad de234entradas compiladas diferentes/ausentes. No se restaura ni modifica ese directorio. Se mantiene la reserva explícita de inmutabilidad, separada del PASS de fuente/build/runtime de la copia. Los8931archivos locales restantes y fuentes protegidas se comprueban en el guard final. Evidencias y diagnóstico en [informe](../docs/audits/AIR-030-BOOTSTRAP.md). Guard, documentación y limpieza completados; no se repiten pruebas funcionales ya satisfechas.

## DoD y cierre — 6/12/2026

AC01–08 acreditados por ejecuciones del4/12, QA independiente, diagnóstico y decisión del6/12. Se acepta explícitamente conservar el target actual con excepción de inmutabilidad:8931archivos locales intactos y234entradas de clases diferentes/ausentes, sin restauración ni tests originales. Los314archivos protegidos de fuente permanecen idénticos; único cambio backend autorizado es SHA de Wrapper. HEAD/índice originales intactos, capturas/historia/recuperación preservadas, documento/diff correctos y puertos libres.

Se retiran solo las copias de fuente y caches/archivos ZIP de esta tarea tras sus comprobaciones,8831archivos/377005595bytes lógicos; quedan logs, inputs/hashes, procedencia/digest, fallos y diagnósticos, decisión y evidencias públicas. Ninguna caché habitual, node_modules/target/dist original o recuperación AIR-023/AIR-024 se elimina. El seguimiento activo se retira al terminar la última reverificación. AIR-032/IMP-016 soloPropuesta, no implementación. AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas. Sin commit/push.
