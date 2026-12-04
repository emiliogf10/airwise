/// <reference types="node" />
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SearchForm } from '../components/SearchForm'
import { availableDemoScenarios, demoScenarios, exampleScenarioId } from '../lib/demoScenarios'
import { airportFixture } from './fixtures'

const corpus = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../../../backend/src/main/resources/demo/demo-v1.properties'), 'utf8')

async function openScenarios(user: ReturnType<typeof userEvent.setup>, states = false) {
  await user.click(screen.getByText('Explora Airwise'))
  if (states) await user.click(screen.getByText('Otros estados de la demo'))
}

describe('descubrimiento de escenarios demo', () => {
  it.each(demoScenarios)('prepara $id sin buscar y envía exactamente su consulta solo al pulsar Buscar', async scenario => {
    const user = userEvent.setup()
    const catalog = airportFixture()
    const onSearch = vi.fn()
    render(<SearchForm airports={catalog.items} dataset={catalog.dataset} busy={false} onSearch={onSearch} />)
    await openScenarios(user, scenario.kind === 'STATE')
    const load = screen.getByRole('button', { name: `Cargar escenario: ${scenario.title}` })
    await user.click(load)
    expect(onSearch).not.toHaveBeenCalled()
    expect(load).toHaveFocus()
    expect(screen.getByRole('radio', { name: scenario.query.tripType === 'ROUND_TRIP' ? 'Ida y vuelta' : 'Solo ida' })).toBeChecked()
    const origins = catalog.items.filter(airport => (screen.getByRole('checkbox', { name: new RegExp(`^${airport.code}`) }) as HTMLInputElement).checked).map(airport => airport.code)
    expect(origins.sort()).toEqual([...scenario.query.origins].sort())
    expect(screen.getByLabelText(/^Aeropuerto de destino/)).toHaveValue(scenario.query.destination)
    expect(screen.getByLabelText(/^Fecha de ida/)).toHaveValue(scenario.query.outboundDate)
    if (scenario.query.returnDate) expect(screen.getByLabelText(/^Fecha de vuelta/)).toHaveValue(scenario.query.returnDate)
    else expect(screen.queryByLabelText(/^Fecha de vuelta/)).not.toBeInTheDocument()
    expect(screen.getByText(/Escenario «.*» cargado en el formulario/)).toHaveAttribute('aria-live', 'polite')
    expect(screen.getByText('En el formulario')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Buscar vuelos' }))
    expect(onSearch).toHaveBeenCalledExactlyOnceWith(scenario.query)
    expect(screen.queryByText(/No se ha realizado ninguna búsqueda/)).not.toBeInTheDocument()
  })

  it('publica tres consultas distintas y separa los casos especiales de las opciones de exploración', async () => {
    const user = userEvent.setup(); const catalog = airportFixture()
    render(<SearchForm airports={catalog.items} dataset={catalog.dataset} busy={false} onSearch={vi.fn()} />)
    await openScenarios(user)
    const explorer = document.querySelector('#demo-scenarios')!
    const states = document.querySelector('#demo-scenario-states')!
    expect(explorer.querySelector(':scope > .demo-scenario-grid')?.children).toHaveLength(3)
    expect(states.querySelector('.demo-scenario-grid')?.children).toHaveLength(3)
    expect(new Set(demoScenarios.filter(item => item.kind === 'EXPLORE').map(item => JSON.stringify(item.query))).size).toBe(3)
    expect(within(states as HTMLElement).getByText(/no recomendaciones de viaje/)).toBeInTheDocument()
  })

  it('permite editar, retira la marca preparada y conserva validación sin envíos automáticos', async () => {
    const user = userEvent.setup(); const catalog = airportFixture(); const onSearch = vi.fn()
    render(<SearchForm airports={catalog.items} dataset={catalog.dataset} busy={false} onSearch={onSearch} />)
    await openScenarios(user)
    await user.click(screen.getByRole('button', { name: 'Cargar escenario: Empieza con un vuelo de ida' }))
    await user.selectOptions(screen.getByLabelText(/^Aeropuerto de destino/), 'OPO')
    expect(screen.queryByText('En el formulario')).not.toBeInTheDocument()
    expect(screen.queryByText(/Escenario «.*» cargado en el formulario/)).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Buscar vuelos' }))
    expect(screen.getByLabelText(/^Aeropuerto de destino/)).toHaveAttribute('aria-invalid', 'true')
    expect(onSearch).not.toHaveBeenCalled()
    await user.selectOptions(screen.getByLabelText(/^Aeropuerto de destino/), 'MAD')
    fireEvent.change(screen.getByLabelText(/^Fecha de ida/), { target: { value: '2027-02-12' } })
    await user.click(screen.getByRole('button', { name: 'Buscar vuelos' }))
    expect(onSearch).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ outboundDate: '2027-02-12' }))
  })

  it('reutiliza el preset central para Cargar ejemplo demo y para cambiar ida/vuelta sin fechas ocultas', async () => {
    const user = userEvent.setup(); const catalog = airportFixture(); const onSearch = vi.fn()
    render(<SearchForm airports={catalog.items} dataset={catalog.dataset} busy={false} onSearch={onSearch} />)
    await user.click(screen.getByRole('button', { name: 'Cargar ejemplo demo' }))
    expect(onSearch).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Buscar vuelos' }))
    expect(onSearch).toHaveBeenLastCalledWith(demoScenarios.find(item => item.id === exampleScenarioId)!.query)
    await openScenarios(user)
    await user.click(screen.getByRole('button', { name: 'Cargar escenario: Explora precios y conexiones' }))
    expect(screen.queryByLabelText(/^Fecha de vuelta/)).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Buscar vuelos' }))
    expect(onSearch).toHaveBeenLastCalledWith(expect.objectContaining({ tripType: 'ONE_WAY', returnDate: null }))
  })

  it('retira confirmación y marca del escenario cuando cambia manualmente de solo ida a ida y vuelta', async () => {
    const user = userEvent.setup(); const catalog = airportFixture(); const onSearch = vi.fn()
    render(<SearchForm airports={catalog.items} dataset={catalog.dataset} busy={false} onSearch={onSearch} />)
    await openScenarios(user)
    await user.click(screen.getByRole('button', { name: 'Cargar escenario: Empieza con un vuelo de ida' }))
    expect(screen.getByText('En el formulario')).toBeInTheDocument()
    expect(screen.getByText(/Escenario «Empieza.*No se ha realizado ninguna búsqueda/)).toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: 'Ida y vuelta' }))
    expect(screen.queryByText('En el formulario')).not.toBeInTheDocument()
    expect(screen.queryByText(/Escenario «.*» cargado en el formulario/)).not.toBeInTheDocument()
    expect(screen.getByLabelText(/^Fecha de vuelta/)).toHaveValue('')
    expect(onSearch).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Buscar vuelos' }))
    expect(screen.getByLabelText(/^Fecha de vuelta/)).toHaveAttribute('aria-invalid', 'true')
    expect(onSearch).not.toHaveBeenCalled()
  })

  it('carga mediante Enter y conserva foco, con una confirmación local sin un segundo role=status', async () => {
    const user = userEvent.setup(); const catalog = airportFixture(); const onSearch = vi.fn()
    render(<SearchForm airports={catalog.items} dataset={catalog.dataset} busy={false} onSearch={onSearch} />)
    await openScenarios(user)
    const button = screen.getByRole('button', { name: 'Cargar escenario: Empieza con un vuelo de ida' })
    button.focus(); await user.keyboard('[Enter]')
    expect(button).toHaveFocus()
    expect(screen.getByText(/Escenario «Empieza.*No se ha realizado ninguna búsqueda/)).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(onSearch).not.toHaveBeenCalled()
  })

  it('bloquea cargas durante búsqueda y tras retirada sin sustituir el contexto', async () => {
    const user = userEvent.setup(); const catalog = airportFixture(); const onSearch = vi.fn()
    const props = { airports: catalog.items, dataset: catalog.dataset, onSearch }
    const { rerender } = render(<SearchForm {...props} busy />)
    await openScenarios(user, true)
    for (const button of screen.getAllByRole('button', { name: /^Cargar/ })) expect(button).toBeDisabled()
    expect(onSearch).not.toHaveBeenCalled()
    rerender(<SearchForm {...props} busy={false} scenariosUnavailable />)
    expect(screen.getByText(/Reinicia el catálogo y la búsqueda antes/)).toBeInTheDocument()
    for (const button of screen.getAllByRole('button', { name: /^Cargar/ })) expect(button).toBeDisabled()
  })

  it('filtra por descriptor, reloj, capacidades, calendario y aeropuertos sin limitar el fan-out REST a1', () => {
    const { dataset, items } = airportFixture()
    expect(dataset.capabilities.maxOriginsPerCall).toBe(1)
    expect(availableDemoScenarios(dataset, items)).toHaveLength(6)
    for (const incompatible of [
      { ...dataset, datasetVersion: 'demo-v2' },
      { ...dataset, evaluationInstant: '2027-01-02T00:00:00Z' },
      { ...dataset, referenceDate: '2027-01-02' },
      { ...dataset, calendarEnd: '2027-02-09' },
      { ...dataset, capabilities: { ...dataset.capabilities, requiresNetwork: true } },
      { ...dataset, capabilities: { ...dataset.capabilities, requiresCredentials: true } },
    ]) expect(availableDemoScenarios(incompatible, items)).toHaveLength(0)
    expect(availableDemoScenarios(dataset, items.filter(airport => airport.code !== 'SCQ')).map(item => item.id)).toEqual(['first-flight', 'prices-and-connections', 'empty', 'failure'])
    expect(availableDemoScenarios({ ...dataset, calendarStart: '2027-02-12' }, items).map(item => item.id)).toEqual(['prices-and-connections', 'empty', 'failure'])
    expect(availableDemoScenarios({ ...dataset, capabilities: { ...dataset.capabilities, roundTrip: 'UNSUPPORTED' } }, items).every(item => item.query.tripType === 'ONE_WAY')).toBe(true)
  })

  it('no ofrece cargas conocidas si el catálogo es incompatible', () => {
    const catalog = airportFixture()
    render(<SearchForm airports={catalog.items} dataset={{ ...catalog.dataset, datasetVersion: 'demo-v2' }} busy={false} onSearch={vi.fn()} />)
    expect(screen.queryByRole('button', { name: /^Cargar/ })).not.toBeInTheDocument()
    expect(screen.getByText(/no corresponden a este catálogo/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Buscar vuelos' })).toBeEnabled()
  })

  it('contrasta cada consulta publicada con las claves del corpus backend vigente sin copiarlo ni modificarlo', () => {
    const properties = new Map(corpus.split(/\r?\n/).filter(line => line && !line.startsWith('#')).map(line => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1)]))
    const { dataset, items } = airportFixture()
    for (const key of ['datasetVersion', 'referenceDate', 'evaluationInstant', 'calendarStart', 'calendarEnd'] as const) expect(dataset[key]).toBe(properties.get(key))
    expect(items.map(item => item.code).sort()).toEqual(properties.get('airports')!.split(',').sort())
    for (const scenario of demoScenarios) {
      expect(scenario.corpusKeys).toHaveLength(scenario.query.origins.length)
      const observedOrigins: string[] = []
      for (const key of scenario.corpusKeys) {
        expect(properties.get('scenarios')!.split(',')).toContain(key)
        const [tripType, outboundDate, returnDate, origin, destination, required, completed, issue, records] = properties.get(`scenario.${key}`)!.split('|')
        expect({ tripType, outboundDate, returnDate: returnDate || null, destination }).toEqual({ tripType: scenario.query.tripType, outboundDate: scenario.query.outboundDate, returnDate: scenario.query.returnDate, destination: scenario.query.destination })
        observedOrigins.push(origin)
        expect(required).toBe('1')
        expect(['0', '1']).toContain(completed)
        if (completed === '0') expect(issue).not.toBe('')
        for (const record of records ? records.split(',') : []) expect(['OFFER', 'OBSERVATION']).toContain(properties.get(`record.${record}.kind`))
      }
      expect(observedOrigins.sort()).toEqual([...scenario.query.origins].sort())
    }
  })
})
