import type { RefObject } from 'react'
import type { DemoScenario } from '../lib/demoScenarios'
import { date, plural } from '../lib/format'

interface Props {
  scenarios: DemoScenario[]
  preparedId: string | undefined
  disabled: boolean
  unavailable: boolean
  onLoad: (scenario: DemoScenario) => void
  detailsRef?: RefObject<HTMLDetailsElement | null>
}

export function DemoScenarios({ scenarios, preparedId, disabled, unavailable, onLoad, detailsRef }: Props) {
  if (scenarios.length === 0) return <p className="hint">Los escenarios preparados no corresponden a este catálogo. Puedes usar el formulario y sus límites actuales.</p>
  const main = scenarios.filter(scenario => scenario.kind === 'EXPLORE')
  const states = scenarios.filter(scenario => scenario.kind === 'STATE')
  const card = (scenario: DemoScenario) => <article key={scenario.id} className={`demo-scenario${preparedId === scenario.id ? ' is-prepared' : ''}`}>
    <div className="demo-scenario-heading"><h3>{scenario.title}</h3>{preparedId === scenario.id && <span className="pill pill-soft">En el formulario</span>}</div>
    <p className="demo-scenario-route">{scenario.query.origins.join(' + ')} → {scenario.query.destination}</p>
    <p className="small">{scenario.query.tripType === 'ROUND_TRIP' ? 'Ida y vuelta' : 'Solo ida'} · {date(scenario.query.outboundDate)}{scenario.query.returnDate ? ` — ${date(scenario.query.returnDate)}` : ''}</p>
    <p className="small">{scenario.description}</p>
    {scenario.id === 'airports-and-ground' && <details className="demo-scenario-guide"><summary>Prueba el efecto de tus estimaciones</summary><p className="small">Tras buscar, selecciona las dos ofertas y pulsa «Comparar selección». En «Añadir estimaciones de traslado», marca solo el traslado al aeropuerto de ida. Como ejemplo ilustrativo, puedes introducir manualmente 40 EUR para OPO y 0 EUR para SCQ. Son estimaciones inventadas para explorar el comparador, no costes reales. El servidor calcula el subtotal y la recomendación; no es el coste final del viaje.</p></details>}
    <button type="button" className="button button-secondary" disabled={disabled} aria-label={`Cargar escenario: ${scenario.title}`} onClick={() => onLoad(scenario)}>Cargar escenario <span aria-hidden="true">↗</span></button>
  </article>
  return <details id="demo-scenarios" className="demo-scenarios" ref={detailsRef}>
    <summary><span>Explora Airwise</span><span className="small"> · {main.length} {plural(main.length, 'escenario', 'escenarios')} demo</span></summary>
    <p className="small">Consultas preparadas con datos sintéticos. Carga una, revisa los campos y pulsa «Buscar vuelos». No se busca ni se seleccionan ofertas automáticamente.</p>
    {unavailable && <p className="notice notice-warning">La versión ya no está disponible. Reinicia el catálogo y la búsqueda antes de cargar un escenario.</p>}
    <div className="demo-scenario-grid">{main.map(card)}</div>
    {states.length > 0 && <details id="demo-scenario-states" className="demo-scenario-states"><summary>Otros estados de la demo</summary><p className="small">Casos para explorar resultados parciales, vacíos y errores. Son pruebas sintéticas del comportamiento de la aplicación, no recomendaciones de viaje.</p><div className="demo-scenario-grid">{states.map(card)}</div></details>}
  </details>
}
