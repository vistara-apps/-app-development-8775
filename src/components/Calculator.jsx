import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Calculator as CalculatorIcon, RotateCcw } from 'lucide-react'
import { NumericInput } from './NumericInput'
import { InputSlider } from './InputSlider'
import { PositionToggle } from './PositionToggle'
import { useCalculatorStore } from '@/store/calculatorStore'
import { 
  calculatePositionSize, 
  calculateLiquidationPrice, 
  calculateRiskRewardRatio,
  calculateNotionalValue,
  calculateRequiredMargin
} from '@/lib/calculations'

export function Calculator() {
  const {
    entryPrice,
    stopLossPrice,
    targetPrice,
    accountBalance,
    riskPercentage,
    leverage,
    positionType,
    isCalculating,
    setEntryPrice,
    setStopLossPrice,
    setTargetPrice,
    setAccountBalance,
    setRiskPercentage,
    setLeverage,
    setPositionType,
    updateResults,
    setCalculating,
    reset
  } = useCalculatorStore()

  const handleCalculate = () => {
    if (!entryPrice || !stopLossPrice || !accountBalance) {
      return
    }

    setCalculating(true)

    // Simulate calculation delay
    setTimeout(() => {
      const entryPriceNum = parseFloat(entryPrice)
      const stopLossPriceNum = parseFloat(stopLossPrice)
      const targetPriceNum = parseFloat(targetPrice) || 0
      const accountBalanceNum = parseFloat(accountBalance)

      // Calculate position size based on risk
      const positionSize = calculatePositionSize(
        accountBalanceNum, 
        riskPercentage, 
        entryPriceNum, 
        stopLossPriceNum
      )

      // Calculate other metrics
      const notionalValue = calculateNotionalValue(positionSize, entryPriceNum)
      const requiredMargin = calculateRequiredMargin(notionalValue, leverage)
      const liquidationPrice = calculateLiquidationPrice(
        entryPriceNum, 
        leverage, 
        positionType === 'long'
      )
      const riskRewardRatio = calculateRiskRewardRatio(
        entryPriceNum, 
        stopLossPriceNum, 
        targetPriceNum
      )

      const maxLoss = Math.abs(entryPriceNum - stopLossPriceNum) * positionSize
      const maxProfit = targetPriceNum ? Math.abs(targetPriceNum - entryPriceNum) * positionSize : 0

      updateResults({
        positionSize,
        notionalValue,
        requiredMargin,
        liquidationPrice,
        riskRewardRatio,
        maxLoss,
        maxProfit
      })
    }, 500)
  }

  const isFormValid = entryPrice && stopLossPrice && accountBalance

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalculatorIcon className="w-5 h-5" />
          Trading Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <NumericInput
            label="Entry Price"
            value={entryPrice}
            onChange={setEntryPrice}
            placeholder="0.00"
            unit="USD"
          />
          
          <NumericInput
            label="Stop Loss Price"
            value={stopLossPrice}
            onChange={setStopLossPrice}
            placeholder="0.00"
            unit="USD"
          />
          
          <NumericInput
            label="Target Price (Optional)"
            value={targetPrice}
            onChange={setTargetPrice}
            placeholder="0.00"
            unit="USD"
          />
          
          <NumericInput
            label="Account Balance"
            value={accountBalance}
            onChange={setAccountBalance}
            placeholder="0.00"
            unit="USD"
          />
        </div>

        <div className="space-y-4">
          <div>
            <Label className="mb-3 block">Position Type</Label>
            <PositionToggle value={positionType} onChange={setPositionType} />
          </div>
          
          <InputSlider
            label="Risk per Trade"
            value={riskPercentage}
            onChange={setRiskPercentage}
            min={0.5}
            max={10}
            step={0.1}
            unit="%"
          />
          
          <InputSlider
            label="Leverage"
            value={leverage}
            onChange={setLeverage}
            min={1}
            max={100}
            step={1}
            unit="x"
          />
        </div>

        <div className="flex gap-3">
          <Button 
            onClick={handleCalculate}
            disabled={!isFormValid || isCalculating}
            className="flex-1"
          >
            {isCalculating ? 'Calculating...' : 'Calculate Position'}
          </Button>
          
          <Button 
            variant="outline" 
            onClick={reset}
            size="icon"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}