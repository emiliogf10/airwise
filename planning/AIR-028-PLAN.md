# AIR-028 — evolución del comparador inteligente

**Estado: Hecha el2/12/2026. Implementación autorizada el30/11/2026 por adjunto54bdecda.** Preparada el30/11/2026 tras la revisión post-AIR-027; identificador comprobado libre antes de formalizar. Candidata a promover IMP-011; no es una continuación automática de AIR-027. Responsable funcional Frontend, coordinado por Orchestrator.

## Objetivo y fundamento

Hacer reconocibles las alternativas seleccionadas y permitir entender qué recomienda el servidor y cómo influyen las estimaciones terrestres, con métricas fáciles de contrastar. Fundamento: hallazgos `REV-POST-AIR027-20261130-F001/F002/F003` y evidencias EV-001/004/005/007 del [informe](../docs/audits/POST-AIR-027-REVIEW.md). La prueba real100/110EUR→140/110EUR demuestra que el motor ya aporta el diferencial; se mejora su presentación.

Dependencias: AIR-015/018/025/026/027 existentes; contratos API_DESIGN/TRAVEL_COST_ENGINE y dataset demo-v1 conservados. AIR-022 aplazada y AIR-023/AIR-024 Bloqueadas no se cierran ni se convierten en trabajo de esta propuesta. Entorno local/caché existente verificado; bootstrap limpio no acreditado. Petición expresa recibida; se conserva el alcance aprobado.

## Alcance obligatorio propuesto

1. **Selección reconocible:** mini-resúmenes con ruta, modalidad/fechas, duración acreditada y precio/moneda; IDs secundarios disponibles. Conservar Map/offerId,2–4, quitar, selecciones ocultas, persistencia al filtrar/paginar/ordenar y reinicio por contexto/dataset.
2. **Criterio explícito:** resultado y grupo muestran `result.primary`, alcance y carácter sintético. Destacar su métrica principal y los motivos disponibles del servidor; edición invalida resultado y requiere comparación explícita.
3. **Comparación visual:** métricas alineadas dentro de cada grupo cuando el espacio lo permita; para2–4ofertas evaluar tabla semántica o tarjetas equivalentes de lectura lineal. En móvil tarjetas fluidas con mismos campos/orden, sin scroll horizontal de página ni truncado. No exigir cuatro columnas si no caben.
4. **Estimaciones descubribles:** entrada y explicación visibles junto a criterios, componentes ida/vuelta según modalidad; campos manuales/moneda/error/foco. Desglose de vuelo y estimaciones, subtotal del servidor solo si conocido y conceptos ausentes explícitos. Campo vacío sigue desconocido, cero sigue cero.
5. **Estados de grupos:** precio/subtotal exactos, duración/conexiones, recomendación según recommendationIds, empate/irresoluble/no evaluable/ranking parcial; grupos separados por contrato, sin ganador global. Conservar advertencias y detalles de condiciones.

Dirección visual: misma paleta azul profundo/verde petróleo/menta/neutros, tipografía local, capas y tokens AIR-026/027, foco y superficies. Armonizar estilos heredados del comparador dentro de su alcance; sin nueva identidad o framework.

Interacción: seleccionar en resultados → revisar mini-resúmenes → elegir criterio o modo estimaciones → editar componentes → pulsar Comparar → leer criterio/grupo/métrica/explicación → ajustar y volver a comparar. Sin solicitudes automáticas por editar ni inferir elección del usuario. Mantener navegación por anclas, controles nativos, anuncios y foco.

## Fuera del incremento

- Backend/REST/client/types/fixtures, proveedores, POM, dependencias, CI/Docker/configuración global, persistencia/AIR-022, reservas/cuentas/pagos/FX.
- Rediseño integral de formulario/resultados; descubridor de escenarios IMP-012 y densidad adicional IMP-013 son propuestas independientes.
- Deltas monetarios/temporales y gráficos quedan fuera del MVP obligatorio. No hay un segundo motor de reglas, ranking o subtotales frontend. Una futura ampliación necesita guardas y autorización, no se introduce implícitamente.
- Sin tiempo terrestre, puerta a puerta, ahorro final, precio confirmado real, división arbitraria de ida/vuelta o explicación de desempates que la respuesta no exponga.

