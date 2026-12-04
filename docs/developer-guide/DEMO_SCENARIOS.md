# Escenarios sintéticos de Airwise

Inventario de `demo-v1` para AIR-029, contrastado con el [corpus del backend](../../backend/src/main/resources/demo/demo-v1.properties). Todas las fechas de vuelo de esta guía son de **febrero de 2027**. El calendario admitido es 2027 y la evaluación usa el reloj fijo `2027-01-01T00:00:00Z`, independiente de la fecha del equipo. Las cantidades siguientes corresponden a consultas sin filtros, primera página y tamaño 20; describen el corpus vigente, no disponibilidad comercial. Las ejecuciones y sus límites se mantienen en [VALIDATION](VALIDATION.md).

## Recorridos para descubrir la demo

La interfaz reúne tres consultas diferentes. El viaje de ida y vuelta demuestra a la vez aeropuertos alternativos, comparación y estimaciones; no necesita varias tarjetas con la misma búsqueda.

| Recorrido | Consulta | Claves del corpus | Resultado esperado y valor demostrativo |
|---|---|---|---|
| Empieza con un vuelo de ida | Solo ida, OPO → MAD, 10 de febrero | `oneway` | Completo, una oferta de 100 EUR. Permite revisar un itinerario sencillo; por sí sola no permite comparar dos alternativas. |
| Compara aeropuertos y traslados | Ida y vuelta, OPO y SCQ → MAD, 10–17 de febrero | `roundtrip-opo`, `roundtrip-scq` | Completo, dos ofertas de 100 y 110 EUR, más una observación separada de 45 EUR de solo ida. Permite comparar aeropuertos, precio, duración y estimaciones terrestres. La observación no es seleccionable como viaje completo. |
| Explora precios y conexiones | Solo ida, OPO → MAD, 12 de febrero | `variety` | Completo, ocho ofertas: EUR/USD, una conexión, empates, importe cero y precio o vigencia desconocidos. Permite usar filtros, orden, páginas y comparación por grupos compatibles. |

El catálogo contiene BCN, MAD, OPO y SCQ. No se amplían ciudades ni se investigan aeropuertos externos. Las compañías y los importes son sintéticos; que el corpus incluya un cero no significa que exista un vuelo gratuito.

## Estados de búsqueda, separados de los recorridos principales

Estos casos sirven para comprender la respuesta de la aplicación; no son recomendaciones de viaje. Se accede a ellos de forma explícita.

| Caso | Consulta | Claves del corpus | Resultado esperado |
|---|---|---|---|
| Resultado parcial | Ida y vuelta, OPO y SCQ → MAD, 11–18 de febrero | `partial-opo`, `partial-scq` | HTTP 200, `PARTIAL`: una oferta OPO de 100 EUR y fallo simulado SCQ. El fallo permanece visible. |
| Sin alternativas | Solo ida, OPO → MAD, 14 de febrero | `empty` | HTTP 200, `COMPLETE`, sin ofertas ni observaciones. No equivale a fallo HTTP. |
| Fallo simulado | Solo ida, OPO → MAD, 13 de febrero | `failure` | HTTP 503, `PROVIDERS_FAILED`, con causa sintética `PROVIDER_TIMEOUT`. No se transforma en un resultado vacío. |

El registro contiene otras claves técnicas que no necesitan una tarjeta visible: `expired` (ida OPO → MAD el 15, una oferta observada de 120 EUR caducada), `partial-price` (ida y vuelta OPO → MAD el 16–23, una oferta cuyo precio de 80 EUR cubre solo la ida) y `partial-result` (ida OPO → MAD el 19, una oferta de 95 EUR y resultado parcial). Una consulta de `partial-scq` por sí sola falla; el resultado parcial de la tabla requiere los dos orígenes.

## Preparar el formulario y conservar el contexto

Cargar un escenario rellena modalidad, orígenes, destino y fechas. No realiza una búsqueda, selecciona ofertas, calcula comparaciones ni aporta estimaciones. El visitante puede editar los campos y debe pulsar **Buscar vuelos**; las validaciones habituales siguen vigentes. **Cargar ejemplo demo** prepara la misma consulta de ida y vuelta mediante el mecanismo compartido de carga.

Si ya hay una búsqueda enviada, sus resultados, filtros, selección y estimaciones conservan ese contexto mientras solo se prepara otro formulario. La interfaz avisa cuando el borrador es distinto. El nuevo envío válido aplica las garantías existentes de contexto, cancelación y descarte de respuestas tardías; una consulta base diferente retira la selección anterior. Editar manualmente un campo incompatible retira la indicación del escenario cargado.

