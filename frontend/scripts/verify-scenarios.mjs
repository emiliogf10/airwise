// Explicit local-only integration: published presets against the unchanged demo.
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const origin = 'http://127.0.0.1:5173'
const nativeFetch = globalThis.fetch
const allowed = new Set(['/api/v1/demo/airports', '/api/v1/demo/flight-searches', '/api/v1/demo/comparisons'])
const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, server: { middlewareMode: true } })
let requests = 0
globalThis.fetch = (path, options) => {
  const url = new URL(path, origin)
  assert.equal(url.origin, origin)
  assert(allowed.has(url.pathname))
  requests++
  return nativeFetch(url, { ...options, headers: { ...options?.headers, Origin: origin } })
}
try {
  const { getAirports, searchFlights, compareFlights } = await server.ssrLoadModule('/src/api/client.ts')
  const { demoScenarios, availableDemoScenarios } = await server.ssrLoadModule('/src/lib/demoScenarios.ts')
  const catalog = await getAirports()
  const presets = availableDemoScenarios(catalog.dataset, catalog.items)
  assert.equal(presets.length, 6)
  assert.deepEqual(presets.map(s => s.id), demoScenarios.map(s => s.id))
  const expected = { 'first-flight': ['COMPLETE', 1, 0], 'airports-and-ground': ['COMPLETE', 2, 1], 'prices-and-connections': ['COMPLETE', 8, 0], partial: ['PARTIAL', 1, 0], empty: ['COMPLETE', 0, 0] }
  const verified = []
  let roundTrip
  for (const preset of presets) {
    const request = { datasetVersion: catalog.dataset.datasetVersion, query: preset.query, filters: { origins: [], airlineCodes: [], maxConnections: null, maxDurationMinutes: null, currency: null, maxPrice: null }, sort: 'DEFAULT', page: 0, pageSize: 20 }
    if (preset.id === 'failure') {
      await assert.rejects(searchFlights(request), error => error.status === 503 && error.code === 'PROVIDERS_FAILED')
      verified.push({ id: preset.id, query: preset.query, http: 503, code: 'PROVIDERS_FAILED' })
      continue
    }
    const response = await searchFlights(request)
    const [status, count, observations] = expected[preset.id]
    assert.equal(response.status, status)
    assert.equal(response.pagination.baseCount, count)
    assert.equal(response.pagination.filteredCount, count)
    assert.equal(response.offers.length, count)
    assert.equal(response.observationCount, observations)
    assert.equal(response.context.dataOrigin, 'DEMO')
    assert.deepEqual(response.context.query, preset.query)
    verified.push({ id: preset.id, query: preset.query, http: 200, status, offers: count, observations, currencies: [...new Set(response.offers.map(o => o.price.money?.currency ?? 'UNKNOWN'))], providerResults: response.providerResults.map(p => ({ origin: p.origin, status: p.status })) })
    if (preset.id === 'airports-and-ground') roundTrip = response
  }
  assert(roundTrip)
  const offers = roundTrip.offers
  const byOrigin = new Map(offers.map(o => [o.itinerary.journeys[0].segments[0].departureAirport, o]))
  assert.equal(byOrigin.get('OPO').price.money.amount, '100.00')
  assert.equal(byOrigin.get('SCQ').price.money.amount, '110.00')
  const base = { query: roundTrip.context.query, datasetVersion: roundTrip.context.datasetVersion, offerIds: offers.map(o => o.offerId) }
  const price = await compareFlights({ ...base, primary: 'FLIGHT_PRICE', requiredComponents: [], groundEstimates: [] })
  assert.deepEqual(price.groups[0].recommendationIds, [byOrigin.get('OPO').offerId])
  const estimates = ['OPO', 'SCQ'].map((origin, i) => ({ offerId: byOrigin.get(origin).offerId, component: 'ORIGIN_GROUND_OUTBOUND', money: { amount: i === 0 ? '40.00' : '0.00', currency: 'EUR' }, basis: 'GROUP', travellerCount: 1, source: 'USER_ESTIMATE', assumption: 'USER_PROVIDED' }))
  const subtotal = await compareFlights({ ...base, primary: 'KNOWN_SUBTOTAL', requiredComponents: ['ORIGIN_GROUND_OUTBOUND'], groundEstimates: estimates })
  assert.deepEqual(subtotal.groups[0].recommendationIds, [byOrigin.get('SCQ').offerId])
  assert.equal(subtotal.groups[0].rows.find(r => r.offerId === byOrigin.get('OPO').offerId).knownSubtotal.amount, '140.00')
  assert.equal(subtotal.groups[0].rows.find(r => r.offerId === byOrigin.get('SCQ').offerId).knownSubtotal.amount, '110.00')
  const missing = await compareFlights({ ...base, primary: 'KNOWN_SUBTOTAL', requiredComponents: ['ORIGIN_GROUND_OUTBOUND', 'ORIGIN_GROUND_RETURN'], groundEstimates: estimates })
  assert(missing.groups.every(g => g.recommendationIds.length === 0 && g.rows.every(r => r.knownSubtotal === null)))
  console.log(JSON.stringify({ result: 'PASS', requests, verified, comparison: { flightPriceWinnerOrigin: 'OPO', subtotalWinnerOrigin: 'SCQ', illustrativeEstimates: ['40.00', '0.00'], subtotals: ['140.00', '110.00'], requiredReturnWithoutEstimate: 'UNKNOWN/no recommendation' }, limitations: 'Local cached demo runtime only; no provider, browser or clean bootstrap claim.' }, null, 2))
} finally {
  globalThis.fetch = nativeFetch
  await server.close()
}
