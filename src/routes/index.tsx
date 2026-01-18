import { createFileRoute, Link } from '@tanstack/react-router'
import { MortgageCalculator } from '@/components/MortgageCalculator'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex justify-end">
          <Link to="/sac">
            <Button variant="outline">
              Ir para Tabela SAC
            </Button>
          </Link>
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            Calculadora Price
          </h1>
          <p className="text-muted-foreground text-lg">
            Simule seu financiamento imobiliário com facilidade.
          </p>
        </div>
        <MortgageCalculator
          title="Simulador Price"
          description="Calcule as parcelas do seu imóvel pela Tabela Price."
          calculationType="price"
        />
      </div>
    </div>
  )
}
