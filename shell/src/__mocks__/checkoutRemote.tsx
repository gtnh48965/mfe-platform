import type { FC } from 'react'

const Mock: FC<{ onTrace?: (e: string) => void }> = () => (
  <div data-testid="checkout-remote">Оформление (mock)</div>
)
export default Mock
