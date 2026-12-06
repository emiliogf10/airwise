# Mejoras propuestas

Ideas no aprobadas para desarrollo. No son requisitos obligatorios del MVP ni autorizan crear tareas, servicios o llamadas. Para promover una idea: describir valor, coste, permisos y evidencia; acordar alcance y crear una tarea AIR con dependencias y criterios.

| ID | Propuesta | Condiciones antes de aprobar | Estado |
|---|---|---|---|
| IMP-001 | Cuentas, preferencias y búsquedas favoritas | Necesidad de usuario, privacidad, persistencia y autorización definidas | Propuesta |
| IMP-002 | Historial propio de precios | Permiso de retención/reutilización y significado comparable de cada observación | Propuesta |
| IMP-003 | Alertas de variación de precio | Consentimiento, cuota, programación y permisos; no prometer disponibilidad | Propuesta |
| IMP-004 | Fechas flexibles y calendario avanzado | Cobertura y consumo comprobados; calendario poblado aún no validado en este repo | Propuesta |
| IMP-005 | Motor de recomendaciones personalizadas | Métricas, preferencias y explicación de reglas antes de cualquier complejidad adicional | Propuesta |
| IMP-006 | Comparación de equipaje por vendedor | Precio exacto, franquicia, trayectos cubiertos y condiciones fiables | Propuesta |
| IMP-007 | Costes terrestres automáticos | Fuente autorizada, licencia, cobertura, coste cero y supuestos visibles | Propuesta |
| IMP-008 | Núcleo de admisión y estimación de consumo con dobles sintéticos, previo a adaptadores reales | Propuesta original AIR-019 conservada; el adjunto posterior autoriza solo núcleo/pruebas sintéticos. Reinicio/múltiples procesos siguen bloqueados sin mecanismo durable autorizado; AIR-017 vinculada, sin BD implícita | Promovida a [AIR-021](BACKLOG.md),19/11/2026 |
| IMP-009 | P3: corregir singular/plural del contador y anuncio de alternativas ([AIR023-V01](../docs/audits/AIR-023-PRODUCT-AUDIT.md#air023-v01--pluralización-del-contador-y-anuncio)) | Autorizar corrección de los dos mensajes App/SearchResults y comprobar cero/una/varias alternativas sin cambiar cantidades, filtros o recomendaciones. Evidencia real24/11: «1 alternativas» con una oferta. Esfuerzo pequeño; corrección autorizada26/11, con evidencias y límites en AIR-025 | Promovida a [AIR-025](BACKLOG.md#air-025--corregir-concordancia-de-textos-dinámicos), Hecha26/11/2026 |
| IMP-010 | Evolución de jerarquía y densidad de resultados/filtros | Requiere alcance propio, capturas/criterios responsive y conservar filtros, unknown, moneda y selección; promoción autorizada a AIR-027, sin ampliar al comparador | Promovida a [AIR-027](BACKLOG.md#air-027--rediseñar-resultados-filtros-y-tarjetas-de-vuelos), Hecha29/11/2026 |
| IMP-011 | Evolución visual del comparador y sus estimaciones | F001–F003 de la [revisión post-AIR-027](../docs/audits/POST-AIR-027-REVIEW.md); selección/criterio/métricas/estimaciones con contratos actuales, sin nuevo motor | Promovida a [AIR-028](AIR-028-PLAN.md), Hecha2/12/2026 |

| IMP-012 | Descubrir escenarios demo existentes | REV-POST-AIR027-20261130-F004: accesos claros a ida/parcial/vacío/error sin ampliar cobertura ni cambiar fixtures; alcance y autorización propios | Promovida a [AIR-029](AIR-029-PLAN.md), Hecha2/12/2026, implementación y DoD verificadas |
| IMP-013 | Compactación adicional de tarjetas de resultados | REV-POST-AIR027-20261130-F005: experimento con misma oferta/viewport/expansión y garantías intactas;709.19px móvil no demuestra defecto; fuera de AIR-028 | Propuesta, aplazada frente a IMP-011 |

| IMP-014 | Sintetizar el preámbulo móvil del comparador | AIR-028-F003: reducir recorrido hasta la métrica principal con comparación equivalente, sin ocultar criterio/grupo/avisos ni alturas fijas; alcance separado | Propuesta P3/S |

IMP-008 está promovida a AIR-021, IMP-009 a AIR-025, IMP-010 a AIR-027 e IMP-011 a AIR-028 por peticiones expresas; IMP-012 está autorizada como AIR-029; las restantes siguen propuestas. Las descartadas conservarán motivo; no se borrará el historial para aparentar que siempre fueron parte del plan.

| IMP-015 | Bootstrap reproducible desde checkout sin cachés | REV-POST-AIR027-20261130-F007; autorización propia de entorno/descargas oficiales y criterios de arranque desde fuentes, sin artefactos anteriores | Promovida a [AIR-030](AIR-030-PLAN.md), Hecha6/12/2026, con salvedad de target aceptada y DoD verificada |

Metadatos de escenarios publicados por backend: posible evolución arquitectónica explicada en [guía demo](../docs/developer-guide/DEMO_SCENARIOS.md#mantener-la-relación-entre-interfaz-y-corpus). No se promueve como obligación ni tarea de implementación: la colección pequeña y los tests actuales bastan para AIR-029.

| IMP-016 | Presentación profesional del portfolio y preparación de una futura demo pública | Consolidar valor/recorrido/evidencias y puertas de seguridad tras AIR-030; necesita autorización propia, sin despliegue ni más funcionalidad implícita | Propuesta P2/S, [AIR-032](BACKLOG.md#air-032--propuesta-de-presentación-profesional-y-preparación-de-demo-pública) |
