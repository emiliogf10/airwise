# Sistema visual de Airwise

Base implementada en AIR-026, 28/11/2026, patrones de resultados evolucionados en AIR-027, presentación del comparador en AIR-028 y descubrimiento de escenarios en AIR-029. Fuente de verdad: [styles.css](../../frontend/src/styles.css), [App](../../frontend/src/App.tsx), [SearchForm](../../frontend/src/components/SearchForm.tsx), [DemoScenarios](../../frontend/src/components/DemoScenarios.tsx), [SearchFilters](../../frontend/src/components/SearchFilters.tsx), [SearchResults](../../frontend/src/components/SearchResults.tsx), [FlightCard](../../frontend/src/components/FlightCard.tsx) y [ComparisonPanel](../../frontend/src/components/ComparisonPanel.tsx). Los resultados ejecutados y las limitaciones de revisión se registran en [VALIDATION](../developer-guide/VALIDATION.md); definir un estilo no acredita por sí solo contraste efectivo, reflow o conformidad WCAG completa. El estado de cada entrega se mantiene en el [backlog](../../planning/BACKLOG.md).

## Principios y alcance

La marca `airwise.`, su símbolo de flecha y el eslogan «Más alternativas. Mejores decisiones.» se conservan. La primera pantalla prioriza la búsqueda y los aeropuertos alternativos: cabecera compacta, introducción de una columna y formulario en superficie blanca. El indicador demo permanece en la cabecera; un aviso próximo al formulario explica datos sintéticos, ausencia de reservas/disponibilidad real y reloj fijo del dataset. El calendario simulado mantiene su explicación junto a los campos de fecha.

Se utiliza CSS del proyecto en las capas `base`, `layout`, `components` y `utilities`, con React tipado y controles nativos. No hay una librería de componentes nueva, fuentes remotas, imágenes externas, gradientes o animaciones decorativas añadidas. El cambio no incorpora cuentas, compra, proveedores o búsqueda real.

## Tokens semánticos

| Función | Token | Valor |
|---|---|---|
| Texto principal | `--color-text` | `#153240` |
| Texto secundario | `--color-text-secondary` | `#526673` |
| Acción principal/enlaces | `--color-brand` | `#006b63` |
| Hover de acción | `--color-brand-hover` | `#004f49` |
| Acento sobre fondo profundo | `--color-accent` | `#a9d9c7` |
| Fondo de página | `--color-canvas` | `#f7f8f5` |
| Superficie | `--color-surface` | `#fff` |
| Superficie suave | `--color-surface-soft` | `#e8f2ed` |
| Separadores | `--color-border` | `#d4dcd7` |
| Contorno de campos | `--color-control-border` | `#788b88` |
| Advertencia | `--color-warning` | `#9a4708` |
| Error | `--color-error` | `#9b2929` |
| Foco | `--color-focus` | `#a33c00` |

Los aliases anteriores (`--ink`, `--muted`, `--teal`, `--teal-dark`, `--teal-soft`, `--surface`, `--line`, `--focus`, `--warning`, `--error`, `--radius`) remiten a los tokens semánticos. Los patrones de resultados de AIR-027 y del comparador de AIR-028 reutilizan esta base sin una segunda paleta.

| Escala o dimensión | Definición actual |
|---|---|
| Tipografía | `--font-body`: Inter si está disponible localmente; después ui-sans-serif/system-ui y fuentes del sistema. No se descarga Inter |
| Espaciados | `--space-1` a `--space-7`: `.25`, `.5`, `.75`, `1`, `1.5`, `2`, `3rem` |
| Radio de controles/acciones | `--radius-control: .65rem`; los campos nativos conservan su radio previo `.6rem` |
| Radio de panel | `--radius-panel: 1.25rem` |
| Sombra de panel | `--shadow-panel: 0 .25rem 1rem #15324008` |
| Foco base | `--focus-ring: 3px solid var(--color-focus)` y separación de `4px` |
| Contenido y cabecera | `--content-width: 76rem`; `--header-width: 80rem` |

La tipografía mantiene line-height de cuerpo `1.6`, títulos `1.2` y tamaños fluidos con `clamp`. Los controles heredan la fuente y un tamaño mínimo de `1rem`. No todos los valores puntuales de componentes anteriores se convierten en tokens: se conserva el alcance acotado.

## Adaptación y componentes

Los breakpoints de página están escritos como literales y documentados junto a los tokens: compacto por debajo de `42rem`, intermedio desde `42rem` y ancho desde `65rem`. No se simula una variable CSS utilizable en condiciones de media query.

