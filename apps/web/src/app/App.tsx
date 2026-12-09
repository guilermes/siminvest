import { useState } from 'react'
import { Button } from '@/shared/ui/button'
import ApiStatus from './ApiStatus'

export default function App() {
  const [showScope, setShowScope] = useState(false)

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-5 py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">SimInvest</h1>
        <p className="text-muted-foreground">
          Simulador educacional de investimentos brasileiros.
        </p>
      </div>
      <div>
        <ApiStatus />
      </div>

      <Button
        type="button"
        aria-expanded={showScope}
        aria-controls="project-scope"
        onClick={() => setShowScope((visible) => !visible)}
      >
        {showScope ? 'Ocultar escopo' : 'Ver escopo do simulador'}
      </Button>

      <p id="project-scope" hidden={!showScope}>
        A primeira versão cobre renda fixa e juros compostos.
      </p>
    </main>
  )
}