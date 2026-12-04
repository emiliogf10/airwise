import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { FlightCard } from '../components/FlightCard'
import { SearchFilters } from '../components/SearchFilters'
import { SearchResults } from '../components/SearchResults'
import { localDayChange } from '../lib/format'
import { emptyFilters } from '../lib/search'
import { airportFixture, offerFixture, queryFixture, searchFixture } from './fixtures'

const selection = { selected: false, selectionFull: false, onSelect: vi.fn() }

describe('tarjetas compactas con datos acreditados', () => {
  it('presenta cada dirección, horas locales, fechas y un único importe para ida/vuelta', () => {
    const offer = offerFixture()
    const outbound = offer.itinerary.journeys[0]
    const inbound = structuredClone(outbound)
    inbound.direction = 'INBOUND'
    inbound.segments[0] = { ...inbound.segments[0], segmentId: 'return-segment', departureAirport: 'MAD', arrivalAirport: 'OPO', departureTime: { ...outbound.segments[0].departureTime, localDateTime: '2027-02-17T23:40:00' }, arrivalTime: { ...outbound.segments[0].arrivalTime, localDateTime: '2027-02-18T00:40:00' } }
    offer.itinerary.tripType = 'ROUND_TRIP'
    offer.itinerary.journeys.push(inbound)
    offer.itinerary.durationSeconds = 14400
    const { container } = render(<FlightCard offer={offer} airports={airportFixture().items} {...selection} />)
    expect(container.querySelectorAll('.journey-summary')).toHaveLength(2)
    expect(screen.getByText('Ida')).toBeInTheDocument()
    expect(screen.getByText('Vuelta')).toBeInTheDocument()
    for (const value of ['08:00', '11:00', '23:40', '00:40', '17/02/2027', '18/02/2027']) expect(screen.getByText(value)).toBeInTheDocument()
    expect(screen.getByText('+1 día al llegar · fechas locales')).toBeInTheDocument()
    expect(screen.getAllByText('80,00 EUR')).toHaveLength(1)
    expect(screen.getByText(/Duración de vuelo total: 4 h 0 min/)).toHaveTextContent('Excluye estancia y transporte terrestre')
    // Local clocks differ by three hours, but the supplied journey duration is two.
    expect(within(container.querySelector('.journey-path')!).getByText('2 h 0 min')).toBeInTheDocument()
    expect(screen.getAllByText(/Europe\/Lisbon/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/UTC\+01:00/).length).toBeGreaterThan(0)
    expect(screen.getByText(offer.offerId)).toBeInTheDocument()
    expect(screen.getByText(offer.comparisonGroupId)).toBeInTheDocument()
  })

  it('no infiere cambios de día ni duración si falta la información acreditada', () => {
    const offer = offerFixture()
    offer.itinerary.durationSeconds = null
    offer.itinerary.journeys[0].durationSeconds = null
    offer.itinerary.journeys[0].segments[0].arrivalTime.localDateTime = null
    render(<FlightCard offer={offer} {...selection} />)
    expect(screen.getAllByText('Horario desconocido').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Duración desconocida').length).toBeGreaterThan(0)
    expect(screen.queryByText(/día.*al llegar/)).not.toBeInTheDocument()
  })

  it('calcula solo diferencias de calendario local, incluidos retrocesos y límites de mes', () => {
    const time = offerFixture().itinerary.journeys[0].segments[0].departureTime
    const a = { ...time, localDateTime: '2027-02-28T23:30:00' }
    const b = { ...time, localDateTime: '2027-03-01T00:30:00' }
    expect(localDayChange(a, b)).toBe(1)
    expect(localDayChange(b, a)).toBe(-1)
    expect(localDayChange(a, { ...a, offset: '+14:00', localDateTime: '2027-02-28T01:00:00' })).toBe(0)
    expect(localDayChange(a, { ...b, localDateTime: null })).toBeNull()
    expect(localDayChange(a, { ...b, localDateTime: '2027-02-30T10:00:00' })).toBeNull()
  })

  it('conserva cero, desconocido y moneda exacta, además de alcance, impuestos y caducidad', () => {
    const offer = offerFixture(1, '0.00', 'USD')
    offer.price.scope.coverage = 'OUTBOUND_ONLY'
    offer.price.freshness = 'EXPIRED'
    offer.price.taxes = 'UNKNOWN'
    const view = render(<FlightCard offer={offer} {...selection} />)
    expect(screen.getByText('0,00 USD')).toBeInTheDocument()
    expect(screen.getByText(/Solo ida · 1 adulto · Importe del grupo/)).toBeInTheDocument()
    expect(screen.getByText('Impuestos: Desconocido')).toBeInTheDocument()
    expect(screen.getAllByText('Caducado en el escenario simulado').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Desconocido; no implica gratuidad')).toHaveLength(2)
    view.rerender(<FlightCard offer={offerFixture(1, null)} {...selection} />)
    expect(screen.getByText('Precio desconocido')).toBeInTheDocument()
    expect(screen.queryByText('0,00 EUR')).not.toBeInTheDocument()
  })

  it('mantiene selección nativa por ID y permite quitar una oferta con el límite completo', async () => {
    const user = userEvent.setup()
    const offer = offerFixture()
    const onSelect = vi.fn()
    const view = render(<FlightCard offer={offer} {...selection} selectionFull onSelect={onSelect} />)
    const checkbox = screen.getByRole('checkbox', { name: 'Seleccionar oferta 00000001' })
    expect(checkbox).toHaveAttribute('id', `select-${offer.offerId}`)
    expect(checkbox).toBeDisabled()
    expect(checkbox).toHaveAccessibleDescription('Límite de 4: quita otra para seleccionar')
    view.rerender(<FlightCard offer={offer} selected selectionFull onSelect={onSelect} />)
    expect(checkbox).toBeChecked()
    expect(checkbox).toBeEnabled()
    expect(checkbox).toHaveAccessibleDescription('Seleccionada · Desmarca para quitar')
    checkbox.focus()
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledOnce()
  })

  it('separa las observaciones y no añade selección ni un itinerario ficticio', () => {
    const result = searchFixture([])
    result.observations = [{ observationId: 'cached', providerId: 'DEMO', dataOrigin: 'DEMO', origin: 'OPO', destination: 'MAD', tripType: 'ROUND_TRIP', outboundDate: '2027-02-10', returnDate: '2027-02-17', price: { ...offerFixture().price, evidenceKind: 'OBSERVED_CACHE', scope: { ...offerFixture().price.scope, coverage: 'OUTBOUND_ONLY' } }, warnings: [] }]
    result.observationCount = 1
    const { container } = render(<SearchResults result={result} selected={new Map()} busy={false} onSelect={vi.fn()} onPage={vi.fn()} />)
    const observation = container.querySelector<HTMLElement>('.observation-card')!
    expect(within(observation).getByText('Precio observado en caché', { selector: 'p' })).toBeInTheDocument()
    expect(within(observation).getByText(/^Solo ida/)).toBeInTheDocument()
    expect(within(observation).queryByRole('checkbox')).not.toBeInTheDocument()
    expect(observation.querySelector('.journey-timeline')).toBeNull()
    expect(screen.getByText(/No pueden seleccionarse ni prueban un viaje completo/)).toBeInTheDocument()
  })
})

describe('filtros explícitos y criterios aplicados', () => {
  function props() { return { query: queryFixture(), dataset: airportFixture().dataset, initial: emptyFilters(), sort: 'DEFAULT' as const, pageSize: 20, busy: false, onApply: vi.fn() } }

  it('mantiene pendientes los ocho campos y solo envía al aplicar, con orden y tamaño de página', async () => {
    const user = userEvent.setup()
    const initial = props()
    const view = render(<SearchFilters {...initial} />)
    await user.click(screen.getByRole('checkbox', { name: 'OPO' }))
    await user.click(screen.getByRole('checkbox', { name: 'D2' }))
    await user.selectOptions(screen.getByLabelText('Conexiones máximas'), '1')
    fireEvent.change(screen.getByLabelText('Duración máxima (minutos)'), { target: { value: '1' } })
    await user.selectOptions(screen.getByLabelText('Moneda del precio'), 'EUR')
    await user.type(screen.getByLabelText('Precio máximo'), '0.00')
    await user.selectOptions(screen.getByLabelText('Ordenar por'), 'DURATION_ASC')
    await user.selectOptions(screen.getByLabelText('Resultados por página'), '2')
    expect(initial.onApply).not.toHaveBeenCalled()
    expect(screen.getByText('Sin filtros adicionales.')).toBeInTheDocument()
    expect(screen.getByText('Orden predeterminado · 20 resultados por página.')).toBeInTheDocument()
    expect(screen.getByText(/Cambios pendientes\. Pulsa Aplicar filtros/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Aplicar filtros' }))
    const filters = { origins: ['OPO'], airlineCodes: ['D2'], maxConnections: 1, maxDurationMinutes: 1, currency: 'EUR', maxPrice: '0.00' }
    expect(initial.onApply).toHaveBeenCalledExactlyOnceWith(filters, 'DURATION_ASC', 2)
    view.rerender(<SearchFilters {...initial} initial={filters} sort="DURATION_ASC" pageSize={2} />)
    expect(screen.queryByText(/Cambios pendientes\. Pulsa Aplicar filtros/)).not.toBeInTheDocument()
    expect(screen.getByText(/Origen: OPO · Aerolíneas: D2 · Hasta 1 conexión · Hasta 1 minuto · Moneda: EUR, sin conversión · Precio máximo: 0,00 EUR\./)).toBeInTheDocument()
    expect(screen.getByText('Menor duración · 2 resultados por página.')).toBeInTheDocument()
  })

  it('no confunde envío con confirmación y restablece todos los criterios explícitamente', async () => {
    const user = userEvent.setup()
    const initial = props()
    const view = render(<SearchFilters {...initial} confirmed={false} busy />)
    expect(screen.getByText('Aplicando criterios…')).toBeInTheDocument()
    expect(screen.queryByText('Aplicados a estos resultados')).not.toBeInTheDocument()
    view.rerender(<SearchFilters {...initial} confirmed={false} />)
    expect(screen.getByText('Criterios enviados, sin resultados confirmados')).toBeInTheDocument()
    await user.selectOptions(screen.getByLabelText('Ordenar por'), 'CONNECTIONS_ASC')
    await user.click(screen.getByRole('button', { name: 'Restablecer filtros' }))
    expect(initial.onApply).toHaveBeenCalledExactlyOnceWith(emptyFilters(), 'DEFAULT', 20)
    expect(screen.getByLabelText('Ordenar por')).toHaveValue('DEFAULT')
    expect(screen.getByLabelText('Resultados por página')).toHaveValue('20')
  })

  it('mantiene validación y asociación del error sin aplicar precio sin moneda', async () => {
    const user = userEvent.setup()
    const initial = props()
    render(<SearchFilters {...initial} />)
    await user.type(screen.getByLabelText('Precio máximo'), '10.00')
    await user.click(screen.getByRole('button', { name: 'Aplicar filtros' }))
    expect(initial.onApply).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Precio máximo')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Precio máximo')).toHaveAccessibleDescription(/El precio máximo necesita una moneda/)
  })

  it('usa details nativo compacto y conserva resumen confirmado al plegar', async () => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })))
    const user = userEvent.setup()
    const { container } = render(<SearchFilters {...props()} />)
    const details = container.querySelector('details')!
    expect(details.open).toBe(false)
    expect(screen.getByText('Aplicados a estos resultados')).toBeVisible()
    const summary = container.querySelector('summary')!
    await user.click(summary)
    expect(details.open).toBe(true)
    expect(screen.getByRole('button', { name: 'Aplicar filtros' })).toBeVisible()
    await user.click(summary)
    expect(details.open).toBe(false)
    expect(screen.getByText('Sin filtros adicionales.')).toBeVisible()
  })
})
