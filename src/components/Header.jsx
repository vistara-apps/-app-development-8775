import React, { useState } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Calculator, Crown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePaymentContext } from '@/hooks/usePaymentContext'

export function Header() {
  const [isPaid, setIsPaid] = useState(false)
  const { createSession } = usePaymentContext()

  const handleUpgrade = async () => {
    try {
      await createSession()
      setIsPaid(true)
    } catch (error) {
      console.error('Payment failed:', error)
    }
  }

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
      <div className="max-w-4xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Calculator className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">LeverageLever</h1>
              <p className="text-sm text-muted-foreground">Calculate your crypto trades with precision and confidence</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {!isPaid && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleUpgrade}
                className="gap-2"
              >
                <Crown className="w-4 h-4" />
                Upgrade Pro
              </Button>
            )}
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  )
}