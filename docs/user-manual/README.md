# Manual de usuario — demo de Airwise

Airwise permite buscar, revisar resultados y comparar alternativas en una página, con navegación **Buscar**, **Resultados** y **Comparar**. Este manual describe el cliente demo actual. Para conectar los dos procesos locales, consulte la [guía frontend](../developer-guide/FRONTEND.md); las comprobaciones ejecutadas y sus límites están en [VALIDATION](../developer-guide/VALIDATION.md).

**Todo el contenido de vuelos es sintético.** El modo demo no confirma disponibilidad, reserva, precios comerciales ni equipaje real. No hay registro, compra, favoritos persistentes, historial o alertas. Los datos y la selección pertenecen a esta sesión de página; no son una búsqueda guardada.

## Buscar alternativas

1. Espere a que se carguen los aeropuertos del backend. Marque de uno a tres orígenes concretos y elija un destino diferente de todos ellos.
2. Seleccione **Solo ida** o **Ida y vuelta**. Introduzca fechas dentro del calendario simulado que aparece junto al formulario; la vuelta no puede ser anterior a la ida. El alcance es un adulto en turista.
3. Pulse **Buscar vuelos**. **Cargar ejemplo demo** prepara OPO y SCQ hacia MAD, ida/vuelta del 10 al 17 de febrero de 2027, cuando está disponible `demo-v1`; después debe enviar la búsqueda.

No todas las rutas/fechas del calendario tienen fixtures. Una búsqueda completada puede no tener alternativas. Si falta un criterio o una fecha no es válida, revise el resumen de errores y los mensajes asociados a los campos.

### Explorar escenarios demo

Abra **Explora Airwise** en el área de búsqueda y elija un recorrido:

- **Empieza con un vuelo de ida:** una búsqueda sencilla para conocer cómo se presenta un itinerario.
- **Compara aeropuertos y traslados:** dos aeropuertos de salida para comparar precio y duración y, si quiere, añadir sus estimaciones de traslado.
- **Explora precios y conexiones:** ocho alternativas sintéticas para probar filtros, páginas, monedas y condiciones diferentes.

**Cargar escenario** prepara los campos y confirma qué se ha cargado. Revise las fechas de 2027, modifique lo que necesite y pulse **Buscar vuelos**. La carga no envía peticiones ni selecciona o compara vuelos automáticamente. **Cargar ejemplo demo** sigue preparando el recorrido de ida y vuelta.

Si ya había buscado, los resultados y la selección siguen perteneciendo a la última búsqueda enviada; preparar otro escenario no los transforma en resultados nuevos. La interfaz avisa cuando el formulario es distinto. Al enviar una consulta diferente se inicia el contexto correspondiente y se retira la selección anterior. Editar los datos también retira la indicación del escenario cuando deja de coincidir.

Los casos de resultado parcial, sin alternativas y fallo simulado están separados de los recorridos principales. Sirven para explorar estados de la aplicación, no para recomendar viajes. Desde un conjunto sin alternativas puede volver a los escenarios mediante la acción que se ofrece; abrirlos no realiza otra búsqueda. Si el catálogo no es compatible con los escenarios preparados, puede usar el formulario con sus límites actuales. Si la versión se retira, se conserva el error y el reinicio explícito del catálogo.

La [guía de escenarios](../developer-guide/DEMO_SCENARIOS.md) reúne las rutas, fechas y límites del dataset; no es necesario conocerla para usar las opciones de la página.

## Leer resultados y filtrar

Cada tarjeta muestra ida y, si corresponde, vuelta; horarios locales con su contexto, duración, conexiones, importe/moneda y evidencia. **Ver itinerario y condiciones** despliega segmentos, paradas técnicas, equipaje, cobertura, impuestos, procedencia y vigencia simulada. La duración de vuelo excluye estancia y transporte terrestre.

**Desconocido** no significa cero ni gratuito. Un precio observado, reciente o anunciado ilustra una clase de evidencia; en demo sigue siendo sintético. Las observaciones sin itinerario completo aparecen aparte y no pueden seleccionarse para comparar.

En **Filtrar y ordenar** puede limitar origen, aerolínea, conexiones, duración, moneda y precio máximo. El precio exige una moneda y decimal con punto. Pulse **Aplicar filtros**; el servidor aplica el cambio al conjunto antes de paginar. **Restablecer filtros** elimina las restricciones. **Anterior** y **Siguiente** recorren las páginas. El orden por precio compara dentro de grupos compatibles: el primer grupo no es un ganador comercial global.

## Comparar de dos a cuatro ofertas

