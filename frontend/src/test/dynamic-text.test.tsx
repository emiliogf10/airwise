import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SearchResults } from '../components/SearchResults'
import { FlightCard } from '../components/FlightCard'
import { offerFixture, searchFixture } from './fixtures'

describe('concordancia de cantidades visibles', () => {
  it('actualiza el contador filtrado sin sustituirlo por la base o las ofertas de la página', () => {
    const result = searchFixture([])
    result.pagination.baseCount = 9
    result.pagination.page = 1
    const props = { selected: new Map(), busy: false, onSelect: vi.fn(), onPage: vi.fn() }
    const view = render(<SearchResults {...props} result={result} />)
    for (const [count, noun] of [[0, 'alternativas'], [1, 'alternativa'], [3, 'alternativas']] as const) {
      view.rerender(<SearchResults {...props} result={{ ...result, pagination: { ...result.pagination, filteredCount: count } }} />)
      expect(screen.getByText((_text, element) => element?.tagName === 'P' && element.textContent === `${count} ${noun} de 9 antes de aplicar filtros · Página 2`)).toBeInTheDocument()
      expect(screen.queryByRole('checkbox', { name: /^Seleccionar oferta/ })).not.toBeInTheDocument()
    }
  })

  it.each([0, 1, 3])('presenta fuente y exclusiones con cantidad %i', count => {
    const result = searchFixture([])
    result.pagination.excludedUnknownCount = count
    result.providerResults[0] = { ...result.providerResults[0], requiredUnits: count || 1, completedUnits: count, offerCount: count, observationCount: count }
    render(<SearchResults result={result} selected={new Map()} busy={false} onSelect={vi.fn()} onPage={vi.fn()} />)
    const noun = count === 1 ? 'oferta' : 'ofertas'
    const observation = count === 1 ? 'observación' : 'observaciones'
    expect(screen.getByText(new RegExp(`${count}/${count || 1} ${count <= 1 ? 'unidad' : 'unidades'} · ${count} ${noun}, ${count} ${observation}\\.`))).toBeInTheDocument()
    if (count === 0) expect(screen.queryByText(/excluidas? por datos desconocidos/)).not.toBeInTheDocument()
    else expect(screen.getByText(new RegExp(`^${count} ${count === 1 ? 'alternativa excluida' : 'alternativas excluidas'} por datos desconocidos`))).toBeInTheDocument()
  })

  it.each([0, 1, 2])('mantiene cantidades de observaciones truncadas y verbo con %i visibles', count => {
    const result = searchFixture([])
    result.observationCount = 3
    result.observationsTruncated = true
    result.observations = Array.from({ length: count }, (_, index) => ({
      observationId: `observation-${index}`, providerId: 'DEMO', dataOrigin: 'DEMO', origin: 'OPO', destination: 'MAD',
      tripType: 'ONE_WAY' as const, outboundDate: '2027-02-10', returnDate: null, price: offerFixture().price, warnings: [],
    }))
    render(<SearchResults result={result} selected={new Map()} busy={false} onSelect={vi.fn()} onPage={vi.fn()} />)
    expect(screen.getByText(`Se ${count === 1 ? 'muestra' : 'muestran'} ${count} de 3 observaciones. La lista está truncada.`)).toBeInTheDocument()
  })

  it.each([0, 1, 2])('conserva cantidades de conexiones y piezas con %i', count => {
    const offer = offerFixture()
    offer.itinerary.connectionCount = count
    const journey = offer.itinerary.journeys[0]
    journey.segments = Array.from({ length: count + 1 }, (_, index) => ({ ...journey.segments[0], segmentId: `segment-${index}` }))
    journey.connections = Array.from({ length: count }, (_, index) => ({ afterSegmentIndex: index, durationSeconds: 300, airportChange: false, selfTransfer: false }))
    offer.baggage.cabin = { status: 'INCLUDED', pieces: count, weightKg: null }
    render(<FlightCard offer={offer} selected={false} selectionFull={false} disabled={false} onSelect={vi.fn()} />)
    expect(screen.getByText(new RegExp(`^Duración de vuelo total:.* · ${count} ${count === 1 ? 'conexión' : 'conexiones'}\\.`))).toBeInTheDocument()
    expect(screen.getByText(`Incluido · ${count} ${count === 1 ? 'pieza' : 'piezas'} · peso desconocido`)).toBeInTheDocument()
  })
})