- **Cabecera:** grid compacto con marca e indicador en la primera fila y los tres enlaces Buscar/Resultados/Comparar en la segunda. Los enlaces tienen altura mínima de `2.75rem`; desde 42rem la cabecera utiliza flex en una fila según el espacio disponible. No hay menú oculto o enlaces ficticios.
- **Introducción:** fondo profundo, eslogan y explicación corta. La nota lateral anterior desaparece; la transparencia se concentra en el aviso del área de trabajo, sin eliminar el calendario o las indicaciones necesarias del formulario.
- **Formulario:** superficie blanca, borde y sombra suaves. Tipo de viaje precede al grupo de orígenes, con radios y checkboxes nativos. Destino y fechas pasan de una columna a dos desde 42rem y tres desde 65rem. No se fuerzan todos los campos dentro del primer viewport.
- **Acciones:** Buscar vuelos es primaria; Cargar ejemplo demo es secundaria cuando el dataset lo permite. Hover y foco tienen estados distintos; errores conservan texto, enlaces y asociación con controles.

La container query de tarjetas conserva el umbral de 45rem: con ese ancho disponible en la tarjeta, itinerario y precio se distribuyen en dos columnas, con 12rem para precio; por debajo, el precio queda tras los trayectos. No depende únicamente del viewport: el espacio ocupado por filtros también determina la disposición. El comparador tiene su distribución propia, descrita en la sección AIR-028, sin cambiar esta query de las tarjetas de resultados.

## Resultados, filtros y tarjetas — AIR-027

La promoción de [IMP-010](../../planning/IMPROVEMENTS.md) concentra el cambio en los resultados. La cabecera de esta sección distingue estado completo/parcial, alternativas filtradas, total antes de filtros, ofertas visibles y página. El enlace «Ver selección» conduce al comparador existente. Las advertencias de cobertura parcial, exclusiones por desconocidos y estados vacíos conservan texto propio. Versión del dataset, evaluación simulada y estado por origen quedan en «Procedencia y estado por origen», mediante `details` nativo.

**Filtros y presentación.** El área de resultados utiliza una columna en compacto/intermedio y, desde 65rem, una columna de filtros de 16rem junto al contenido flexible. El panel sigue siendo plegable en todos los tamaños: al montarse empieza cerrado por debajo de 65rem y abierto desde ese umbral; después la apertura la decide el usuario. Sus campos usan una columna, dos desde 42rem y una en la barra lateral. No se añaden diálogos.

El resumen de criterios enviados permanece fuera del desplegable. Solo se titula «Aplicados a estos resultados» cuando existe una respuesta; durante carga o fallo identifica su estado sin acreditar resultados confirmados. El formulario separa el borrador con «Cambios pendientes de aplicar» y conserva aplicación/restablecimiento explícitos. Origen, aerolínea, conexiones, duración, moneda y precio siguen disponibles; orden y resultados por página se agrupan en «Presentación de resultados», dentro del mismo envío. Cambiar un control no dispara una consulta. La ordenación se presenta como «Orden predeterminado» o con su criterio; precio conserva la restricción a grupos compatibles. Las reglas del servidor siguen en el [contrato API](../api/API_DESIGN.md), sin duplicarlas en este documento.

**Trayectos.** Cada tarjeta presenta una fila por ida/vuelta, con salida y llegada: hora local destacada, código IATA, nombre disponible del catálogo y fecha en cada extremo. El centro muestra duración contractual y conexiones junto a una línea/flecha decorativa oculta a tecnologías de asistencia. Cuando las fechas locales difieren, un indicador con signo expresa ese cambio de calendario; no representa duración transcurrida. La duración total mantiene la exclusión de estancia y transporte terrestre. Los nombres ausentes no se completan con recursos externos.

**Precio y selección.** Un único bloque de precio corresponde a la alternativa, con moneda, cobertura, viajeros, base del importe, evidencia, vigencia simulada e impuestos visibles. No se duplica el importe entre trayectos ni se equipara cero con desconocido. La selección usa checkbox nativo y `offerId` estable, con texto para seleccionada, disponible o límite de cuatro. Conserva el aviso de selecciones ocultas y las reglas existentes al filtrar, paginar o cambiar contexto; no cambia el comparador.

**Detalles y observaciones.** «Ver itinerario y condiciones» conserva segmentos, fechas completas, zonas/offsets, conexiones, precio y costes adicionales, equipaje, vendedor, advertencias y procedencia. Oferta y grupo mantienen sus identificadores en esos detalles para trazabilidad. Las observaciones se presentan en un bloque subordinado con borde discontinuo, sin acciones de selección; no acreditan itinerario completo o disponibilidad. Ninguna compactación convierte condiciones desconocidas en gratuitas o confirmadas.