Marque **Seleccionar oferta** en las tarjetas y vaya a **Comparar**. La selección se conserva al cambiar filtros, orden o página; se avisa si algún seleccionado no está visible. Una nueva consulta base o versión inicia otra selección. Las observaciones sin itinerario completo no se pueden comparar.

En **Tu selección para comparar** puede reconocer cada alternativa por ruta, modalidad, fechas, precio/moneda, duración y conexiones. **Quitar** elimina una alternativa. **Referencias de las alternativas seleccionadas** permite consultar sus identificadores si necesita trazabilidad.

Elija **Criterio de comparación** en **¿Qué quieres priorizar?**:

- **Precio del vuelo:** importe de vuelo dentro de cada grupo compatible, sin añadir estimaciones terrestres.
- **Duración de vuelo:** duración acreditada de los trayectos; excluye estancia y transporte terrestre.
- **Número de conexiones:** conexiones informadas del itinerario, conservando sus condiciones y advertencias.
- **Subtotal conocido con estimaciones:** vuelo y componentes terrestres que marque, con sus estimaciones manuales; no es el coste final del viaje.

Pulse **Comparar selección** para obtener una respuesta del servidor. Cambiar un criterio, componente o importe deja cambios pendientes y retira el resultado anterior; editar no envía nuevas solicitudes. Durante una operación debe esperar para actualizar. La última respuesta válida identifica el criterio utilizado, también visible en el encabezado del resultado y en cada grupo.

Las alternativas se presentan en tarjetas con la métrica elegida destacada. Cuando hay espacio suficiente aparecen en paralelo; en móvil se leen una tras otra. Las clasificaciones y recomendaciones proceden exclusivamente del servidor, separadas por grupos compatibles. Un rango compartido o varias recomendaciones pueden reflejar un empate informado por el servidor. **Sin clasificar**, clasificación parcial, motivos y valores ausentes explican los límites; si el servidor no indica una recomendación, la interfaz no inventa una. No hay ganador global entre monedas, evidencias o condiciones diferentes.

### Añadir estimaciones de traslado

Puede elegir el criterio de subtotal o pulsar **Añadir estimaciones de traslado**. En **Tus estimaciones de transporte terrestre**, marque los componentes requeridos: traslado al aeropuerto de ida y, para ida y vuelta, traslado desde el aeropuerto de regreso. Después introduzca sus estimaciones por alternativa y componente, usando el contexto de ruta y fechas para identificar qué está editando.

Son importes para el grupo de un adulto y deben usar la misma moneda del vuelo cuando se conoce. Use punto decimal, sin comas ni exponentes, y como máximo 1.000.000 por componente según la precisión de la moneda. Un campo vacío sigue siendo desconocido; escriba cero solo si esa es su estimación explícita. Las estimaciones son transitorias, no tarifas investigadas. Si un importe o moneda no es válido, corrija el control asociado al mensaje y vuelva a pulsar **Comparar selección**.

El resultado destaca el **subtotal de componentes seleccionados con estimaciones** calculado por el servidor. **Estimaciones incluidas en la comparación** desglosa los componentes requeridos e identifica los desconocidos. Si falta uno necesario, el subtotal permanece desconocido; no se añade cero implícitamente. El precio del vuelo se conserva por separado y el subtotal no acredita el coste final del viaje: pueden faltar equipaje, servicios u otros componentes.

**Condiciones que definen este grupo** amplía información de equipaje, alcance, costes adicionales e identificadores. Ninguna recomendación de la demo confirma disponibilidad, precio comercial o posibilidad de reserva.

## Estados y problemas de conexión

La interfaz distingue carga, vacío del escenario, vacío por filtros, resultado parcial y fallo total. Un resultado parcial puede estar vacío y conserva sus incidencias por origen/fuente. Un fallo no se transforma en vuelos demo inventados ni en una búsqueda vacía.

Ante un error de conexión, compruebe el backend local y use **Reintentar** cuando se ofrece. Si la versión deja de estar disponible, **Reiniciar catálogo y búsqueda** elimina el contexto anterior. La referencia de error sirve para correlacionar el diagnóstico sin mostrar detalles internos. La navegación incluye **Saltar al contenido**, controles nativos y mensajes de estado; las comprobaciones ejecutadas de accesibilidad y tamaños se detallan en el registro de validación.

El [README](../../README.md) y el [roadmap](../../planning/ROADMAP.md) indican el estado real y los hitos siguientes. El uso técnico directo de la API permanece en [DEMO_USAGE](../api/DEMO_USAGE.md).
