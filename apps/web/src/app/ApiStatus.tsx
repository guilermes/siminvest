import { useEffect, useState } from 'react'

const messages = {
  checking: 'Verificando conexão com a API…',
  online: 'API conectada',
  unavailable: 'API indisponível',
} as const

type ConnectionStatus = keyof typeof messages

export default function ApiStatus() {
  const [status, setStatus] = useState<ConnectionStatus>('checking')

  useEffect(() => {
    const controller = new AbortController()

    async function checkApi() {
      try {
        const response = await fetch('/api/v1/health', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Unexpected HTTP status: ${response.status}`)
        }

        const body: unknown = await response.json()
        if (
          typeof body !== 'object' ||
          body === null ||
          !('status' in body) ||
          body.status !== 'UP'
        ) {
          throw new Error('Unexpected health response')
        }

        if (!controller.signal.aborted) setStatus('online')
      } catch {
        if (!controller.signal.aborted) setStatus('unavailable')
      }
    }

    void checkApi()
    return () => controller.abort()
  }, [])

  return (
    <p role="status" className="text-sm text-muted-foreground">
      {messages[status]}
    </p>
  )
}