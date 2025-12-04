import { StockReturnsCalculation } from '../models/calculatorModels';

export function calculateStockReturns(
  investmentAmount: number,
  purchasePrice: number,
  currentPrice: number,
  dividendYield: number,
  holdingPeriod: number
): StockReturnsCalculation {
  const shares = Math.floor(investmentAmount / purchasePrice);
  const totalInvestment = shares * purchasePrice;
  const currentValue = shares * currentPrice;
  const capitalGain = currentValue - totalInvestment;
  
  const annualDividend = (investmentAmount * dividendYield) / 100;
  const totalDividends = annualDividend * holdingPeriod;
  
  const totalGain = capitalGain + totalDividends;
  const totalReturn = (totalGain / totalInvestment) * 100;
  
  const annualizedReturn = holdingPeriod > 0 
    ? (Math.pow((currentValue + totalDividends) / totalInvestment, 1 / holdingPeriod) - 1) * 100
    : 0;
  
  return {
    shares,
    currentValue: Math.round(currentValue),
    capitalGain: Math.round(capitalGain),
    totalDividends: Math.round(totalDividends),
    totalGain: Math.round(totalGain),
    totalReturn: Math.round(totalReturn * 100) / 100,
    annualizedReturn: Math.round(annualizedReturn * 100) / 100,
    purchasePrice,
    currentPrice,
    quantity: shares,
    dividends: Math.round(totalDividends),
    percentageReturn: Math.round(totalReturn * 100) / 100,
    cagr: Math.round(annualizedReturn * 100) / 100
  };
}
