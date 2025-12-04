import { RetirementCalculation } from '../models/calculatorModels';

export function calculateRetirement(
  currentAge: number,
  retirementAge: number,
  currentSavings: number,
  monthlyContribution: number,
  expectedReturn: number,
  inflationRate: number
): {
  totalContributions: number;
  retirementCorpus: number;
  realValue: number;
} {
  const yearsToRetirement = retirementAge - currentAge;
  const monthlyRate = expectedReturn / 12 / 100;
  const months = yearsToRetirement * 12;
  
  const futureValueOfCurrentSavings = currentSavings * Math.pow(1 + expectedReturn / 100, yearsToRetirement);
  
  const futureValueOfContributions = monthlyContribution * 
    (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
  
  const retirementCorpus = futureValueOfCurrentSavings + futureValueOfContributions;
  const totalContributions = currentSavings + (monthlyContribution * months);
  
  const realValue = retirementCorpus / Math.pow(1 + inflationRate / 100, yearsToRetirement);
  
  return {
    totalContributions: Math.round(totalContributions),
    retirementCorpus: Math.round(retirementCorpus),
    realValue: Math.round(realValue)
  };
}

export function getRetirementProjection(
  currentAge: number,
  retirementAge: number,
  currentSavings: number,
  monthlyContribution: number,
  expectedReturn: number
): Array<{ age: number; totalSavings: number }> {
  const projection = [];
  const monthlyRate = expectedReturn / 12 / 100;
  
  let totalSavings = currentSavings;
  
  for (let age = currentAge; age <= retirementAge; age++) {
    projection.push({
      age,
      totalSavings: Math.round(totalSavings)
    });
    
    if (age < retirementAge) {
      for (let month = 0; month < 12; month++) {
        totalSavings = totalSavings * (1 + monthlyRate) + monthlyContribution;
      }
    }
  }
  
  return projection;
}
