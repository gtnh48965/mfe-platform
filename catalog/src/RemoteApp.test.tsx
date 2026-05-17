import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useCartStore } from '@mfe-practice/shared'
import RemoteApp from './RemoteApp'

describe('Catalog RemoteApp', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart()
  })

  it('рендерит список товаров', () => {
    render(<RemoteApp />)
    expect(screen.getByText('Каталог')).toBeInTheDocument()
    expect(screen.getByText((c) => c.includes('Шлюз наблюдаемости'))).toBeInTheDocument()
    expect(screen.getByText((c) => c.includes('SDK трассировки'))).toBeInTheDocument()
    expect(screen.getByText((c) => c.includes('UI-kit микрофронтендов'))).toBeInTheDocument()
  })

  it('при клике «Добавить» добавляет товар в store и вызывает onTrace', async () => {
    const onTrace = vi.fn()
    render(<RemoteApp onTrace={onTrace} />)
    const addButtons = screen.getAllByRole('button', { name: /добавить/i })
    await userEvent.click(addButtons[0])

    expect(useCartStore.getState().items).toHaveLength(1)
    expect(useCartStore.getState().items[0]).toEqual({
      id: 'p1',
      name: 'Шлюз наблюдаемости',
      price: 1200,
      qty: 1,
    })
    expect(onTrace).toHaveBeenCalledWith('catalog:item-added (Шлюз наблюдаемости)')
  })
})
