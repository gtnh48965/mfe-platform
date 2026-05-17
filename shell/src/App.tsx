import { lazy, Suspense, useMemo, useState } from 'react'
import { startSpan, endSpan, getLastTraceIds } from './tracing'
import './App.css'

const CatalogRemote = lazy(() => import('catalog/RemoteApp'))
const CartRemote = lazy(() => import('cart/RemoteApp'))
const CheckoutRemote = lazy(() => import('checkout/RemoteApp'))

type TabKey = 'catalog' | 'cart' | 'checkout'

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('catalog')
  const [traceEvents, setTraceEvents] = useState<string[]>([])
  const [traceIds, setTraceIds] = useState<string[]>([])

  const headerText = useMemo(() => {
    if (activeTab === 'catalog') return 'Микрофронтенд: Каталог'
    if (activeTab === 'cart') return 'Микрофронтенд: Корзина'
    return 'Микрофронтенд: Оформление'
  }, [activeTab])

  const pushTrace = (eventName: string) => {
    const span = startSpan(eventName, { 'mfe.event': eventName })
    setTraceEvents((prev) => [`${new Date().toLocaleTimeString()} — ${eventName}`, ...prev].slice(0, 8))
    setTraceIds(getLastTraceIds().slice(0, 5))
    endSpan(span)
  }

  const renderModule = () => {
    if (activeTab === 'catalog') return <CatalogRemote onTrace={pushTrace} />
    if (activeTab === 'cart') return <CartRemote onTrace={pushTrace} />
    return <CheckoutRemote onTrace={pushTrace} />
  }

  return (
    <main className="shell-layout">
      <header className="shell-header">
        <h1>Практический прототип микрофронтендов</h1>
        <p>{headerText}</p>
      </header>

      <nav className="tabs">
        <button className={activeTab === 'catalog' ? 'active' : ''} onClick={() => setActiveTab('catalog')}>
          Каталог
        </button>
        <button className={activeTab === 'cart' ? 'active' : ''} onClick={() => setActiveTab('cart')}>
          Корзина
        </button>
        <button className={activeTab === 'checkout' ? 'active' : ''} onClick={() => setActiveTab('checkout')}>
          Оформление
        </button>
      </nav>

      <section className="module-container">
        <Suspense fallback={<p>Загрузка удалённого модуля...</p>}>{renderModule()}</Suspense>
      </section>

      <section className="trace-panel">
        <h2>Последние события (trace точки)</h2>
        {traceIds.length > 0 && (
          <p className="trace-ids">Trace ID: {traceIds[0].slice(0, 16)}…</p>
        )}
        {traceEvents.length === 0 ? (
          <p>События появятся после взаимодействия с модулями.</p>
        ) : (
          <ul>
            {traceEvents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
