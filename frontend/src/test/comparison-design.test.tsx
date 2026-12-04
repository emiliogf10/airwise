import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { ComparisonResponse } from '../api/types'
import { ComparisonPanel } from '../components/ComparisonPanel'
import { airportFixture, comparisonFixture, offerFixture, offerId, searchFixture } from './fixtures'

function props(result: ComparisonResponse | null = null) {
  return { selected: [offerFixture(1), offerFixture(2)], context: searchFixture().context, dataset: airportFixture().dataset,
    result, busy: false, onCompare: vi.fn(), onRemove: vi.fn(), onInvalidate: vi.fn() }
}

describe('comparador reconocible y respuesta del servidor', () => {
  it('distingue cuatro alternativas de la misma ruta y conserva las referencias y eliminación por teclado', async () => {
    const user = userEvent.setup()
    const initial = props()
    initial.selected = [1, 2, 3, 4].map(index => offerFixture(index, index === 4 ? null : `${index * 10}.00`))
    initial.selected[1].itinerary.journeys[0].segments[0].departureTime.localDateTime = '2027-02-11T08:00:00'
    initial.selected[2].itinerary.durationSeconds = null
    const { container } = render(<ComparisonPanel {...initial} />)
    const selected = container.querySelectorAll<HTMLElement>('.selected-offer')
    expect(selected).toHaveLength(4)
    expect(within(selected[0]).getByText('Solo ida · 10/02/2027')).toBeVisible()
    expect(within(selected[1]).getByText('Solo ida · 11/02/2027')).toBeVisible()
    expect(within(selected[2]).getByText(/Duración desconocida · 0 conexiones/)).toBeVisible()
    expect(within(selected[3]).getByText('Precio desconocido')).toBeVisible()
    const remove = within(selected[1]).getByRole('button', { name: 'Quitar oferta 00000002' })
    remove.focus(); await user.keyboard('{Enter}')
    expect(initial.onRemove).toHaveBeenCalledExactlyOnceWith(offerId(2))
    expect(initial.onCompare).not.toHaveBeenCalled()
    const summary = screen.getByText('Referencias de las alternativas seleccionadas')
    await user.click(summary)
    expect(screen.getByText(offerId(4))).toBeVisible()
  })

  it('presenta fechas de ida/vuelta y un importe único sin dividirlo por trayecto', () => {
    const initial = props()
    const offer = initial.selected[0]
    offer.itinerary.tripType = 'ROUND_TRIP'
    const inbound = structuredClone(offer.itinerary.journeys[0])
    inbound.direction = 'INBOUND'
    inbound.segments[0].departureTime.localDateTime = '2027-02-17T18:00:00'
    offer.itinerary.journeys.push(inbound)
    const { container } = render(<ComparisonPanel {...initial} />)
    const selected = container.querySelector<HTMLElement>('.selected-offer')!
    expect(within(selected).getByText('Ida y vuelta · Ida 10/02/2027 · Vuelta 17/02/2027')).toBeVisible()
    expect(within(selected).getAllByText('80,00 EUR')).toHaveLength(1)
  })

  it('muestra el criterio respondido aunque el borrador tenga otro valor', () => {
    const response = comparisonFixture()
    response.primary = 'FLIGHT_DURATION'
    const { container } = render(<ComparisonPanel {...props(response)} />)
    expect(screen.getByLabelText('Criterio de comparación')).toHaveValue('FLIGHT_PRICE')
    expect(screen.getByRole('heading', { name: 'Criterio utilizado: Duración de vuelo' })).toBeVisible()
    expect(container.querySelector('.comparison-metrics .is-primary dt')).toHaveTextContent('Duración de vuelo')
    expect(screen.getByText('Última respuesta válida: Duración de vuelo.')).toBeVisible()
  })

  it('invalida la respuesta al editar y solo solicita otra comparación al enviar', async () => {
    const user = userEvent.setup()
    const initial = props(comparisonFixture())
    const view = render(<ComparisonPanel {...initial} />)
    await user.selectOptions(screen.getByLabelText('Criterio de comparación'), 'CONNECTIONS')
    expect(screen.queryByRole('heading', { name: /^Criterio utilizado:/ })).not.toBeInTheDocument()
    expect(screen.getByText(/Cambios pendientes\. Pulsa Comparar selección/)).toBeVisible()
    expect(initial.onInvalidate).toHaveBeenCalledOnce()
    expect(initial.onCompare).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Comparar selección' }))
    expect(initial.onCompare).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ primary: 'CONNECTIONS', requiredComponents: [], groundEstimates: [] }))
    const next = structuredClone(initial.result!)
    next.primary = 'CONNECTIONS'
    view.rerender(<ComparisonPanel {...initial} result={next} />)
    expect(screen.getByRole('heading', { name: 'Criterio utilizado: Número de conexiones' })).toBeVisible()
  })

  it('hace descubrible el modo terrestre sin petición ni importes predeterminados y enfoca su primer control', async () => {
    const user = userEvent.setup()
    const initial = props()
    render(<ComparisonPanel {...initial} />)
    await user.click(screen.getByRole('button', { name: 'Añadir estimaciones de traslado' }))
    expect(screen.getByLabelText('Criterio de comparación')).toHaveValue('KNOWN_SUBTOTAL')
    const component = screen.getByRole('checkbox', { name: 'Traslado al aeropuerto de ida' })
    await waitFor(() => expect(component).toHaveFocus())
    expect(component).not.toBeChecked()
    expect(initial.onCompare).not.toHaveBeenCalled()
    await user.click(component)
    expect(screen.getByRole('textbox', { name: 'Traslado al aeropuerto de ida · 00000001' })).toBeVisible()
    expect(screen.getByRole('combobox', { name: 'Moneda · Traslado al aeropuerto de ida · 00000001' })).toBeVisible()
    for (const input of screen.getAllByRole('textbox')) expect(input).toHaveValue('')
  })

  it('asocia el error de importe solo a la estimación inválida y conserva válida la otra', async () => {
    const user = userEvent.setup()
    const initial = props()
    render(<ComparisonPanel {...initial} />)
    await user.selectOptions(screen.getByLabelText('Criterio de comparación'), 'KNOWN_SUBTOTAL')
    await user.click(screen.getByRole('checkbox', { name: 'Traslado al aeropuerto de ida' }))
    const valid = screen.getByLabelText('Traslado al aeropuerto de ida · 00000001')
    const invalid = screen.getByLabelText('Traslado al aeropuerto de ida · 00000002')
    await user.type(valid, '12.30'); await user.type(invalid, '1e2')
    await user.click(screen.getByRole('button', { name: 'Comparar selección' }))
    expect(valid).toHaveAttribute('aria-invalid', 'false')
    expect(invalid).toHaveAttribute('aria-invalid', 'true')
    expect(valid).not.toHaveAccessibleDescription(/Cada estimación debe ser/)
    expect(invalid).toHaveAccessibleDescription(/Cada estimación debe ser/)
    await waitFor(() => expect(screen.getByText(/Cada estimación debe ser/)).toHaveFocus())
    expect(initial.onCompare).not.toHaveBeenCalled()
  })

  it('distingue los errores de importe y moneda en sus respectivos controles', async () => {
    const user = userEvent.setup()
    const initial = props()
    const { container } = render(<ComparisonPanel {...initial} />)
    await user.selectOptions(screen.getByLabelText('Criterio de comparación'), 'KNOWN_SUBTOTAL')
    await user.click(screen.getByRole('checkbox', { name: 'Traslado al aeropuerto de ida' }))
    const amount = screen.getByLabelText('Traslado al aeropuerto de ida · 00000001')
    const otherAmount = screen.getByLabelText('Traslado al aeropuerto de ida · 00000002')
    const currency = screen.getByLabelText('Moneda · Traslado al aeropuerto de ida · 00000002')
    await user.type(amount, '-1'); await user.type(otherAmount, '10.00')
    await user.selectOptions(currency, 'USD')
    await user.click(screen.getByRole('button', { name: 'Comparar selección' }))
    expect(amount).toHaveAccessibleDescription(/Cada estimación debe ser/)
    expect(currency).toHaveAccessibleDescription(/La estimación debe usar la misma moneda/)
    expect(otherAmount).toHaveAttribute('aria-invalid', 'false')
    await waitFor(() => expect(container.querySelector('#comparison-validation')).toHaveFocus())
    expect(initial.onCompare).not.toHaveBeenCalled()
  })

  it('respeta empates y orden recibido, sin clasificar de nuevo por ID o precio', () => {
    const response = comparisonFixture()
    for (const row of response.groups[0].rows) { row.rank = 1; row.reasons = ['TIE']; row.flightPrice = { amount: '80.00', currency: 'EUR' } }
    response.groups[0].rows.reverse()
    response.groups[0].recommendationIds = [offerId(1), offerId(2)]
    const { container } = render(<ComparisonPanel {...props(response)} />)
    expect([...container.querySelectorAll('.comparison-row')].map(row => row.getAttribute('data-offer-id'))).toEqual([offerId(2), offerId(1)])
    expect(screen.getAllByText('Recomendada entre las alternativas evaluables de este grupo')).toHaveLength(2)
    expect(screen.getAllByText('Empate')).toHaveLength(2)
    expect(screen.getAllByText('#1')).toHaveLength(2)
  })

  it('mantiene un líder recomendado en ranking parcial y un grupo no comparable monetariamente por duración', () => {
    const response = comparisonFixture(['EUR', 'EUR', 'EUR'])
    response.primary = 'FLIGHT_DURATION'
    const group = response.groups[0]
    group.rankingComplete = false
    group.priceGroup.monetarilyComparable = false
    group.priceGroup.currency = null
    group.priceGroup.reasons = ['PRICE_UNKNOWN']
    for (const [index, row] of group.rows.entries()) {
      row.flightPrice = null; row.durationSeconds = index === 0 ? 7200 : 10800; row.rank = index === 0 ? 1 : 2
      row.reasons = index === 0 ? [] : ['TIE_UNRESOLVED']
    }
    const initial = props(response)
    initial.selected = [1, 2, 3].map(index => offerFixture(index, null))
    render(<ComparisonPanel {...initial} />)
    expect(screen.getByText('Recomendada entre las alternativas evaluables de este grupo')).toBeVisible()
    expect(screen.getByText(/Clasificación parcial/)).toBeVisible()
    expect(screen.getAllByText('Empate sin resolver por datos desconocidos')).toHaveLength(2)
    expect(screen.queryByText(/El servidor no indica una recomendación/)).not.toBeInTheDocument()
  })

  it('conserva monedas, cero e importes largos en grupos separados', () => {
    const response = comparisonFixture(['EUR', 'USD'])
    response.groups[0].rows[0].flightPrice = { amount: '0.00', currency: 'EUR' }
    response.groups[1].rows[0].flightPrice = { amount: '999999999.99', currency: 'USD' }
    const initial = props(response)
    initial.selected = [offerFixture(1, '0.00'), offerFixture(2, '999999999.99', 'USD')]
    const { container } = render(<ComparisonPanel {...initial} />)
    const groups = container.querySelectorAll<HTMLElement>('.comparison-group')
    expect(groups).toHaveLength(2)
    expect(within(groups[0]).getByText('0,00 EUR')).toBeVisible()
    expect(within(groups[1]).getByText('999.999.999,99 USD')).toBeVisible()
    expect(screen.queryByText(/^Recomendada entre/)).not.toBeInTheDocument()
  })

  it('un subtotal conocido caducado permanece visible pero sin clasificación ni recomendación', () => {
    const response = comparisonFixture()
    response.primary = 'KNOWN_SUBTOTAL'; response.requiredComponents = ['ORIGIN_GROUND_OUTBOUND']
    response.groups[0].recommendationIds = []; response.groups[0].rankingComplete = false
    response.groups[0].rows[0] = { ...response.groups[0].rows[0], knownSubtotal: { amount: '140.00', currency: 'EUR' }, primaryKnown: true, rank: null, reasons: ['EXPIRED_DATA'] }
    const { container } = render(<ComparisonPanel {...props(response)} />)
    const first = container.querySelector<HTMLElement>('.comparison-row')!
    expect(within(first).getByText('140,00 EUR')).toBeVisible()
    expect(within(first).getByText('Sin clasificar')).toBeVisible()
    expect(within(first).getByText('Datos caducados en el escenario')).toBeVisible()
    expect(within(first).queryByText('El valor del criterio principal es desconocido.')).not.toBeInTheDocument()
    expect(within(first).queryByText(/^Recomendada entre/)).not.toBeInTheDocument()
  })

  it('desactiva controles y oculta una respuesta previa durante una operación pendiente', () => {
    const { container } = render(<ComparisonPanel {...props(comparisonFixture())} busy />)
    expect(screen.getByText('Operación en curso. Espera para actualizar la comparación.')).toBeVisible()
    expect(screen.getByLabelText('Criterio de comparación')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Comparando…' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Quitar oferta 00000001' })).toBeDisabled()
    expect(container.querySelector('.comparison-results')).toBeNull()
  })
})
