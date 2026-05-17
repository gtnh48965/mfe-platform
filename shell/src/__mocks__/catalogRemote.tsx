import type { FC } from 'react'

const Mock: FC<{ onTrace?: (e: string) => void }> = () => (
  <div data-testid="catalog-remote">Каталог (mock)</div>
)
export default Mock
