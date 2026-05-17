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

  const proceed = () => {
    onTrace?.('cart:proceed-to-checkout')
  }

  return (
    <section className="remote-card">
      <h3>Корзина</h3>
      {items.length === 0 ? (
        <p>Пока пусто. Добавьте товары в модуле «Каталог».</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.name} × {item.qty}
                </span>
                <strong>{item.price * item.qty} ₽</strong>
              </li>
            ))}
          </ul>
          <p className="total">Итог: {total} ₽</p>
          <button onClick={proceed}>Перейти к оформлению</button>
        </>
      )}
    </section>
  )
}