## Componentes y secuencia de ejecución futura

| Paso | Propiedad / archivos previsibles | Entrega y puerta de revisión |
|---|---|---|
| 1 | Orchestrator: baseline y seguimiento; Frontend/QA análisis | Confirmar autorización, criterios y estado Git; conservar cambios previos. Capturar comparador actual2/4ofertas y estados equivalentes antes de editar |
| 2 | Frontend: ComparisonPanel.tsx, estilos `.comparison-*`/selección; componentes nuevos solo con responsabilidad real | Mini-resúmenes y controles/mode explicado; revisión sin cambiar selección/App salvo cableado imprescindible autorizado |
| 3 | Frontend: presentación de grupos/resultados y desglose | Criterio y métrica principal visibles, layouts responsive; no cálculo monetario nuevo o respuesta REST alterada |
| 4 | Frontend: tests comparison/app y nuevos solo si aportan comportamiento | Regresiones de estados/teclado/envío/invalidation; fixtures existentes intactas, variantes sintéticas dentro de tests |
| 5 | Security & QA independiente | Revisar contratos/semántica/accesibilidad/casos límite y evidencias reales; corregir solo dentro de autorización futura |
| 6 | Documentation + Orchestrator: DESIGN_SYSTEM, manuales afectados, VALIDATION/backlog/changelog | Sincronizar desde evidencia, aplicar DoD y entregar informe/commit sugerido sin commit/push |

Backend solo para aclaración/revisión de contrato, sin implementación; no Database/DevOps salvo necesidad nueva justificada. Propietarios separados, sin escritores simultáneos. Skills: task-planning, testing-and-review, documentation-sync y agent-browser; modern-web-guidance solo si operativa sin instalación ni repetir bloqueo sin información nueva.

## Criterios de aceptación trazables

| ID | Condición verificable | Fundamento |
|---|---|---|
| AC-01 | Dos ofertas de igual ruta se distinguen por fechas/modalidad/duración/precio, sin depender del ID; quitar y límites2–4 funcionan | F002 / EV001,005 |
| AC-02 | Mirando el resultado se identifica el criterio respondido y la métrica principal sin volver al selector | F001 / EV001,005 |
| AC-03 | OPO100/SCQ110 por vuelo y traslados40/0 producen140/110, recomendaciónSCQ indicada únicamente por servidor; explicación no llama coste total al subtotal | F003 / EV004,005 |
| AC-04 | Retorno requerido vacío mantiene subtotal desconocido/no recomendado;0 y null distintos; moneda y decimal exactos sin conversión | F003 / EV004,005 |
| AC-05 | Cada grupo muestra compatibilidad y límites; empate completo conserva varios IDs recomendados y empate líder irresoluble/no evaluables no inventan ganador | Contrato / EV001,002 |
| AC-06 | Persisten selección oculta/páginas/filtros/orden y reset por consulta/dataset; editar criterio/componente/estimación invalida comparación sin petición automática | F002,003 / EV003,005 |
| AC-07 |320/375/768/1024/1440 sin overflow de página; métricas/condiciones esenciales legibles, dos/cuatro ofertas, detalles, importes largos y desconocidos | EV005,006 |
| AC-08 | Teclado/Tab/foco/labels/errores/anuncios/targets y contraste efectivo revisados; sin diálogo innecesario ni conformidad WCAG inferida solo de axe | EV005,006 |
| AC-09 | Formulario, resultados y marca sin regresión visual demostrada; datos sintéticos/equipaje/vendedor/limitaciones claros | AIR026/027 |
| AC-10 | Checks y documentación abajo ejecutados con estados honestos, fuente/contratos intactos; revisión independiente y todos los hallazgos resueltos con evidencia o límites aceptados | REVIEW_PROTOCOL / DoD |

## Verificación y evidencias necesarias

Pruebas de comportamiento:4criterios,2/4seleccionados, EUR/USD separados, null/0/decimales, primaryKnown con ranknull, empates/no evaluables/ranking parcial, importe de vuelo conservado al introducir estimaciones, mismo componente requerido, vacío/0/límite/precisión/moneda incompatible, ida/vuelta, cancelar respuesta tardía/invalidation y selección persistente. Ninguna prueba llama a proveedor.

