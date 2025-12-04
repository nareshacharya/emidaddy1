import { SIPCalculation } from '../models/calculatorModels';

export function calculateSIP(
  monthlyInvestment: number,
  expectedReturn: number,
  timePeriod: number
): SIPCalculation {
  const monthlyRate = expectedReturn / 12 / 100;
  const months = timePeriod * 12;
  
  const maturityValue = monthlyInvestment * 
    ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * 
    (1 + monthlyRate);
  
  const totalInvestment = monthlyInvestment * months;
  const estimatedReturns = maturityValue - totalInvestment;
  
  return {
    monthlyInvestment,
    expectedReturn,
    timePeriod,
    totalInvestment: Math.round(totalInvestment),
    estimatedReturns: Math.round(estimatedReturns),
    maturityValue: Math.round(maturityValue)
  };
}

export function getSIPProjection(
  monthlyInvestment: number,
  expectedReturn: number,
  timePeriod: number
): Array<{ year: number; invested: number; value: number }> {
  const projection = [];
  const monthlyRate = expectedReturn / 12 / 100;
  
  for (let year = 1; year <= timePeriod; year++) {
    const months = year * 12;
    const invested = monthlyInvestment * months;
    const value = monthlyInvestment * 
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * 
      (1 + monthlyRate);
    
    projection.push({
      year,
      invested: Math.round(invested),
      value: Math.round(value)
    });
  }
  
  return projection;
}
