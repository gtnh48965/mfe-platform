import type { FC } from 'react'

const Mock: FC<{ onTrace?: (e: string) => void }> = () => (
  <div data-testid="cart-remote">Корзина (mock)</div>
)
export default Mock
