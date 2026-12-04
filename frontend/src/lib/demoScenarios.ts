import type { Airport, DatasetDescriptor, SearchQuery } from '../api/types'

export interface DemoScenario {
  id: string
  title: string
  description: string
  kind: 'EXPLORE' | 'STATE'
  query: SearchQuery
  /** References into the unchanged demo corpus; coherence is checked in tests. */
  corpusKeys: string[]
}

const query = (origins: string[], outboundDate: string, returnDate: string | null = null): SearchQuery => ({
  tripType: returnDate === null ? 'ONE_WAY' : 'ROUND_TRIP', origins, destination: 'MAD',
  outboundDate, returnDate, travellers: { adults: 1 }, cabin: 'ECONOMY',
})

/** Prepared queries, not cached results. The server remains the source of offers and recommendations. */
export const demoScenarios: DemoScenario[] = [
  { id: 'first-flight', title: 'Empieza con un vuelo de ida', kind: 'EXPLORE',
    description: 'Una ruta sencilla para conocer el itinerario, su precio y las condiciones que faltan por confirmar.',
    query: query(['OPO'], '2027-02-10'), corpusKeys: ['oneway'] },
  { id: 'airports-and-ground', title: 'Compara aeropuertos y traslados', kind: 'EXPLORE',
    description: 'Busca desde Oporto y Santiago. Después, compara vuelos y añade tus propias estimaciones para llegar al aeropuerto.',
    query: query(['OPO', 'SCQ'], '2027-02-10', '2027-02-17'), corpusKeys: ['roundtrip-opo', 'roundtrip-scq'] },
  { id: 'prices-and-connections', title: 'Explora precios y conexiones', kind: 'EXPLORE',
    description: 'Prueba filtros y ordenación con distintas duraciones, conexiones y monedas. Compara solo alternativas compatibles.',
    query: query(['OPO'], '2027-02-12'), corpusKeys: ['variety'] },
  { id: 'partial', title: 'Resultado parcial', kind: 'STATE',
    description: 'Una parte de la búsqueda responde y otra falla. Comprueba cómo se comunica la cobertura incompleta.',
    query: query(['OPO', 'SCQ'], '2027-02-11', '2027-02-18'), corpusKeys: ['partial-opo', 'partial-scq'] },
  { id: 'empty', title: 'Búsqueda sin alternativas', kind: 'STATE',
    description: 'La consulta se completa sin itinerarios. Explora el estado vacío y cómo preparar otra búsqueda.',
    query: query(['OPO'], '2027-02-14'), corpusKeys: ['empty'] },
  { id: 'failure', title: 'Fallo de búsqueda', kind: 'STATE',
    description: 'Un fallo deliberado de la fuente sintética permite conocer el mensaje de error y el reintento explícito.',
    query: query(['OPO'], '2027-02-13'), corpusKeys: ['failure'] },
]

export const exampleScenarioId = 'airports-and-ground'

export function availableDemoScenarios(dataset: DatasetDescriptor, airports: Airport[]): DemoScenario[] {
  const capabilities = dataset.capabilities
  if (dataset.datasetVersion !== 'demo-v1' || dataset.evaluationInstant !== '2027-01-01T00:00:00Z'
    || dataset.referenceDate !== '2027-01-01' || capabilities.providerId !== 'DEMO'
    || capabilities.itineraries !== 'SUPPORTED' || capabilities.requiresNetwork !== false || capabilities.requiresCredentials !== false
    || !Array.isArray(capabilities.outputKinds) || !capabilities.outputKinds.includes('OFFER')) return []
  const inCalendar = (value: string) => value >= dataset.calendarStart && value >= dataset.referenceDate && value <= dataset.calendarEnd
  return demoScenarios.filter(({ query: value }) =>
    [value.destination, ...value.origins].every(code => airports.some(airport => airport.code === code))
    && inCalendar(value.outboundDate) && (value.returnDate === null || inCalendar(value.returnDate))
    && (value.tripType === 'ROUND_TRIP' ? capabilities.roundTrip : capabilities.oneWay) === 'SUPPORTED')
}

export function sameSearchQuery(first: SearchQuery, second: SearchQuery): boolean {
  return first.tripType === second.tripType && first.destination === second.destination
    && first.outboundDate === second.outboundDate && first.returnDate === second.returnDate
    && [...first.origins].sort().join(',') === [...second.origins].sort().join(',')
    && first.travellers.adults === second.travellers.adults && first.cabin === second.cabin
}
