import { EMICalculation } from '../models/calculatorModels';

export function calculateEMI(
  loanAmount: number,
  interestRate: number,
  tenure: number
): EMICalculation {
  const monthlyRate = interestRate / 12 / 100;
  const numPayments = tenure * 12;
  
  const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
              (Math.pow(1 + monthlyRate, numPayments) - 1);
  
  const totalPayment = emi * numPayments;
  const totalInterest = totalPayment - loanAmount;
  
  return {
    loanAmount,
    interestRate,
    tenure,
    emi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment)
  };
}

export function getAmortizationSchedule(
  loanAmount: number,
  interestRate: number,
  tenure: number
): Array<{
  month: number;
  emi: number;
  principal: number;
  interest: number;
  balance: number;
}> {
  const monthlyRate = interestRate / 12 / 100;
  const numPayments = tenure * 12;
  const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
              (Math.pow(1 + monthlyRate, numPayments) - 1);
  
  const schedule = [];
  let balance = loanAmount;
  
  for (let month = 1; month <= numPayments; month++) {
    const interest = balance * monthlyRate;
    const principal = emi - interest;
    balance -= principal;
    
    schedule.push({
      month,
      emi: Math.round(emi),
      principal: Math.round(principal),
      interest: Math.round(interest),
      balance: Math.round(Math.max(0, balance))
    });
  }
  
  return schedule;
}
