import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { ComparisonRequest, ComparisonResponse, ComparisonRow, DatasetDescriptor, FlightOffer, GroundComponent, GroundEstimate, PrimaryCriterion, SearchContext } from '../api/types'
import { baggageText, date, duration, label, money, offerTitle, plural, shortId, validDecimal } from '../lib/format'

interface Props { selected: FlightOffer[]; context: SearchContext; dataset: DatasetDescriptor; result: ComparisonResponse | null; busy: boolean; onRemove: (id: string) => void; onCompare: (request: ComparisonRequest) => void; onInvalidate: () => void }
interface EstimateDraft { amount: string; currency: string }
const criteria: Record<PrimaryCriterion, { title: string; metric: string; explanation: string }> = {
  FLIGHT_PRICE: { title: 'Precio del vuelo', metric: 'Precio de vuelo', explanation: 'Compara el importe de vuelo dentro de cada grupo compatible. No incorpora tus estimaciones terrestres.' },
  FLIGHT_DURATION: { title: 'Duración de vuelo', metric: 'Duración de vuelo', explanation: 'Prioriza la duración acreditada de los trayectos de vuelo. Excluye la estancia y el transporte terrestre.' },
  CONNECTIONS: { title: 'Número de conexiones', metric: 'Conexiones', explanation: 'Prioriza las conexiones informadas del itinerario. Las condiciones y advertencias siguen siendo relevantes.' },
  KNOWN_SUBTOTAL: { title: 'Subtotal conocido con estimaciones', metric: 'Subtotal de componentes seleccionados con estimaciones', explanation: 'Compara el vuelo y los componentes terrestres que marques, con tus estimaciones. El subtotal no es el coste final del viaje.' },
}

function tripText(offer: FlightOffer): string {
  const outbound = offer.itinerary.journeys.find(journey => journey.direction === 'OUTBOUND')
  const inbound = offer.itinerary.journeys.find(journey => journey.direction === 'INBOUND')
  const outboundDate = date(outbound?.segments[0]?.departureTime.localDateTime ?? null)
  return offer.itinerary.tripType === 'ROUND_TRIP'
    ? `Ida y vuelta · Ida ${outboundDate} · Vuelta ${date(inbound?.segments[0]?.departureTime.localDateTime ?? null)}`
    : `Solo ida · ${outboundDate}`
}

function metricValue(row: ComparisonRow, primary: PrimaryCriterion): string {
  if (primary === 'FLIGHT_PRICE') return money(row.flightPrice)
  if (primary === 'FLIGHT_DURATION') return duration(row.durationSeconds)
  if (primary === 'CONNECTIONS') return String(row.connectionCount)
  return row.knownSubtotal === null ? 'Subtotal desconocido' : money(row.knownSubtotal)
}