Las tarjetas utilizan altura de contenido, sin altura fija ni truncado de información esencial. La comparación de densidad antes/después, capturas reales y revisiones de portada/comparador se registran en VALIDATION; estos patrones describen el código y no sustituyen esas comprobaciones.

## Comparador — AIR-028

La evolución de [IMP-011](../../planning/IMPROVEMENTS.md) se limita a la presentación del comparador y sus estimaciones. La fuente es ComparisonPanel: selección, controles y respuesta del servidor permanecen diferenciados. No se añade un motor de reglas, conversión monetaria, cálculo de ahorro o gráfico.

**Selección reconocible.** «Tu selección para comparar» reúne mini-resúmenes con ruta, modalidad, fechas de salida disponibles, precio/moneda, duración, conexiones y cobertura del importe. La acción nativa «Quitar» conserva su nombre accesible por oferta. Un único `details`, «Referencias de las alternativas seleccionadas», mantiene los identificadores completos sin usarlos como información principal. Se preservan las reglas de selección y contexto de App; este patrón no cambia su lógica.

**Criterio y estado.** «¿Qué quieres priorizar?» contiene el selector nativo de los cuatro criterios existentes y una explicación breve de su alcance. «Añadir estimaciones de traslado» abre el modo de subtotal y lleva el foco al primer componente; no aporta importes ni envía una comparación. El formulario distingue cambios pendientes, operación en curso, ausencia de resultado vigente y última respuesta válida. Cambiar criterio, componentes o estimaciones invalida la respuesta anterior sin una petición automática; «Comparar selección» sigue siendo la acción explícita. Los errores se asocian al control de importe o moneda que los provoca y el resumen recibe foco.

**Estimaciones y desglose.** El panel «Tus estimaciones de transporte terrestre» solicita los componentes marcados para cada alternativa, identificada por ruta y fechas. Los importes empiezan vacíos; cero es una entrada expresa, no un sustituto de desconocido. La moneda y las restricciones conservan el contrato existente. En resultados, «Estimaciones incluidas en la comparación» distingue cada componente requerido y muestra su importe o «Estimación desconocida». El precio de vuelo y el subtotal proceden del servidor; no se presenta un coste final ni se completa equipaje u otro concepto desconocido.

**Grupos y métrica principal.** «Criterio utilizado» muestra `result.primary`, también repetido en cada grupo; no se toma del borrador actual. Cada alternativa conserva ruta, fechas, rango y recomendación textual cuando su ID está en la respuesta del servidor. Una única lista `dl` presenta sus métricas: primero la elegida, destacada con superficie suave y mayor tipografía, y después las restantes en un orden común. El subtotal solo aparece para su criterio. El orden de grupos y alternativas se mantiene; rangos nulos, clasificación parcial, ausencia de recomendación, datos ausentes y motivos siguen visibles. Las condiciones del grupo, equipaje, costes adicionales e identificadores se consultan mediante «Condiciones que definen este grupo», sin esconder las advertencias necesarias para interpretar el resultado.

**Distribución responsive.** Mini-resúmenes y alternativas de un grupo usan una columna en compacto y dos desde 42rem. Un grupo o selección de tres elementos usa tres columnas desde 65rem; cuatro permanecen en dos por dos. Un único elemento conserva una columna. `subgrid` alinea encabezados y métricas cuando está disponible; el grid base mantiene la lectura en su ausencia. No se imponen alturas fijas a las tarjetas. Los paneles y controles reutilizan espaciados, radios, superficies, bordes y foco del sistema; los estados recomendados tienen texto además de color y un contorno específico en colores forzados.

Estos patrones describen el código. Las capturas, medidas comparables, pruebas de interacción y límites de accesibilidad se registran en VALIDATION; esta definición no acredita por sí sola conformidad WCAG o ausencia de regresiones. Las reglas detalladas siguen en el [Travel Cost Engine](TRAVEL_COST_ENGINE.md) y el [contrato API](../api/API_DESIGN.md).

## Descubrimiento de escenarios — AIR-029

