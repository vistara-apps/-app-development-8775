import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Crown, Check, Star } from 'lucide-react'
import { usePaymentContext } from '@/hooks/usePaymentContext'

export function UpgradeModal({ open, onOpenChange }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const { createSession } = usePaymentContext()

  const handleUpgrade = async () => {
    try {
      setIsProcessing(true)
      await createSession()
      onOpenChange(false)
    } catch (error) {
      console.error('Payment failed:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const features = [
    'Save unlimited calculations',
    'Advanced risk analysis',
    'Real-time market data',
    'Portfolio tracking',
    'Custom alerts',
    'Priority support'
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-accent" />
            Upgrade to Pro
          </DialogTitle>
          <DialogDescription>
            Unlock advanced features and take your trading to the next level
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground">$9.99</div>
            <div className="text-sm text-muted-foreground">per month</div>
          </div>
          
          <div className="space-y-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-accent" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>
          
          <div className="flex items-center gap-2 p-3 bg-accent/10 rounded-lg">
            <Star className="w-4 h-4 text-accent" />
            <span className="text-sm text-accent font-medium">
              Join 1000+ traders already using LeverageLever Pro
            </span>
          </div>
        </div>

        <DialogFooter>
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)}
          >
            Maybe Later
          </Button>
          <Button 
            onClick={handleUpgrade}
            disabled={isProcessing}
            className="gap-2"
          >
            {isProcessing ? 'Processing...' : (
              <>
                <Crown className="w-4 h-4" />
                Upgrade Now
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}