export function ComparisonPanel({ selected, context, dataset, result, busy, onRemove, onCompare, onInvalidate }: Props) {
  const [primary, setPrimary] = useState<PrimaryCriterion>('FLIGHT_PRICE')
  const [components, setComponents] = useState<GroundComponent[]>([])
  const [estimates, setEstimates] = useState<Record<string, EstimateDraft>>({})
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [changed, setChanged] = useState(false)
  const [invalidatedResult, setInvalidatedResult] = useState<ComparisonResponse | null>(null)
  const errorRef = useRef<HTMLElement | null>(null)
  const firstComponent = useRef<HTMLInputElement>(null)
  const key = (offerId: string, component: GroundComponent) => `${offerId}:${component}`
  const draft = (offer: FlightOffer, component: GroundComponent): EstimateDraft => estimates[key(offer.offerId, component)] ?? { amount: '', currency: offer.price.money?.currency ?? dataset.currencies[0].code }
  const messages = [...new Set([error, ...Object.values(fieldErrors)].filter(Boolean))]
  const visibleResult = !busy && result !== invalidatedResult ? result : null
  const errorId = (field: string) => fieldErrors[field] ? messages.length === 1 ? 'comparison-validation' : `comparison-error-${messages.indexOf(fieldErrors[field])}` : undefined
  function invalidate() {
    setInvalidatedResult(result); setChanged(true); setError(''); setFieldErrors({}); onInvalidate()
  }
  function changeCriterion(next: PrimaryCriterion) { invalidate(); setPrimary(next) }
  function changeEstimate(offer: FlightOffer, component: GroundComponent, update: Partial<EstimateDraft>) {
    invalidate(); setEstimates(current => ({ ...current, [key(offer.offerId, component)]: { ...draft(offer, component), ...update } }))
  }
  function submit(event: FormEvent) {
    event.preventDefault()
    let message = selected.length < 2 || selected.length > 4 ? 'Selecciona entre dos y cuatro ofertas de la misma búsqueda.' : ''
    const nextErrors: Record<string, string> = {}
    const groundEstimates: GroundEstimate[] = []
    if (primary === 'KNOWN_SUBTOTAL') {
      if (components.length === 0) message = 'Selecciona al menos un componente terrestre para comparar subtotales.'
      for (const offer of selected) for (const component of components) {
        const value = draft(offer, component)
        if (value.amount === '') continue // Missing remains missing; it is never an implicit zero estimate.
        const id = `estimate-${offer.offerId}-${component}`
        const currency = dataset.currencies.find(item => item.code === value.currency)
        const decimalMessage = 'Cada estimación debe ser un decimal con punto, sin comas ni exponentes, de 0 a 1.000.000 y con la precisión de la moneda.'
        if (!currency) nextErrors[`${id}-currency`] = decimalMessage
        else if (!validDecimal(value.amount, currency.minorUnits, '1000000')) nextErrors[id] = decimalMessage
        else if (offer.price.money && offer.price.money.currency !== value.currency) nextErrors[`${id}-currency`] = 'La estimación debe usar la misma moneda que el importe de vuelo. No se convierten monedas.'
        else groundEstimates.push({ offerId: offer.offerId, component, money: { amount: value.amount, currency: value.currency }, basis: 'GROUP', travellerCount: 1, source: 'USER_ESTIMATE', assumption: 'USER_PROVIDED' })
      }
    }
    setError(message); setFieldErrors(nextErrors)
    if (message || Object.keys(nextErrors).length) { requestAnimationFrame(() => errorRef.current?.focus()); return }
    setChanged(false); setInvalidatedResult(result)
    onCompare({ query: context.query, datasetVersion: context.datasetVersion, offerIds: selected.map(offer => offer.offerId), primary, requiredComponents: primary === 'KNOWN_SUBTOTAL' ? [...components].sort() : [], groundEstimates })
  }
  return <>
    <div className="selection-box">
      <div className="selection-heading"><h3>Tu selección para comparar</h3><span className="pill pill-soft">DEMO · 1 adulto · Turista</span></div>
      <p><strong>{selected.length} de 4 alternativas seleccionadas</strong></p>
      <p className="hint">Se conservan al filtrar y cambiar de página. Cambiar la búsqueda o la versión inicia una selección nueva.</p>
      {selected.length > 0 && <><ul className="selection-list" data-count={selected.length}>{selected.map(offer => <li key={offer.offerId}><article className="selected-offer" aria-labelledby={`selected-${offer.offerId}`}>
        <div className="selected-offer-heading"><h4 id={`selected-${offer.offerId}`}>{offerTitle(offer)}</h4><button type="button" className="text-button" disabled={busy} aria-label={`Quitar oferta ${shortId(offer.offerId)}`} onClick={() => onRemove(offer.offerId)}>Quitar</button></div>
        <p className="selected-trip small">{tripText(offer)}</p>
        <div className="selected-offer-metrics"><strong>{money(offer.price.money)}</strong><span className="small">{duration(offer.itinerary.durationSeconds)} · {offer.itinerary.connectionCount} {plural(offer.itinerary.connectionCount, 'conexión', 'conexiones')}</span></div>
        <p className="small">{label(offer.price.scope.coverage)}</p>
      </article></li>)}</ul><details className="selection-references"><summary>Referencias de las alternativas seleccionadas</summary><dl className="facts">{selected.map(offer => <div key={offer.offerId}><dt>{offerTitle(offer)} · {shortId(offer.offerId)}</dt><dd><code>{offer.offerId}</code></dd></div>)}</dl></details></>}
    </div>
    {selected.length < 2 ? <p className="notice">Selecciona al menos dos ofertas de los resultados para abrir una comparación. Las observaciones sin itinerario no son seleccionables.</p> : <form className="comparison-form" onSubmit={submit} noValidate aria-label="Comparador de alternativas" aria-describedby="comparison-state">
      <h3>¿Qué quieres priorizar?</h3>
      {messages.length === 1 && <p id="comparison-validation" tabIndex={-1} ref={node => { errorRef.current = node }} className="notice notice-error">{messages[0]}</p>}
      {messages.length > 1 && <div id="comparison-validation" tabIndex={-1} ref={node => { errorRef.current = node }} className="notice notice-error"><p>Revisa estas estimaciones:</p><ul>{messages.map((message, index) => <li id={`comparison-error-${index}`} key={message}>{message}</li>)}</ul></div>}
      <fieldset disabled={busy}><legend className="visually-hidden">Preferencias de comparación</legend>
        <div className="comparison-controls"><div className="field criterion-field"><label htmlFor="primary-criterion">Criterio de comparación</label><select id="primary-criterion" name="primary" value={primary} aria-describedby="comparison-criterion-description" onChange={event => changeCriterion(event.target.value as PrimaryCriterion)}>{(Object.keys(criteria) as PrimaryCriterion[]).map(criterion => <option key={criterion} value={criterion}>{criteria[criterion].title}</option>)}</select><p className="hint" id="comparison-criterion-description">{criteria[primary].explanation}</p></div>
          {primary !== 'KNOWN_SUBTOTAL' && <div className="comparison-ground-intro"><strong>¿También cuenta llegar al aeropuerto?</strong><p className="hint">Puedes comparar el vuelo con tus estimaciones de traslado.</p><button className="button button-secondary button-small" type="button" onClick={() => { changeCriterion('KNOWN_SUBTOTAL'); requestAnimationFrame(() => firstComponent.current?.focus()) }}>Añadir estimaciones de traslado</button></div>}
        </div>
        <p className={`comparison-state small${changed ? ' has-pending' : ''}`} id="comparison-state">{busy ? 'Operación en curso. Espera para actualizar la comparación.' : visibleResult ? `Última respuesta válida: ${criteria[visibleResult.primary].title}.` : changed ? 'Cambios pendientes. Pulsa Comparar selección para obtener una nueva respuesta del servidor.' : 'Sin resultado vigente. Elige un criterio y pulsa Comparar selección.'}</p>
        {primary === 'KNOWN_SUBTOTAL' && <div className="ground-panel"><h4>Tus estimaciones de transporte terrestre</h4><fieldset aria-invalid={Boolean(error) && components.length === 0} aria-describedby={error && components.length === 0 ? 'comparison-validation' : undefined}><legend>Componentes terrestres requeridos</legend><p className="hint">Marca qué componentes quieres comparar. Importes del grupo de 1 adulto aportados por ti: vacío significa desconocido; escribe 0 solo si esa es tu estimación. No son tarifas investigadas.</p><div className="inline-choices">{(['ORIGIN_GROUND_OUTBOUND', ...(context.query.tripType === 'ROUND_TRIP' ? ['ORIGIN_GROUND_RETURN'] : [])] as GroundComponent[]).map((component, index) => <div className="choice" key={component}><input ref={index === 0 ? firstComponent : undefined} id={`component-${component}`} name="requiredComponents" type="checkbox" checked={components.includes(component)} onChange={event => { invalidate(); setComponents(current => event.target.checked ? [...current, component] : current.filter(value => value !== component)) }} /><label htmlFor={`component-${component}`}>{label(component)}</label></div>)}</div></fieldset>
          {components.length > 0 && selected.map(offer => <fieldset className="estimate-offer" key={offer.offerId}><legend>{offerTitle(offer)}<span className="visually-hidden"> · {shortId(offer.offerId)}</span></legend><p className="small">{tripText(offer)} · Vuelo: {money(offer.price.money)}</p>{components.map(component => { const value = draft(offer, component); const id = `estimate-${offer.offerId}-${component}`; return <div className="estimate-row" key={component}><div className="field"><label htmlFor={id}>{label(component)}{' '}<span className="visually-hidden"> · {shortId(offer.offerId)}</span></label><input id={id} name={id} type="text" inputMode="decimal" spellCheck={false} value={value.amount} aria-invalid={Boolean(fieldErrors[id])} aria-describedby={`estimate-hint${errorId(id) ? ` ${errorId(id)}` : ''}`} onChange={event => changeEstimate(offer, component, { amount: event.target.value })} /></div><div className="field"><label htmlFor={`${id}-currency`}>Moneda{' '}<span className="visually-hidden"> · {label(component)} · {shortId(offer.offerId)}</span></label><select id={`${id}-currency`} name={`${id}-currency`} aria-invalid={Boolean(fieldErrors[`${id}-currency`])} aria-describedby={errorId(`${id}-currency`)} value={value.currency} onChange={event => changeEstimate(offer, component, { currency: event.target.value })}>{dataset.currencies.map(currency => <option key={currency.code} value={currency.code}>{currency.code}</option>)}</select></div></div> })}</fieldset>)}
          <p className="hint" id="estimate-hint">Decimal con punto, máximo 1.000.000 por componente y en la moneda de la alternativa. Tus estimaciones son transitorias; no se guarda información personal. El servidor calcula el subtotal; equipaje y otros costes desconocidos siguen desconocidos.</p>
        </div>}
        <button type="submit" className="button">{busy ? 'Comparando…' : 'Comparar selección'} <span aria-hidden="true">↗</span></button>
      </fieldset>
    </form>}
    {visibleResult && <ComparisonResults result={visibleResult} selected={selected} />}
  </>
}

