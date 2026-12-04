import type { Airport, FlightOffer, FlightTime, Journey, Price } from '../api/types'
import { baggageText, date, duration, label, localClock, localDayChange, localTime, money, offerTitle, plural, shortId } from '../lib/format'

export function PriceDetails({ price }: { price: Price }) {
  return <><dl className="facts">
    <div><dt>Evidencia del precio</dt><dd>{label(price.evidenceKind)}</dd></div>
    <div><dt>Cobertura</dt><dd>{label(price.scope.coverage)} · {label(price.scope.basis)} · {price.scope.travellerCount === null ? 'Viajeros desconocidos' : `${price.scope.travellerCount} adulto`} · {label(price.scope.cabin)}</dd></div>
    <div><dt>Impuestos</dt><dd>{label(price.taxes)}</dd></div>
    <div><dt>Vigencia simulada</dt><dd>{label(price.freshness)}</dd></div>
    <div><dt>Observado</dt><dd>{price.observedAt ? `${date(price.observedAt)} · ${price.observedAt.slice(11)} UTC` : 'Desconocido'}</dd></div>
    <div><dt>Recuperado en el escenario</dt><dd>{date(price.retrievedAt)} · {price.retrievedAt.slice(11)} UTC</dd></div>
    <div><dt>Caducidad simulada</dt><dd>{price.expiresAt ? `${date(price.expiresAt)} · ${price.expiresAt.slice(11)} UTC` : 'Desconocida'}</dd></div>
  </dl>
    {price.money === null && <p className="hint">Motivo del precio desconocido: {label(price.unknownReason)}.</p>}
    {price.scope.coveredSegmentIds.length > 0 && <p className="small">Segmentos cubiertos: {price.scope.coveredSegmentIds.join(', ')}</p>}
    <h4>Costes adicionales informados</h4>{price.additionalCosts.length === 0 ? <p className="hint">Sin desglose. No significa que los servicios sean gratuitos.</p> : <ul className="plain-list">{price.additionalCosts.map(cost => <li key={cost.kind}>{label(cost.kind)}: {money(cost.money)} · {cost.includedInQuotedPrice === null ? 'inclusión desconocida' : cost.includedInQuotedPrice ? 'incluido en el importe' : 'fuera del importe'}{cost.money === null ? ` · ${label(cost.unknownReason)}` : ''}</li>)}</ul>}
  </>
}

function JourneyDetails({ journey }: { journey: Journey }) {
  return <div className="journey-detail"><h4>{journey.direction === 'OUTBOUND' ? 'Trayecto de ida' : 'Trayecto de vuelta'} · {duration(journey.durationSeconds)}</h4>
    <ol className="segment-list">{journey.segments.map((segment, index) => {
      const connection = journey.connections.find(item => item.afterSegmentIndex === index)
      return <li key={segment.segmentId}>
        <div className="segment-route"><strong>{segment.departureAirport} → {segment.arrivalAirport}</strong><span>{segment.flightNumber ?? 'Número de vuelo desconocido'}</span></div>
        <p>Salida: {localTime(segment.departureTime)}</p><p>Llegada: {localTime(segment.arrivalTime)}</p>
        <p className="small">Comercializadora: {segment.marketingAirline?.name ?? segment.marketingAirline?.code ?? 'Desconocida'} · Operadora: {segment.operatingAirline?.name ?? segment.operatingAirline?.code ?? 'Desconocida'}</p>
        <p className="small">{duration(segment.durationSeconds)} · Paradas técnicas: {segment.technicalStops === null ? 'desconocidas' : segment.technicalStops}</p>
        {connection && <div className="connection">Conexión: {duration(connection.durationSeconds)} · {connection.airportChange ? 'Cambio de aeropuerto' : 'Mismo aeropuerto'} · {connection.selfTransfer === null ? 'Traslado por cuenta propia desconocido' : connection.selfTransfer ? 'Traslado por cuenta propia' : 'Sin traslado por cuenta propia informado'}. Sin garantía de conexión.</div>}
      </li>
    })}</ol>
  </div>
}

function JourneyEndpoint({ code, time, airports, arrival = false }: { code: string; time: FlightTime; airports: Airport[]; arrival?: boolean }) {
  const airport = airports.find(item => item.code === code)
  const name = airport?.name ?? airport?.city
  return <div className={`journey-endpoint${arrival ? ' is-arrival' : ''}`}>
    <span className="visually-hidden">{arrival ? 'Llegada' : 'Salida'}: </span>
    <strong className={`journey-clock${time.localDateTime ? '' : ' is-unknown'}`}><time dateTime={time.localDateTime ?? undefined}>{localClock(time)}</time></strong>
    <span className="airport-code">{code}</span>
    {name && <span className="airport-name">{name}</span>}
    <span className="journey-date">{date(time.localDateTime)}</span>
  </div>
}