**Explora Airwise** usa `details` y `summary` nativos después de la indicación del calendario y antes de los controles del formulario. Empieza cerrado: muestra el acceso y el número de recorridos sin desplegar un catálogo delante de los campos. Al abrirlo, tres tarjetas presentan propósito, ruta, modalidad, fechas simuladas y un botón **Cargar escenario** con nombre accesible específico. **Otros estados de la demo** es un desplegable subordinado para parcial, vacío y fallo, identificado como exploración del comportamiento, no recomendación de viaje. No hay modal, carrusel ni tutorial automático.

Las tarjetas tienen altura de contenido y una columna en compacto, dos desde 42rem y tres desde 65rem. Reutilizan espaciados, bordes, superficies, tipografía y foco existentes. El estado **En el formulario** añade texto y superficie suave; en colores forzados conserva un contorno explícito. No sustituye a la confirmación accesible ni afirma que se haya buscado. Las medidas del primer viewport antes/después y los resultados de reflow pertenecen a VALIDATION, no a esta definición de CSS.

La carga prepara el formulario por el mismo mecanismo que **Cargar ejemplo demo**. Conserva el foco en la acción utilizada y anuncia el escenario mediante una confirmación visible con `aria-live="polite"` y `aria-atomic="true"`, sin añadir otro `role="status"` a los anuncios de búsqueda/comparación. La confirmación se retira al editar o enviar una búsqueda válida; no busca ni selecciona ofertas automáticamente. La indicación depende de que la consulta siga coincidiendo con el escenario cargado; el aviso de borrador distinto aclara que resultados y selección pertenecen a la última búsqueda enviada. Los botones de carga respetan el estado ocupado y la retirada del dataset.

El recorrido de aeropuertos incluye una guía breve y plegable para probar estimaciones manuales de traslado. Sus 40/0 EUR son ilustrativos, nunca valores precargados o costes reales. El resultado sigue procediendo del servidor y no cambia la presentación del comparador. El acceso desde un conjunto sin alternativas abre y enfoca explícitamente el descubrimiento; no modifica campos o resultados ni envía una petición.

Las consultas y su relación con fixtures se centralizan en [demoScenarios](../../frontend/src/lib/demoScenarios.ts). El inventario, las condiciones de compatibilidad y su mantenimiento se documentan en [DEMO_SCENARIOS](../developer-guide/DEMO_SCENARIOS.md), sin duplicar resultados del servidor dentro de los componentes.

## Accesibilidad y transparencia

Se conservan el enlace para saltar al contenido, navegación principal con nombre accesible, jerarquía de encabezados, labels/legends, resumen de errores con foco, `aria-invalid`/`aria-describedby` y anuncios de búsqueda/comparación. El landmark `search` y la sección introductoria tienen nombre mediante `aria-labelledby`. Las correcciones de concordancia de AIR-025 y el significado de los contadores permanecen.

El foco visible utiliza contorno separado; sobre la introducción oscura se emplea el acento claro. `forced-colors` mantiene bordes/selección explícitos. No se añaden transiciones o animaciones, por lo que esta evolución no introduce movimiento que deba desactivarse.

Como referencia de revisión: WCAG 2.2 AA, texto normal 4.5:1, texto grande 3:1 y contornos/estados no textuales 3:1 donde corresponda. La selección de un token no garantiza todos sus emparejamientos: revisar color y fondo efectivos, estados deshabilitados, foco y campos en la interfaz renderizada. Las mediciones, capturas nuevas y comprobaciones de teclado/reflow se distinguen de esta definición en VALIDATION.

Las capacidades funcionales siguen siendo las del contrato demo: uno a tres aeropuertos de origen, destino distinto, ida o ida/vuelta y fechas dentro del escenario. Viajeros/cabina son 1 adulto/turista fijos; no se añaden selectores. La moneda se filtra en resultados, no en el formulario inicial. Los desconocidos no equivalen a cero y ningún dato sintético confirma disponibilidad o reserva.

## Evolución posterior

La evolución de resultados/filtros se delimita en [AIR-027](../../planning/BACKLOG.md#air-027--rediseñar-resultados-filtros-y-tarjetas-de-vuelos), posterior a [AIR-026](../../planning/BACKLOG.md#air-026--evolucionar-sistema-de-diseño-y-página-principal). IMP-011 se implementa en [AIR-028](../../planning/AIR-028-PLAN.md) con el alcance autorizado de presentación; no autoriza cambiar grupos monetarios o cálculos del servidor. IMP-012 se promueve a [AIR-029](../../planning/AIR-029-PLAN.md) para descubrir consultas existentes. La compactación adicional de resultados y el preámbulo móvil del comparador, IMP-013/014, conservan alcance independiente y siguen propuestas. No se introduce un framework de diseño para anticiparlas.
