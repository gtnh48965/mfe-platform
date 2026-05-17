declare module 'catalog/RemoteApp' {
  import { FC } from 'react'

  const Component: FC<{ onTrace?: (eventName: string) => void }>
  export default Component
}

declare module 'cart/RemoteApp' {
  import { FC } from 'react'

  const Component: FC<{ onTrace?: (eventName: string) => void }>
  export default Component
}

declare module 'checkout/RemoteApp' {
  import { FC } from 'react'

  const Component: FC<{ onTrace?: (eventName: string) => void }>
  export default Component
}
