import { createFileRoute } from '@tanstack/react-router'
import { MortgageCalculator } from '@/components/MortgageCalculator'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            Calculadora Price
          </h1>
          <p className="text-muted-foreground text-lg">
            Simule seu financiamento imobiliário com facilidade.
          </p>
        </div>
        <MortgageCalculator />
      </div>
    </div>
  )
}
