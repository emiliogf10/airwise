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
| IMP-010 | Evolución de jerarquía y densidad de resultados/filtros | Requiere alcance propio, capturas/criterios responsive y conservar filtros, unknown, moneda y selección; propuesta derivada de AIR-026, sin implementar | Propuesta |
| IMP-011 | Evolución visual del comparador y sus estimaciones | Requiere alcance propio y revisión de grupos/monedas/unknown/recomendaciones explicables; sin cambiar lógica ni implementar automáticamente | Propuesta |

IMP-008 está promovida a AIR-021 e IMP-009 a AIR-025 por peticiones expresas; las demás siguen propuestas. Las descartadas conservarán motivo; no se borrará el historial para aparentar que siempre fueron parte del plan.