interface Props { offer: FlightOffer; airports?: Airport[]; selected: boolean; selectionFull: boolean; disabled?: boolean; onSelect: () => void }
export function FlightCard({ offer, airports = [], selected, selectionFull, disabled, onSelect }: Props) {
  const id = shortId(offer.offerId)
  const blockedByLimit = !selected && selectionFull
  return <article className={`flight-card${selected ? ' is-selected' : ''}`} aria-labelledby={`offer-${offer.offerId}`}>
    <div className="flight-card-top"><h3 id={`offer-${offer.offerId}`}>{offerTitle(offer)}<span className="visually-hidden"> · Oferta {id}</span></h3><span className="pill pill-soft">DEMO · Datos sintéticos</span></div>
    <div className="flight-card-main"><div className="flight-itinerary">
      {offer.itinerary.journeys.map(journey => { const first = journey.segments[0]; const last = journey.segments[journey.segments.length - 1]; const days = localDayChange(first.departureTime, last.arrivalTime); return <div className="journey-summary" key={journey.direction}>
        <div className="journey-heading"><span className="direction">{journey.direction === 'OUTBOUND' ? 'Ida' : 'Vuelta'}</span>{days !== null && days !== 0 && <span className="day-change">{days > 0 ? '+' : '−'}{Math.abs(days)} {plural(Math.abs(days), 'día', 'días')} al llegar · fechas locales</span>}</div>
        <div className="journey-timeline">
          <JourneyEndpoint code={first.departureAirport} time={first.departureTime} airports={airports} />
          <div className="journey-path"><span>{duration(journey.durationSeconds)}</span><span className="route-line" aria-hidden="true">→</span><span>{journey.connections.length === 0 ? 'Sin conexiones' : `${journey.connections.length} ${plural(journey.connections.length, 'conexión', 'conexiones')}`}</span></div>
          <JourneyEndpoint code={last.arrivalAirport} time={last.arrivalTime} airports={airports} arrival />
        </div>
      </div> })}
      <p className="itinerary-total small">Duración de vuelo total: {duration(offer.itinerary.durationSeconds)} · {offer.itinerary.connectionCount} {plural(offer.itinerary.connectionCount, 'conexión', 'conexiones')}. Excluye estancia y transporte terrestre.</p>
    </div><div className="flight-price"><p className="price">{money(offer.price.money)}</p>
      <p className={`price-scope small${offer.price.scope.coverage === 'FULL_ITINERARY' ? '' : ' warning-text'}`}>{label(offer.price.scope.coverage)} · {offer.price.scope.travellerCount === null ? 'Viajeros desconocidos' : `${offer.price.scope.travellerCount} ${plural(offer.price.scope.travellerCount, 'adulto', 'adultos')}`} · {offer.price.scope.basis === 'GROUP' ? 'Importe del grupo' : label(offer.price.scope.basis)}</p>
      <p className="small">{label(offer.price.evidenceKind)}</p><p className={`freshness ${offer.price.freshness === 'FRESH' ? '' : 'warning-text'}`}>{label(offer.price.freshness)}</p><p className="small">Impuestos: {label(offer.price.taxes)}</p>
      <div className={`choice select-offer${blockedByLimit ? ' is-unavailable' : ''}`}><input type="checkbox" id={`select-${offer.offerId}`} checked={selected} disabled={disabled || blockedByLimit} aria-describedby={`selection-state-${offer.offerId}`} onChange={onSelect} /><label htmlFor={`select-${offer.offerId}`}>Seleccionar oferta <span className="visually-hidden">{id}</span></label></div>
      <p className="selection-state small" id={`selection-state-${offer.offerId}`}>{selected ? 'Seleccionada · Desmarca para quitar' : blockedByLimit ? 'Límite de 4: quita otra para seleccionar' : 'Añadir a la comparación'}</p>
    </div></div>
    <details><summary>Ver itinerario y condiciones <span className="visually-hidden">de la oferta {id}</span></summary><div className="flight-detail-body">
      {offer.itinerary.journeys.map(journey => <JourneyDetails key={journey.direction} journey={journey} />)}
      <h4>Precio y condiciones</h4><PriceDetails price={offer.price} />
      <dl className="facts"><div><dt>Equipaje de cabina</dt><dd>{baggageText(offer.baggage.cabin)}</dd></div><div><dt>Equipaje facturado</dt><dd>{baggageText(offer.baggage.checked)}</dd></div><div><dt>Vendedor de ejemplo</dt><dd>{offer.seller?.name ?? 'Desconocido'}</dd></div><div><dt>Procedencia</dt><dd>Proveedor {offer.providerId} · {offer.dataOrigin} · Ninguna confirmación real de disponibilidad o reserva.</dd></div><div><dt>Identificador de oferta</dt><dd><code>{offer.offerId}</code></dd></div><div><dt>Grupo de comparación</dt><dd><code>{offer.comparisonGroupId}</code></dd></div></dl>
      {offer.warnings.length > 0 && <ul className="issue-list">{offer.warnings.map((warning, index) => <li key={`${warning.code}-${index}`}>{label(warning.code)}</li>)}</ul>}
    </div></details>
  </article>
}
