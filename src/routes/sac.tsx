import { createFileRoute, Link } from '@tanstack/react-router'
import { MortgageCalculator } from '@/components/MortgageCalculator'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/sac')({
  component: SACCalculator,
})

function SACCalculator() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <Link to="/">
            <Button variant="outline">
              Voltar para Tabela Price
            </Button>
          </Link>
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            Calculadora SAC
          </h1>
          <p className="text-muted-foreground text-lg">
            Simule seu financiamento imobiliário pela Tabela SAC (Amortização Constante).
          </p>
        </div>
        <MortgageCalculator
          title="Simulador SAC"
          description="Calcule as parcelas do seu imóvel pela Tabela SAC (amortização constante)."
          calculationType="sac"
        />
      </div>
    </div>
  )
}
