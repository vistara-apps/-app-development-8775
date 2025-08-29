import React, { useState } from 'react'
import { Header } from '@/components/Header'
import { Calculator } from '@/components/Calculator'
import { Results } from '@/components/Results'
import { UpgradeModal } from '@/components/UpgradeModal'
import { TooltipProvider } from '@/components/ui/tooltip'

function App() {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        
        <main className="max-w-4xl mx-auto px-6 py-8">
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">
                Calculate Your Perfect Trade
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Enter your trade parameters below to calculate optimal position sizes, 
                liquidation prices, and risk/reward ratios for your crypto trades.
              </p>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <Calculator />
              <Results />
            </div>
            
            <div className="text-center">
              <button
                onClick={() => setShowUpgradeModal(true)}
                className="text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                Want to save your calculations? Upgrade to Pro →
              </button>
            </div>
          </div>
        </main>
        
        <UpgradeModal 
          open={showUpgradeModal} 
          onOpenChange={setShowUpgradeModal} 
        />
      </div>
    </TooltipProvider>
  )
}

export default App