function ComparisonResults({ result, selected }: { result: ComparisonResponse; selected: FlightOffer[] }) {
  const metricOrder: PrimaryCriterion[] = result.primary === 'KNOWN_SUBTOTAL' ? ['KNOWN_SUBTOTAL', 'FLIGHT_PRICE', 'FLIGHT_DURATION', 'CONNECTIONS'] : [result.primary, ...(['FLIGHT_PRICE', 'FLIGHT_DURATION', 'CONNECTIONS'] as PrimaryCriterion[]).filter(criterion => criterion !== result.primary)]
  return <div className="comparison-results">
    <div className="comparison-result-heading"><div><p className="eyebrow">Resultado del servidor</p><h3>Criterio utilizado: {criteria[result.primary].title}</h3></div><span className="pill pill-soft">DEMO · Datos sintéticos</span></div>
    <p className="comparison-explanation">{criteria[result.primary].explanation}</p>
    <p className="notice">Clasificación del servidor por grupos compatibles. No existe un ganador global entre monedas, evidencias o condiciones diferentes. Una recomendación solo se refiere a las alternativas evaluables del grupo.</p>
    {result.warnings.length > 0 && <ul className="issue-list">{result.warnings.map((issue, index) => <li key={index}>{label(issue.code)}</li>)}</ul>}
    {result.groups.map((group, index) => <section className="comparison-group" key={group.groupId}>
      <div className="section-heading"><h3>Grupo compatible {index + 1}</h3><span className="pill pill-soft">{group.priceGroup.currency ?? 'Moneda desconocida'} · DEMO</span></div>
      <p className="comparison-group-criterion">Criterio: {criteria[result.primary].title}</p>
      <p className="small">{label(group.priceGroup.evidenceKind)} · {label(group.priceGroup.scope.coverage)} · {label(group.priceGroup.scope.basis)} · Impuestos: {label(group.priceGroup.taxes)}</p>
      <p className="small">{group.rankingComplete ? 'Clasificación completa dentro del grupo.' : 'Clasificación parcial: revisa los motivos y valores desconocidos.'}{!group.priceGroup.monetarilyComparable && ' Este grupo no es comparable monetariamente.'}</p>
      {group.recommendationIds.length === 0 && <p className="small">El servidor no indica una recomendación para este grupo con los datos actuales.</p>}
      {group.priceGroup.reasons.length > 0 && <p className="small">{group.priceGroup.reasons.map(label).join(' · ')}</p>}
      <div className="comparison-rows" data-count={group.rows.length} data-metric-count={metricOrder.length}>{group.rows.map(row => { const offer = selected.find(value => value.offerId === row.offerId); const recommended = group.recommendationIds.includes(row.offerId); return <article className={`comparison-row${recommended ? ' is-recommended' : ''}`} data-offer-id={row.offerId} key={row.offerId} aria-labelledby={`comparison-offer-${row.offerId}`}>
        <header className="comparison-alternative-heading"><div className="rank">{row.rank === null ? '—' : `#${row.rank}`}<span>{row.rank === null ? 'Sin clasificar' : 'Rango en el grupo'}</span></div><div><h4 id={`comparison-offer-${row.offerId}`}>{offer ? offerTitle(offer) : `Alternativa ${shortId(row.offerId)}`}<span className="visually-hidden"> · {shortId(row.offerId)}</span></h4>{offer && <p className="small">{tripText(offer)}</p>}{recommended && <p className="recommendation">Recomendada entre las alternativas evaluables de este grupo</p>}</div></header>
        <dl className="comparison-metrics">{metricOrder.map(metric => <div className={metric === result.primary ? 'is-primary' : undefined} key={metric}><dt>{criteria[metric].metric}</dt><dd>{metricValue(row, metric)}</dd></div>)}</dl>
        <div className="comparison-row-notes">
          {result.primary === 'KNOWN_SUBTOTAL' && <div className="comparison-breakdown"><h5>Estimaciones incluidas en la comparación</h5><ul>{result.requiredComponents.map(component => { const estimate = row.groundEstimates.find(value => value.component === component); return <li key={component}><span>{label(component)}</span><strong>{estimate ? money(estimate.money) : 'Estimación desconocida'}</strong></li> })}</ul><p className="hint">Estimaciones manuales de usuario para el grupo de 1 adulto. Este subtotal no acredita el coste final: pueden faltar equipaje, servicios u otros componentes.</p></div>}
          {row.missingFields.length > 0 && <p className="warning-text">Datos ausentes: {row.missingFields.map(label).join(' · ')}</p>}
          {row.reasons.length > 0 && <ul className="issue-list">{row.reasons.map(reason => <li key={reason}>{label(reason)}</li>)}</ul>}
          {!row.primaryKnown && <p className="small">El valor del criterio principal es desconocido.</p>}
        </div>
      </article> })}</div>
      <details className="comparison-conditions"><summary>Condiciones que definen este grupo</summary><dl className="facts"><div><dt>Equipaje de cabina</dt><dd>{baggageText(group.priceGroup.baggage.cabin)}</dd></div><div><dt>Equipaje facturado</dt><dd>{baggageText(group.priceGroup.baggage.checked)}</dd></div><div><dt>Viajeros y cabina</dt><dd>{group.priceGroup.scope.travellerCount ?? 'Desconocido'} · {label(group.priceGroup.scope.cabin)}</dd></div><div><dt>Identificador de grupo</dt><dd><code>{group.groupId}</code></dd></div>{group.rows.map(row => <div key={row.offerId}><dt>Alternativa {shortId(row.offerId)}</dt><dd><code>{row.offerId}</code></dd></div>)}</dl>{group.priceGroup.additionalCostKinds.length ? <ul>{group.priceGroup.additionalCostKinds.map(cost => <li key={cost.kind}>{label(cost.kind)} · {cost.includedInQuotedPrice === null ? 'inclusión desconocida' : cost.includedInQuotedPrice ? 'incluido en el precio' : 'no incluido'} · {cost.currency ?? 'moneda desconocida'}</li>)}</ul> : <p className="hint">Sin desglose de costes adicionales; no acredita gratuidad.</p>}</details>
    </section>)}
  </div>
}
