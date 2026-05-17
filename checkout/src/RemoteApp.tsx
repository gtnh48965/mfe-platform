import { useState } from 'react'
import type { FormEvent } from 'react'
import { useCartStore } from '@mfe-practice/shared'
import './remote.css'

type Props = {
  onTrace?: (eventName: string) => void
}

export default function RemoteApp({ onTrace }: Props) {
  const items = useCartStore((s) => s.items)
  const total = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.price * item.qty, 0),
  )
  const clearCart = useCartStore((s) => s.clearCart)

  const [name, setName] = useState('')
  const [address, setAddress] = useState('')

  const submitOrder = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !address.trim()) return

    onTrace?.('checkout:completed')
    clearCart()
    setName('')
    setAddress('')
  }

  return (
    <section className="remote-card">
      <h3>Оформление заказа</h3>
      <p>Позиций: {items.length} | Сумма: {total} ₽</p>
      <form onSubmit={submitOrder}>
        <label>
          Получатель
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Иван Иванов" />
        </label>
        <label>
          Адрес
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Санкт-Петербург" />
        </label>
        <button type="submit">Подтвердить заказ</button>
      </form>
    </section>
  )
}
