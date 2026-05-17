import { useCartStore } from '@mfe-practice/shared'
import './remote.css'

const products = [
  { id: 'p1', name: 'Шлюз наблюдаемости', price: 1200 },
  { id: 'p2', name: 'SDK трассировки', price: 890 },
  { id: 'p3', name: 'UI-kit микрофронтендов', price: 640 },
]

type Props = {
  onTrace?: (eventName: string) => void
}

export default function RemoteApp({ onTrace }: Props) {
  const addItem = useCartStore((s) => s.addItem)

  const addToCart = (product: (typeof products)[number]) => {
    addItem(product)
    onTrace?.(`catalog:item-added (${product.name})`)
  }

  return (
    <section className="remote-card">
      <h3>Каталог</h3>
      <p>Модуль добавляет товар в общий store корзины.</p>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <span>
              {product.name} — {product.price} ₽
            </span>
            <button onClick={() => addToCart(product)}>Добавить</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
