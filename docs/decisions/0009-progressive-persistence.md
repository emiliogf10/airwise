# ADR-0009 — Persistencia progresiva y recuperación conservadora

- Estado: **Aceptado como diseño en AIR-017; sin implementación**.
- Fecha: 2026-11-20.
- Complementa [ADR-0004](0004-demo-mvp-and-persistence.md), [ADR-0007](0007-real-provider-admission.md) y [ADR-0008](0008-synthetic-admission-ledger.md); no sustituye sus límites de demo/uso sintético.

## Contexto

AIR-021 implementa un ledger volátil aislado. Sus handles por identidad, monitor JVM, reloj local y evidencia sintética no dan recuperación ni coordinación entre procesos. El adjunto AIR-017 autoriza decidir y documentar persistencia; no autoriza cambiar Java, aprovisionar PostgreSQL o escribir SQL/migraciones.

## Decisiones por escenario

| Escenario | Decisión | Consecuencias y condiciones |
|---|---|---|
| A — Demo pública sin fuentes externas | **Aplazar PostgreSQL/Flyway y mantener ledger de consumo inactivo**. | Catálogo/fixtures versionados y comparación reproducible cubren el caso. Sin tablas de aeropuertos, búsquedas o resultados, cuentas o historial. Persistencia solo con una necesidad aprobada; evita operación, copias y exposición adicionales. |
| B — Proveedor real, una instancia backend | **Exigir almacenamiento durable antes del primer intento real; PostgreSQL es la opción recomendada futura**. | Un proceso también puede caer. Debe persistir reservas/estados/evidencia/identidad y resolver commit incierto; memoria o fichero local ad hoc no son sustitutos. Sin servicio aprobado/coste asumible y permisos/cuota acreditados, consumo real bloqueado. |
| C — Proveedor real, varios procesos | **Mismo ledger PostgreSQL autoritativo compartido**, nunca contadores independientes por réplica. | Todas las mutaciones pasan por el mismo protocolo transaccional y guard global; cambios de generación/fencing y despliegue controlado. Una réplica de lectura o un clon restaurado no autorizan consumo. Sin coordinar los emisores antiguos, no habilitar. |

La licencia del software PostgreSQL no demuestra alojamiento gratuito. No se contrata/provisiona nada. Mantener gasto de APIs0€, sin recargas, y evaluar coste operativo de BD/backup/conexiones antes de una tarea de ejecución. Los permisos de los proveedores siguen pendientes de AIR-019.

## Contrato y estrategia recomendados

El [diseño conceptual](../architecture/PERSISTENCE_STRATEGY.md) define modelo mínimo, invariantes y fuentes oficiales; el [contrato de admisión actual](../architecture/PROVIDER_ADMISSION.md) permanece sintético. Un futuro contrato durable necesita IDs estables y claves idempotentes con huella canónica/versionada. Repetir devuelve estado/referencia, nunca otra autorización de envío. El puerto actual no se convierte en durable solo cambiando la clase de ledger.

Preferir transacciones cortas explícitas con JDBC y transacciones Spring para la futura reserva crítica; no escoger JPA por estar declarado. READ COMMITTED más bloqueo transaccional de un único guard compartido serializa inicialmente las mutaciones, incluidos buckets nuevos y operaciones multicuenta. Contención global aceptada para el alcance inicial, sin rendimiento demostrado; red/HTTP siempre fuera de la transacción. Mantener integridad y unicidad en BD además de validación de aplicación. Otra estrategia de aislamiento/bloqueo exige evidencia y revisión propias.

Separar RESERVED inequívocamente no armado de ARMED durable que ya puede haber producido envío; STARTED de AIR-021 sigue siendo sintético. Solo el éxito original de arm con commit conocido puede continuar hacia el envío original. Ante commit desconocido, timeout o crash no enviar/reemitir ni liberar por inferencia; consultar estado autoritativo y conservar incertidumbre. TTL/leases no transforman ARMED en reenviable. Cancelar solo el estado seguro mediante transición condicional exclusiva; todo reintento requiere nueva admisión expresa y nunca se deduce de un resultado anterior incierto.

La base de datos puede hacer atómica su contabilidad; no incluye el servidor HTTP externo ni prueba su consumo. No se promete exactly-once del proveedor, disponibilidad continua o recuperación de efectos externos por rollback/PITR. Restaurar o clonar exige salida externa cerrada y conciliación antes de reactivar; una generación nueva no invalida mágicamente una petición ya liberada.

## Migraciones, pruebas y evolución

PostgreSQL/Flyway/JPA/JDBC están declarados o presentes en el árbol local, no implementados como persistencia de negocio. Versión de servidor y compatibilidad Flyway/driver se validarán antes de una implementación autorizada; documentación PostgreSQL18 usada como referencia semántica no selecciona ese servidor. No hay entidades, repositorios o migraciones nuevos.

La [matriz de pruebas](../developer-guide/TESTING_STRATEGY.md) separa unitarios existentes, futuras transacciones PostgreSQL y pruebas de crash/procesos/restauración. Criterios de activación: comandos idempotentes, atomicidad, supervivencia del estado, cuarentena de incertidumbre, roles/secretos y gasto verificables con dobles. Las42pruebas sintéticas y280históricas no acreditan esas garantías durables.

## Alternativas y límites

Guardar todos los vuelos/búsquedas añade derechos de retención, privacidad y ciclo de vida sin justificar la demo. Ficheros locales, H2 como sustituto de producción o memoria distribuida no simplifican las garantías de cuenta compartida; se descartan como base del ledger real. Outbox o reintento automático tampoco resuelven el efecto HTTP incierto. Un aislamiento SERIALIZABLE por sí solo no incluye efectos externos ni evita duplicar un envío.

Se propone una tarea posterior local con PostgreSQL aislado y proveedores sintéticos para implementar/probar el protocolo durable, si se autoriza su infraestructura/dependencias. No se inicia en AIR-017. Hasta entonces demo sin BD y núcleo AIR-021 sintético conservan su funcionamiento; fuentes reales permanecen deshabilitadas.
