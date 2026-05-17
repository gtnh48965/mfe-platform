import { trace, SpanStatusCode } from '@opentelemetry/api'
import { resourceFromAttributes } from '@opentelemetry/resources'
import { WebTracerProvider } from '@opentelemetry/sdk-trace-web'
import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-base'
import { ZoneContextManager } from '@opentelemetry/context-zone'
import type { Span } from '@opentelemetry/api'

const serviceName = 'mfe-shell'

/** Экспортер, сохраняющий последний traceId для отображения в UI */
const lastTraceIds: string[] = []
const maxStored = 10

const customExporter = {
  export(spans: Array<{ spanContext: () => { traceId: string } }>, resultCallback: (result: { code: number }) => void) {
    for (const span of spans) {
      const traceId = span.spanContext?.().traceId
      if (traceId) {
        lastTraceIds.unshift(traceId)
        if (lastTraceIds.length > maxStored) lastTraceIds.pop()
      }
    }
    resultCallback({ code: 0 })
  },
  shutdown: () => Promise.resolve(),
}

let initialized = false

export function initTracing(): void {
  if (initialized) return
  const provider = new WebTracerProvider({
    resource: resourceFromAttributes({ 'service.name': serviceName }),
    spanProcessors: [new BatchSpanProcessor(customExporter)],
  })
  provider.register({
    contextManager: new ZoneContextManager(),
  })
  initialized = true
}

export function startSpan(name: string, attributes?: Record<string, string>): Span | undefined {
  try {
    const tracer = trace.getTracer(serviceName, '1.0.0')
    const span = tracer.startSpan(name, { attributes })
    span.setStatus({ code: SpanStatusCode.OK })
    return span
  } catch {
    return undefined
  }
}

export function endSpan(span: Span | undefined): void {
  span?.end()
}

export function getLastTraceIds(): string[] {
  return [...lastTraceIds]
}

export function getTraceIdFromContext(): string | undefined {
  try {
    const span = trace.getActiveSpan()
    return span?.spanContext().traceId
  } catch {
    return undefined
  }
}
