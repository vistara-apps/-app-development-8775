import { create } from 'zustand'

export const useCalculatorStore = create((set, get) => ({
  // Form inputs
  entryPrice: '',
  stopLossPrice: '',
  targetPrice: '',
  accountBalance: '',
  riskPercentage: 2,
  leverage: 10,
  positionType: 'long',
  
  // Calculated results
  positionSize: 0,
  notionalValue: 0,
  requiredMargin: 0,
  liquidationPrice: 0,
  riskRewardRatio: 0,
  maxLoss: 0,
  maxProfit: 0,
  
  // UI state
  showResults: false,
  isCalculating: false,
  
  // Actions
  setEntryPrice: (price) => set({ entryPrice: price }),
  setStopLossPrice: (price) => set({ stopLossPrice: price }),
  setTargetPrice: (price) => set({ targetPrice: price }),
  setAccountBalance: (balance) => set({ accountBalance: balance }),
  setRiskPercentage: (percentage) => set({ riskPercentage: percentage }),
  setLeverage: (leverage) => set({ leverage: leverage }),
  setPositionType: (type) => set({ positionType: type }),
  
  updateResults: (results) => set({ 
    ...results, 
    showResults: true,
    isCalculating: false 
  }),
  
  setCalculating: (calculating) => set({ isCalculating: calculating }),
  
  reset: () => set({
    entryPrice: '',
    stopLossPrice: '',
    targetPrice: '',
    accountBalance: '',
    riskPercentage: 2,
    leverage: 10,
    positionType: 'long',
    positionSize: 0,
    notionalValue: 0,
    requiredMargin: 0,
    liquidationPrice: 0,
    riskRewardRatio: 0,
    maxLoss: 0,
    maxProfit: 0,
    showResults: false,
    isCalculating: false
  })
}))