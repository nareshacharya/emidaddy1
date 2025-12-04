import { ROICalculation } from '../models/calculatorModels';

export function calculateROI(
  initialInvestment: number,
  finalValue: number,
  timePeriod: number
): ROICalculation {
  const totalReturn = finalValue - initialInvestment;
  const roi = (totalReturn / initialInvestment) * 100;
  
  const annualizedReturn = (Math.pow(finalValue / initialInvestment, 1 / timePeriod) - 1) * 100;
  
  return {
    initialInvestment,
    finalValue,
    timePeriod,
    roi: Math.round(roi * 100) / 100,
    annualizedReturn: Math.round(annualizedReturn * 100) / 100
  };
}
