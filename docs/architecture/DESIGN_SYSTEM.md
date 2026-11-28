# Sistema visual de Airwise

Definición implementada en AIR-026, 28/11/2026. Fuente de verdad: [styles.css](../../frontend/src/styles.css), [App](../../frontend/src/App.tsx) y [SearchForm](../../frontend/src/components/SearchForm.tsx). Los resultados ejecutados y las limitaciones de revisión se registran en [VALIDATION](../developer-guide/VALIDATION.md); definir un estilo no acredita por sí solo contraste efectivo, reflow o conformidad WCAG completa.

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

Los aliases anteriores (`--ink`, `--muted`, `--teal`, `--teal-dark`, `--teal-soft`, `--surface`, `--line`, `--focus`, `--warning`, `--error`, `--radius`) remiten a los tokens semánticos. Esto mantiene las referencias de resultados y comparación mientras se evita un rediseño de esas secciones.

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

La container query de tarjetas de vuelo a 45rem y las adaptaciones existentes del comparador se conservan. Los tokens compartidos pueden afectar a esas secciones: su revisión de regresión visual forma parte de AIR-026, aunque su rediseño integral queda fuera del alcance.

## Accesibilidad y transparencia

Se conservan el enlace para saltar al contenido, navegación principal con nombre accesible, jerarquía de encabezados, labels/legends, resumen de errores con foco, `aria-invalid`/`aria-describedby` y anuncios de búsqueda/comparación. El landmark `search` y la sección introductoria tienen nombre mediante `aria-labelledby`. Las correcciones de concordancia de AIR-025 y el significado de los contadores permanecen.

El foco visible utiliza contorno separado; sobre la introducción oscura se emplea el acento claro. `forced-colors` mantiene bordes/selección explícitos. No se añaden transiciones o animaciones, por lo que esta evolución no introduce movimiento que deba desactivarse.

Como referencia de revisión: WCAG 2.2 AA, texto normal 4.5:1, texto grande 3:1 y contornos/estados no textuales 3:1 donde corresponda. La selección de un token no garantiza todos sus emparejamientos: revisar color y fondo efectivos, estados deshabilitados, foco y campos en la interfaz renderizada. Las mediciones, capturas nuevas y comprobaciones de teclado/reflow se distinguen de esta definición en VALIDATION.

Las capacidades funcionales siguen siendo las del contrato demo: uno a tres aeropuertos de origen, destino distinto, ida o ida/vuelta y fechas dentro del escenario. Viajeros/cabina son 1 adulto/turista fijos; no se añaden selectores. La moneda se filtra en resultados, no en el formulario inicial. Los desconocidos no equivalen a cero y ningún dato sintético confirma disponibilidad o reserva.

## Evolución posterior

La revisión de densidad y jerarquía de resultados/filtros o de métricas del comparador requiere priorización independiente. Estas ideas no son parte obligatoria de [AIR-026](../../planning/BACKLOG.md#air-026--evolucionar-sistema-de-diseño-y-página-principal) ni autorizan cambiar grupos monetarios, recomendaciones o estimaciones. No se introduce un framework de diseño para anticiparlas.
