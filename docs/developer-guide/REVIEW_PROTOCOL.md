# Registro de hallazgos y evidencias

Procedimiento permanente incorporado en la revisión post-AIR-027 del 30/11/2026. Complementa la [estrategia de pruebas](TESTING_STRATEGY.md), el [flujo de contribución](../../CONTRIBUTING.md) y la [Definition of Done](../../planning/BACKLOG.md#definition-of-done); no sustituye sus reglas ni autoriza implementar correcciones. El número de hallazgos no mide la calidad de una revisión.

## Identidad y fuente de verdad

Antes de revisar, lee instrucciones, alcance, planificación, contratos y evidencia anterior. Comprueba Git y registra HEAD más cambios relevantes del árbol: un checkout modificado no equivale al commit. Conserva el seguimiento recuperable según [AGENTS.md](../../AGENTS.md).

Usa primero la convención existente. Si no existe, asigna `AIR-XXX-FNNN` a hallazgos y `AIR-XXX-EV-NNN` a evidencias. Una revisión sin tarea usa un identificador estable, por ejemplo `REV-POST-AIR027-20261130-F001` y `REV-POST-AIR027-20261130-EV-001`. Relaciona después la tarea sin renumerar, reutilizar IDs o borrar el origen. Deduplica mediante referencias a hallazgos anteriores.

## Clasificación independiente

| Dimensión | Valores y uso |
|---|---|
| Tipo | Defecto confirmado, regresión, vulnerabilidad, riesgo, mejora UX, mejora visual, mejora funcional, deuda técnica, documentación o bloqueo de entorno |
| Gravedad | Crítica, Alta, Media, Baja, Informativa; No aplicable para propuestas sin defecto. En vulnerabilidades aplica la política especializada |
| Prioridad | P0 inmediata; P1 antes del hito afectado; P2 próximo incremento importante; P3 secundaria; P4 futura. Justifica por impacto y dependencias |
| Esfuerzo | XS localizado; S pequeño; M varios componentes; L cambio relevante/coordinado; XL diseño y varios incrementos. Estimación relativa, no plazo |
| Confianza | Alta: evidencia directa suficiente; Media: parcial o estática fundamentada; Baja: hipótesis pendiente |
| Verificación | Confirmado, Pendiente de validación, No reproducido, Refutado, No aplicable |
| Resolución | Detectado, Pendiente de validación, Priorizado, Propuesto, Aprobado, En resolución, Pendiente de verificación, Resuelto; también Aplazado, Bloqueado, Descartado o Duplicado |

Una preferencia estética no es un defecto; un fallo de herramientas no es una vulnerabilidad. Distingue hipótesis y causa confirmada. No reproducido no equivale a Refutado. Confirmar una observación no aprueba su solución; las propuestas siguen propuestas hasta recibir autorización. Los estados de tareas AIR conservan la definición del backlog.

## Plantilla de hallazgo

Mantén el detalle en el informe de origen. Se permite un contexto común explícito para no repetir entorno, fecha o revisión; las excepciones pertenecen a cada hallazgo. Completa con «No aplicable», «Desconocido» o «Pendiente de comprobación» cuando corresponda.

| Campo obligatorio | Contenido |
|---|---|
| Identificación | ID estable, título concreto, tarea/revisión de origen, fecha y agente responsable |
| Metadatos | Tipo, categoría, gravedad, prioridad justificada, esfuerzo, confianza, estado de verificación y estado de resolución |
| Revisión | HEAD, árbol relevante y, cuando sea útil, huella del archivo o artefacto examinado |
| Descripción | Problema u oportunidad específica, sin suposiciones presentadas como hechos |
| Componente | Módulo, archivo, clase/método/componente, pantalla y contrato aplicable; líneas/símbolos cuando sea posible |
| Condiciones | Entorno, perfil, dataset, viewport, navegador/versión, estado previo y entrada sanitizada relevantes |
| Reproducción | Pasos ordenados suficientes para repetir la observación |
| Resultado | Observado frente a comportamiento esperado o experiencia propuesta |
| Impacto y causa | Consecuencias concretas; causa confirmada separada de hipótesis |
| Evidencias | IDs relacionados, rutas relativas, código, capturas, logs, pruebas y mediciones que respaldan la afirmación |
| Recomendación | Solución proporcionada compatible con arquitectura y restricciones |
| Aceptación | Condiciones verificables para considerar resuelto el hallazgo |
| Dependencias | Contratos, herramientas, permisos, infraestructura o autorización necesarios; sin aprobación implícita |
| Trazabilidad | IMP, tarea AIR, otros hallazgos, evidencia de resolución y revisión/commit de resolución, si existen |

Incluye una matriz consolidada ordenada por prioridad e impacto:

| ID | Hallazgo | Tipo | Gravedad | Prioridad | Esfuerzo | Confianza | Evidencia | Estado de verificación / resolución |
|---|---|---|---|---|---|---|---|---|

No copies el detalle completo al backlog o changelog: enlázalo. Una tarea puede resolver varios hallazgos; un defecto no necesita una IMP nueva si puede vincularse directamente a una tarea.

## Registro de evidencias

Cada evidencia tiene ID, tipo, fecha real de obtención, responsable, descripción de lo comprobado, revisión examinada, artefacto/ruta relativa, resultado, limitaciones e IDs de hallazgos asociados. Puede respaldar varios hallazgos; el tipo adecuado depende de la afirmación, sin jerarquía universal.

| Tipo | Qué acredita y datos específicos |
|---|---|
| E1 — Inspección estática | Código, configuración, dependencias, contrato o documento: archivo, símbolo/líneas y revisión. No demuestra ejecución |
| E2 — Prueba automatizada | Comando, alcance y resultado; distingue unitarias, integración y regresión |
| E3 — HTTP real | Método, ruta autorizada, entrada sanitizada, respuesta relevante, código HTTP y resultado esperado |
| E4 — Navegador real | Captura/DOM/árbol accesible/interacción/consola; navegador y versión, viewport, escenario y acciones |
| E5 — Medición | Valor y unidad, método, condiciones y alcance; no extrapoles una muestra a benchmark general |
| E6 — Revisión independiente | Agente real, alcance, evidencias examinadas, conclusión y límites |
| E7 — Fuente externa | URL oficial, fecha de consulta, versión si corresponde y conclusión aplicable |

Registra cada ejecución relevante con comando exacto, directorio, fecha, herramienta/versión, perfil, revisión, código de salida, duración si aporta valor, cantidades ejecutadas/satisfactorias/fallos/errores/omitidas, artefactos y limitaciones. Usa PASS, FAIL, BLOCKED, SKIPPED, NOT RUN o NOT APPLICABLE. Un caso omitido no es PASS; tampoco basta el código 0 del launcher si el proceso solicitado falló.

## Capturas y comparativas

Las capturas proceden de la aplicación ejecutada, sin imágenes generadas o manipulación para ocultar defectos. Conserva el original si añades anotaciones. Distingue histórica, actual, prototipo conceptual, evidencia de defecto y evidencia de resolución.

Para cada captura registra navegador/versión, viewport, fecha, dataset, escenario, filtros, selección, detalles expandidos/contraídos, contexto funcional y revisión. Conserva zoom/escala cuando afecten a la comparación. El nombre describe ancho y estado, por ejemplo `comparison-1440-ground-estimates.png`; no sustituye a los metadatos.

Una comparación cuantitativa exige alternativa, dataset, viewport, expansión, filtros, zoom y método equivalentes; si cambia una condición, decláralo y limita la conclusión.

| Métrica | Antes | Después | Variación | Condiciones | Evidencia |
|---|---:|---:|---:|---|---|

No confundas duración del build con carga de página, ni atribuyas rendimiento a un cambio sin evidencia. jsdom no demuestra presentación visual; axe o comprobaciones parciales no certifican WCAG completa. La selección de niveles de prueba permanece en TESTING_STRATEGY.

## Archivo, privacidad y cierre

Usa `docs/audits/` para informes, `docs/audits/assets/` para capturas seleccionadas, [VALIDATION](VALIDATION.md) para el resumen y `.local/` para logs extensos/temporales/seguimiento. Planificación permanece en [IMPROVEMENTS](../../planning/IMPROVEMENTS.md), [BACKLOG](../../planning/BACKLOG.md) y [CHANGELOG](../../planning/CHANGELOG.md). El informe versionado debe entenderse desde un clon sin los logs privados de `.local/`.

Antes de versionar, retira credenciales, tokens, cookies, cabeceras de autorización, variables sensibles, URLs autenticadas, datos personales/rutas privadas innecesarios e información privada de proveedores. Usa entradas sintéticas y rutas relativas. No publiques automáticamente logs completos ni alteres entradas de validadores oficiales para obtener PASS.

Conserva informes, capturas, fallos, decisiones y limitaciones históricos; añade resoluciones fechadas. No conviertas una comprobación incompleta en satisfactoria retrospectivamente. Respeta las restricciones de la tarea y su presupuesto; detectar un hallazgo no autoriza correcciones, servicios, instalaciones o llamadas externas.

La limpieza autorizada puede compartir un mismo archivo para capturas con bytes idénticos, comprobados por SHA-256. Conserva cada evento, fecha, contexto y resultado: dos imágenes iguales no demuestran una misma ejecución. Actualiza los enlaces y destinos de los manifiestos; conserva `originalPath` y registra `originalPath → canonicalPath` con su hash en [asset-aliases.json](../audits/assets/asset-aliases.json). No elimines capturas únicas por no aparecer en un enlace Markdown: también pueden estar referenciadas por JSON. Las cifras históricas cuentan capturas de la revisión original; tras una deduplicación, pueden superar los archivos físicos. Los verificadores privados de fases cerradas conservan su baseline histórico y no acreditan el árbol posterior a la limpieza.

La cadena de resolución es `Hallazgo → Evidencia → IMP si corresponde → AIR → Implementación → Regresión → Evidencia de resolución`. Registra qué cambió, qué hallazgo resuelve, pruebas y evidencia nuevas, límites y revisión que contiene la solución. No marques Resuelto solo por editar código; explica descartes/aplazamientos y enlaza duplicados.

El Orchestrator integra, deduplica, prioriza y aplica DoD; cada especialista aporta evidencia dentro de su responsabilidad real. Antes de cerrar verifica suficiencia de evidencia, prioridades, IDs únicos, rutas/enlaces, autenticidad de capturas, condiciones de medición, hipótesis/bloqueos/límites, ausencia de datos sensibles, coherencia documental y resultados del validador documental y `git diff --check`, o explica sus fallos. El informe separa defectos, regresiones, riesgos, mejoras, pruebas ejecutadas/omitidas, bloqueos y acciones pendientes de autorización.
