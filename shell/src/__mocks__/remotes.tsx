import type { FC } from 'react'

export const MockCatalog: FC<{ onTrace?: (e: string) => void }> = () => (
  <div data-testid="catalog-remote">Каталог (mock)</div>
)
export const MockCart: FC<{ onTrace?: (e: string) => void }> = () => (
  <div data-testid="cart-remote">Корзина (mock)</div>
)
export const MockCheckout: FC<{ onTrace?: (e: string) => void }> = () => (
  <div data-testid="checkout-remote">Оформление (mock)</div>
)
