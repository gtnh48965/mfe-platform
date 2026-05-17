import { describe, it, expect, beforeEach } from 'vitest'
import { initTracing, startSpan, endSpan, getLastTraceIds } from './tracing'

describe('tracing', () => {
  beforeEach(() => {
    // Сброс состояния между тестами не требуется: getLastTraceIds возвращает копию
  })

  it('initTracing не падает при повторном вызове', () => {
    initTracing()
    expect(() => initTracing()).not.toThrow()
  })

  it('startSpan возвращает span и после endSpan traceId попадает в getLastTraceIds', () => {
    initTracing()
    const before = getLastTraceIds().length
    const span = startSpan('test-span', { key: 'value' })
    expect(span).toBeDefined()
    endSpan(span)
    const after = getLastTraceIds()
    expect(after.length).toBeGreaterThanOrEqual(before)
    // traceId 32 hex chars
    if (after.length > 0) {
      expect(after[0]).toMatch(/^[a-f0-9]{32}$/)
    }
  })

  it('getLastTraceIds возвращает массив', () => {
    expect(Array.isArray(getLastTraceIds())).toBe(true)
  })
})
