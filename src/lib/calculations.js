// Trading calculation utilities
export function calculatePositionSize(accountBalance, riskPercentage, entryPrice, stopLossPrice) {
  if (!accountBalance || !riskPercentage || !entryPrice || !stopLossPrice) return 0;
  
  const riskAmount = accountBalance * (riskPercentage / 100);
  const priceDistance = Math.abs(entryPrice - stopLossPrice);
  const positionSize = riskAmount / priceDistance;
  
  return positionSize;
}

export function calculateLiquidationPrice(entryPrice, leverage, isLong = true, maintenanceMargin = 0.005) {
  if (!entryPrice || !leverage) return 0;
  
  if (isLong) {
    return entryPrice * (1 - (1 / leverage) + maintenanceMargin);
  } else {
    return entryPrice * (1 + (1 / leverage) - maintenanceMargin);
  }
}

export function calculateRiskRewardRatio(entryPrice, stopLossPrice, targetPrice) {
  if (!entryPrice || !stopLossPrice || !targetPrice) return 0;
  
  const risk = Math.abs(entryPrice - stopLossPrice);
  const reward = Math.abs(targetPrice - entryPrice);
  
  return reward / risk;
}

export function calculateNotionalValue(positionSize, entryPrice) {
  if (!positionSize || !entryPrice) return 0;
  return positionSize * entryPrice;
}

export function calculateRequiredMargin(notionalValue, leverage) {
  if (!notionalValue || !leverage) return 0;
  return notionalValue / leverage;
}

export function calculatePnL(positionSize, entryPrice, currentPrice, isLong = true) {
  if (!positionSize || !entryPrice || !currentPrice) return 0;
  
  if (isLong) {
    return positionSize * (currentPrice - entryPrice);
  } else {
    return positionSize * (entryPrice - currentPrice);
  }
}