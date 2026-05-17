import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useCartStore } from '@mfe-practice/shared'
import RemoteApp from './RemoteApp'

describe('Checkout RemoteApp', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart()
  })

  it('рендерит форму оформления', () => {
    render(<RemoteApp />)
    expect(screen.getByText('Оформление заказа')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Иван Иванов')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Санкт-Петербург')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /подтвердить заказ/i })).toBeInTheDocument()
  })

  it('при товарах в store показывает сумму', () => {
    useCartStore.getState().addItem({ id: 'p1', name: 'Товар', price: 500 })
    useCartStore.getState().addItem({ id: 'p1', name: 'Товар', price: 500 })

    render(<RemoteApp />)
    expect(screen.getByText(/1000 ₽/)).toBeInTheDocument()
  })

  it('при отправке формы вызывает onTrace и очищает корзину', async () => {
    const onTrace = vi.fn()
    useCartStore.getState().addItem({ id: 'p1', name: 'Товар', price: 500 })

    render(<RemoteApp onTrace={onTrace} />)

    await userEvent.type(screen.getByPlaceholderText('Иван Иванов'), 'Иван')
    await userEvent.type(screen.getByPlaceholderText('Санкт-Петербург'), 'СПб')
    await userEvent.click(screen.getByRole('button', { name: /подтвердить заказ/i }))

    expect(onTrace).toHaveBeenCalledWith('checkout:completed')
    expect(useCartStore.getState().items).toHaveLength(0)
  })
})