Ejecutar frontend typecheck/lint/suite/build, integraciones HTTP y UI existentes contra demo, validador documental y diff-check; backend test solo si cambia el alcance o hay nueva razón, no por una modificación puramente visual. Distinguir tests UI/jsdom de navegador real.

Navegador: comparativa equivalente antes/después, mismo dataset/consulta/IDs/filtros/selección/expansión/zoom. Capturas375/768/1440 de selección y comparador, dos/cuatro ofertas, estimaciones/formulario/desglose, subtotal desconocido y grupos incompatibles; combinar estados cuando aporten evidencia suficiente. Cinco anchos medidos, Enter/Space/Tab, foco/contraste/targets/errores; ampliar carga transitoria si observable sin falsificarla. Metadatos de cada captura según protocolo. Conservar históricos AIR-023/026/027 y revisión30nov.

## Riesgos y Definition of Done

Riesgos: destacar un subtotal como total final; precio conocido caducado interpretado como elegible; igual moneda confundida con compatibilidad; desempates inventados; pérdida de selección; cuatro columnas ilegibles; exceso de explicación o controles ocultos. Mitigación: UI deriva de campos del servidor, mantiene semántica y prueba condiciones negativas.

DoD: autorización expresa, AC01–10 satisfechos con evidencia E1–E6 adecuada, QA independiente, pruebas reales diferenciadas de omitidas/bloqueadas, documentación e IMP/backlog sincronizados, producto fuera de alcance y evidencia histórica preservados, sin secretos o servicios pagos/proveedores, limpieza solo de procesos propios y seguimiento recuperable hasta cierre. No marcar Hecha por tener diseño o capturas. La revisión anterior no autorizó ejecución; la petición posterior54bdecda sí la autoriza.

## Verificación de implementación — 2/12/2026

El contenido anterior conserva el plan autorizado. Ejecución y evidencia finales en [AIR-028-COMPARISON](../docs/audits/AIR-028-COMPARISON.md), no inferidas de este diseño.

| Criterio | Resultado / evidencia |
|---|---|
| AC-01 | PASS: mini selección2/4, fechas/modalidad/precio/duración/conexiones/quitar/IDs; EV003/005/006 |
| AC-02 | PASS: result.primary visible y respuestas obsoletas ocultas;4criterios; EV003/005 |
| AC-03/04 | PASS:100/110→140/110 conSCQ,0manual y retornoausenteunknown; EV004/005/006 |
| AC-05 | PASS: empate real100/100,2gruposEUR/USD/no global,ranknull y líderparcial; EV003/005 |
| AC-06 | PASS: selección filtros/páginas/orden/contexto, invalidación y respuestas tardías; EV003/005 |
| AC-07 | PASS:320/375/768/1024/1440,2/3/4 y grupos separados sinoverflow observado; importes largos mediante test sintético, no dataset real; EV003/005/007 |
| AC-08 | PASS dentro del alcance parcial: teclado/foco/errores/labels/contraste/axe con límites, sin certificaciónWCAG; EV003/005/006/007 |
| AC-09 | PASS: capturas portada/resultados y fuente fuera de alcance preservada; EV005/008 |
| AC-10 | RevisiónQA favorable; documentación/guard/validador/diff finales en VALIDATION; sin cambios de backend/contrato |

No se ejecutó backend280otra vez: histórico previo y hash de fuentes intacto; integraciones actuales cubren contrato afectado. Bootstrap sin caché, otros navegadores/lector de pantalla y carga visual no observada quedan explícitos. El bloque de resultados crece en altura; no se afirma compactación. AIR-028-F003/IMP-014 registra pulido móvil futuro. La siguiente propuesta es AIR-029/IMP-012, sin ejecución autorizada.

CierreDoD: documental595destinos/26tareas0,guard264protegidos0ydiff-check0; QA conforme, criterios verificados con límites explícitos y fuentes fuera de alcance preservadas. Sin commit/push ni fase posterior.
