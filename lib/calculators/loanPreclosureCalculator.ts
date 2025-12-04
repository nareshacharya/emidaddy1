import { LoanPreclosureCalculation } from '../models/calculatorModels';

export function calculateLoanPreclosure(
  loanAmount: number,
  interestRate: number,
  tenure: number,
  preclosureAfter: number,
  preclosureCharges: number
): LoanPreclosureCalculation {
  const monthlyRate = interestRate / 12 / 100;
  const numPayments = tenure * 12;
  
  const originalEMI = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                      (Math.pow(1 + monthlyRate, numPayments) - 1);
  
  let balance = loanAmount;
  const preclosureMonth = preclosureAfter * 12;
  
  for (let month = 1; month < preclosureMonth; month++) {
    const interest = balance * monthlyRate;
    const principal = originalEMI - interest;
    balance -= principal;
  }
  
  const outstandingPrincipal = Math.round(balance);
  const preclosureChargesAmount = Math.round((outstandingPrincipal * preclosureCharges) / 100);
  const preclosureAmount = outstandingPrincipal + preclosureChargesAmount;
  
  const amountPaidSoFar = Math.round(originalEMI * (preclosureMonth - 1));
  const totalIfContinued = Math.round(originalEMI * numPayments);
  const totalWithPreclosure = amountPaidSoFar + preclosureAmount;
  const totalSavings = totalIfContinued - totalWithPreclosure;
  const interestSaved = totalSavings - preclosureChargesAmount;
  
  return {
    loanAmount,
    interestRate,
    tenure,
    prepaymentAmount: 0,
    prepaymentMonth: preclosureMonth,
    originalEMI: Math.round(originalEMI),
    newEMI: 0,
    tenureReduction: 0,
    interestSaved: Math.round(interestSaved),
    outstandingPrincipal,
    preclosureChargesAmount,
    preclosureAmount,
    amountPaidSoFar,
    totalIfContinued,
    totalSavings
  };
}
