import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from '../App'
import { airportFixture, jsonResponse } from './fixtures'

function renderHomepage() {
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    if (url.startsWith('/api/v1/demo/airports')) return jsonResponse(airportFixture())
    throw new Error('Homepage check must not search or contact another source')
  }))
  return render(<App />)
}

describe('página principal y búsqueda accesible', () => {
  it('mantiene identidad, navegación de tres destinos y búsqueda con nombre accesible', async () => {
    renderHomepage()
    expect(screen.getByRole('link', { name: 'Airwise, inicio' })).toHaveAttribute('href', '#contenido')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Más alternativas.Mejores decisiones.')
    const links = within(screen.getByRole('navigation', { name: 'Principal' })).getAllByRole('link')
    expect(links.map(link => link.getAttribute('href'))).toEqual(['#buscar', '#resultados', '#comparar'])
    expect(screen.getByText('Modo demo')).toBeInTheDocument()
    expect(screen.getByText('Demo con datos sintéticos.')).toBeInTheDocument()
    expect(screen.getByText(/Sin reservas ni disponibilidad real\. Precios y tiempos simulados/)).toHaveTextContent('reloj fijo del dataset')
    // jsdom/Testing Library does not map the native <search> landmark yet.
    const search = (await screen.findByRole('form', { name: 'Tu viaje, con más perspectiva.' })).closest('search')!
    expect(search).toHaveAttribute('aria-labelledby', 'search-title')
    expect(within(search).getByRole('form', { name: 'Tu viaje, con más perspectiva.' })).toBeInTheDocument()
  })

  it('conserva controles nativos, vuelta condicional y foco del resumen de validación', async () => {
    const user = userEvent.setup()
    renderHomepage()
    // jsdom/Testing Library does not map the native <search> landmark yet.
    const search = (await screen.findByRole('form', { name: 'Tu viaje, con más perspectiva.' })).closest('search')!
    expect(search).toHaveAttribute('aria-labelledby', 'search-title')
    const trip = within(search).getByRole('group', { name: 'Tipo de viaje' })
    expect(within(trip).getByRole('radio', { name: 'Solo ida' })).toBeChecked()
    expect(within(search).queryByLabelText(/^Fecha de vuelta/)).not.toBeInTheDocument()
    await user.click(within(trip).getByRole('radio', { name: 'Ida y vuelta' }))
    expect(within(search).getByLabelText(/^Fecha de vuelta/)).toHaveAttribute('type', 'date')
    expect(within(search).getByLabelText(/^Aeropuerto de destino/).tagName).toBe('SELECT')
    expect(within(search).getByRole('checkbox', { name: /^OPO/ })).toHaveAttribute('type', 'checkbox')
    await user.click(within(search).getByRole('button', { name: 'Buscar vuelos' }))
    const summary = within(search).getByText('Revisa la búsqueda').closest('[tabindex="-1"]')
    await waitFor(() => expect(summary).toHaveFocus())
    expect(within(search).getByRole('radio', { name: 'Ida y vuelta' })).toBeChecked()
  })
})