Los escenarios conocidos se ofrecen únicamente con un descriptor y aeropuertos compatibles. La versión, reloj de evaluación, referencia, calendario, modalidades y capacidades demo deben concordar; ninguna comprobación del catálogo demuestra por sí sola cobertura de una ruta. Ante una versión retirada se conserva el error y el reinicio explícito de catálogo, sin cargar un fallback ni consultar otro escenario automáticamente.

Un conjunto base sin alternativas puede ofrecer acceso al descubrimiento. Esa acción solo abre la sección; no modifica la consulta ni genera una petición. Una lista vacía por filtros, un resultado parcial, un error de validación y un fallo HTTP mantienen explicaciones diferentes.

## Ejemplo ilustrativo del motor de costes

En el recorrido de ida y vuelta, el precio de vuelo es 100 EUR desde OPO y 110 EUR desde SCQ. Seleccione ambas ofertas y compare por **Precio del vuelo**. Después puede añadir estimaciones, marcar únicamente el traslado al aeropuerto de ida e introducir manualmente **40 EUR para OPO y 0 EUR para SCQ**. Son supuestos ilustrativos, no precios investigados ni valores precargados.

El servidor calcula subtotales de 140 y 110 EUR para esos componentes y puede recomendar SCQ dentro de su grupo compatible. La interfaz no fija ese resultado ni recalcula una clasificación propia. Si requiere el traslado de regreso y lo deja vacío, falta una estimación: no se añade cero implícitamente. El subtotal tampoco incluye por defecto equipaje u otros costes desconocidos y no acredita el precio final del viaje. El [manual de usuario](../user-manual/README.md#añadir-estimaciones-de-traslado) describe los controles y el [Travel Cost Engine](../architecture/TRAVEL_COST_ENGINE.md) sus reglas.

En el escenario de ocho ofertas, monedas o condiciones distintas pueden formar grupos separados. No se convierten divisas ni se proclama un ganador global. Las dos ofertas de 100 EUR permiten un empate compatible; la oferta de 105 EUR con vigencia desconocida no acredita elegibilidad para una recomendación.

## Mantener la relación entre interfaz y corpus

La fuente de datos es el properties del backend; [demoScenarios.ts](../../frontend/src/lib/demoScenarios.ts) centraliza referencias, consultas y textos de cada opción visible. Sus IDs de interfaz son `first-flight`, `airports-and-ground`, `prices-and-connections`, `partial`, `empty` y `failure`; `corpusKeys` los relaciona con las claves de las tablas anteriores. Las [pruebas de escenarios](../../frontend/src/test/demo-scenarios.test.tsx) leen el properties vigente para contrastar descriptor, aeropuertos, consultas y referencias a registros; esa inspección no sustituye la ejecución HTTP de los escenarios. No se incluyen resultados precalculados ni una copia del corpus. El contrato REST actual no publica metadatos de escenarios: exponerlos sería una propuesta arquitectónica separada, con autorización y contrato propios.

Cuando cambie el dataset en una tarea autorizada:

1. Revise las claves, consultas, registros, reloj, calendario y capacidades en el corpus y el proveedor. No conserve un preset solo porque su fecha siga siendo válida.
2. Actualice la definición central de presets del frontend y sus comprobaciones de coherencia con el properties. Mantenga una única definición por opción, compartida con la carga del ejemplo.
3. Compruebe cada consulta publicada contra el backend demo real, incluidos parcial, vacío y fallo. Registre estado, ofertas, observaciones y límites; no adapte fixtures para hacer pasar un preset incorrecto.
4. Verifique edición, ausencia de HTTP al cargar, contexto anterior, invalidación al enviar y gates de incompatibilidad/retirada. Repita las pruebas frontend y las integraciones pertinentes.
5. Sincronice esta guía, los textos visibles y el manual; registre evidencia nueva conforme a [REVIEW_PROTOCOL](REVIEW_PROTOCOL.md), conservando el historial. No presente las cifras históricas como una ejecución actual.

Las recetas de arranque siguen en [DEMO_RUNTIME](DEMO_RUNTIME.md) y el contrato HTTP en [DEMO_USAGE](../api/DEMO_USAGE.md). Esta guía no añade endpoints, proveedores, persistencia, reservas ni cobertura real.
