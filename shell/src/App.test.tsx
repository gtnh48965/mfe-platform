import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

// Мокаем удалённые модули (в тестах federation не загружает их)
vi.mock('catalog/RemoteApp', () => ({ default: () => <div data-testid="catalog-remote">Каталог (mock)</div> }))
vi.mock('cart/RemoteApp', () => ({ default: () => <div data-testid="cart-remote">Корзина (mock)</div> }))
vi.mock('checkout/RemoteApp', () => ({ default: () => <div data-testid="checkout-remote">Оформление (mock)</div> }))

vi.mock('./tracing', () => ({
  startSpan: vi.fn(() => undefined),
  endSpan: vi.fn(),
  getLastTraceIds: vi.fn(() => []),
}))

describe('Shell App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('рендерит заголовок, вкладки и панель событий', () => {
    render(<App />)
    expect(screen.getByText('Практический прототип микрофронтендов')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /каталог/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /корзина/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /оформление/i })).toBeInTheDocument()
    expect(screen.getByText('Последние события (trace точки)')).toBeInTheDocument()
  })

  it('по умолчанию показывает заголовок каталога', () => {
    render(<App />)
    expect(screen.getByText(/Микрофронтенд: Каталог/)).toBeInTheDocument()
  })

  it('переключение вкладок меняет заголовок', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /корзина/i }))
    expect(screen.getByText(/Микрофронтенд: Корзина/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /оформление/i }))
    expect(screen.getByText(/Микрофронтенд: Оформление/)).toBeInTheDocument()
  })

})
