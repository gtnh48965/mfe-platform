export type CartItem = {
  id: string
  name: string
  price: number
  qty: number
}

export type OrderPayload = {
  customer: string
  address: string
  total: number
}
