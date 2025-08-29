import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  TrendingUp, 
  Shield, 
  Target, 
  DollarSign,
  Coins,
  AlertTriangle 
} from 'lucide-react'
import { useCalculatorStore } from '@/store/calculatorStore'
import { formatCurrency, formatNumber } from '@/lib/utils'

export function Results() {
  const {
    showResults,
    positionSize,
    notionalValue,
    requiredMargin,
    liquidationPrice,
    riskRewardRatio,
    maxLoss,
    maxProfit,
    positionType
  } = useCalculatorStore()

  if (!showResults) {
    return (
      <Card className="w-full">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center space-y-2">
            <Target className="w-12 h-12 text-muted-foreground mx-auto" />
            <h3 className="text-lg font-medium text-muted-foreground">
              Enter your trade parameters to see results
            </h3>
            <p className="text-sm text-muted-foreground">
              Fill in the calculator form and click "Calculate Position"
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const resultCards = [
    {
      title: 'Position Size',
      value: `${formatNumber(positionSize, 4)} units`,
      icon: Coins,
      description: 'Optimal number of units to trade'
    },
    {
      title: 'Notional Value',
      value: formatCurrency(notionalValue),
      icon: DollarSign,
      description: 'Total value of the position'
    },
    {
      title: 'Required Margin',
      value: formatCurrency(requiredMargin),
      icon: Shield,
      description: 'Initial margin required'
    },
    {
      title: 'Liquidation Price',
      value: formatCurrency(liquidationPrice),
      icon: AlertTriangle,
      description: 'Price at which position gets liquidated',
      className: 'text-destructive'
    },
    {
      title: 'Risk/Reward Ratio',
      value: riskRewardRatio > 0 ? `1:${formatNumber(riskRewardRatio, 2)}` : 'N/A',
      icon: TrendingUp,
      description: 'Risk to reward ratio',
      className: riskRewardRatio >= 2 ? 'text-accent' : riskRewardRatio >= 1 ? 'text-yellow-500' : 'text-destructive'
    },
    {
      title: 'Max Loss',
      value: formatCurrency(maxLoss),
      icon: Shield,
      description: 'Maximum potential loss',
      className: 'text-destructive'
    }
  ]

  // Add max profit card if target price is set
  if (maxProfit > 0) {
    resultCards.push({
      title: 'Max Profit',
      value: formatCurrency(maxProfit),
      icon: TrendingUp,
      description: 'Maximum potential profit',
      className: 'text-accent'
    })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5" />
          Calculation Results
          <span className={`text-sm px-2 py-1 rounded-full ${
            positionType === 'long' 
              ? 'bg-accent/20 text-accent' 
              : 'bg-destructive/20 text-destructive'
          }`}>
            {positionType.toUpperCase()}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resultCards.map((card, index) => {
            const Icon = card.icon
            return (
              <div 
                key={index}
                className="p-4 rounded-lg border border-border bg-card/50 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                  <h4 className="text-sm font-medium text-muted-foreground">
                    {card.title}
                  </h4>
                </div>
                <p className={`text-lg font-semibold ${card.className || 'text-foreground'}`}>
                  {card.value}
                </p>
                <p className="text-xs text-muted-foreground">
                  {card.description}
                </p>
              </div>
            )
          })}
        </div>
        
        {riskRewardRatio > 0 && (
          <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border">
            <h4 className="text-sm font-medium mb-2">Risk Assessment</h4>
            <div className="flex items-center gap-2">
              {riskRewardRatio >= 2 && (
                <div className="flex items-center gap-1 text-accent text-sm">
                  <TrendingUp className="w-3 h-3" />
                  Excellent risk/reward ratio
                </div>
              )}
              {riskRewardRatio >= 1 && riskRewardRatio < 2 && (
                <div className="flex items-center gap-1 text-yellow-500 text-sm">
                  <AlertTriangle className="w-3 h-3" />
                  Acceptable risk/reward ratio
                </div>
              )}
              {riskRewardRatio < 1 && (
                <div className="flex items-center gap-1 text-destructive text-sm">
                  <AlertTriangle className="w-3 h-3" />
                  Poor risk/reward ratio - consider adjusting targets
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}