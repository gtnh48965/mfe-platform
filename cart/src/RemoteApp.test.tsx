import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useCartStore } from '@mfe-practice/shared'
import RemoteApp from './RemoteApp'

describe('Cart RemoteApp', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart()
  })

  it('в пустом состоянии показывает сообщение', () => {
    render(<RemoteApp />)
    expect(screen.getByText(/Пока пусто/)).toBeInTheDocument()
  })

  it('после добавления в store отображает товар в корзине', async () => {
    render(<RemoteApp />)
    await act(() => {
      useCartStore.getState().addItem({ id: 'p1', name: 'Товар', price: 100 })
    })

    expect(await screen.findByText('Товар × 1')).toBeInTheDocument()
    expect(screen.getByText('100 ₽')).toBeInTheDocument()
  })

  it('при клике «Перейти к оформлению» вызывает onTrace', async () => {
    const onTrace = vi.fn()
    useCartStore.getState().addItem({ id: 'p1', name: 'Товар', price: 100 })

    render(<RemoteApp onTrace={onTrace} />)
    const proceedBtn = await screen.findByRole('button', { name: /перейти к оформлению/i })
    await userEvent.click(proceedBtn)

    expect(onTrace).toHaveBeenCalledWith('cart:proceed-to-checkout')
  })
})
