import { SWPCalculation } from '../models/calculatorModels';

export function calculateSWP(
  investmentAmount: number,
  withdrawalAmount: number,
  expectedReturn: number,
  timePeriod: number
): SWPCalculation {
  const monthlyRate = expectedReturn / 12 / 100;
  const months = timePeriod * 12;
  
  let balance = investmentAmount;
  let totalWithdrawal = 0;
  
  for (let month = 1; month <= months; month++) {
    balance = balance * (1 + monthlyRate);
    balance -= withdrawalAmount;
    totalWithdrawal += withdrawalAmount;
    
    if (balance < 0) {
      balance = 0;
      break;
    }
  }
  
  const finalValue = Math.round(Math.max(0, balance));
  const totalWithdrawn = Math.round(totalWithdrawal);
  const totalGain = finalValue + totalWithdrawn - investmentAmount;
  
  return {
    investmentAmount,
    withdrawalAmount,
    expectedReturn,
    timePeriod,
    totalWithdrawn,
    finalValue,
    totalGain: Math.round(totalGain)
  };
}

export function getSWPProjection(
  investmentAmount: number,
  withdrawalAmount: number,
  expectedReturn: number,
  timePeriod: number
): Array<{ year: number; withdrawn: number; balance: number }> {
  const projection = [];
  const monthlyRate = expectedReturn / 12 / 100;
  let balance = investmentAmount;
  let totalWithdrawn = 0;
  
  for (let year = 1; year <= timePeriod; year++) {
    for (let month = 1; month <= 12; month++) {
      balance = balance * (1 + monthlyRate);
      balance -= withdrawalAmount;
      totalWithdrawn += withdrawalAmount;
      
      if (balance < 0) {
        balance = 0;
        break;
      }
    }
    
    projection.push({
      year,
      withdrawn: Math.round(totalWithdrawn),
      balance: Math.round(Math.max(0, balance))
    });
    
    if (balance <= 0) break;
  }
  
  return projection;
}
