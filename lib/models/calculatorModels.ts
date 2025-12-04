export interface EMICalculation {
  loanAmount: number;
  interestRate: number;
  tenure: number;
  emi: number;
  totalInterest: number;
  totalPayment: number;
}

export interface SIPCalculation {
  monthlyInvestment: number;
  expectedReturn: number;
  timePeriod: number;
  totalInvestment: number;
  estimatedReturns: number;
  maturityValue: number;
}

export interface RetirementCalculation {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyExpenses: number;
  inflation: number;
  expectedReturn: number;
  requiredCorpus: number;
  monthlySavingsNeeded: number;
}

export interface SWPCalculation {
  investmentAmount: number;
  withdrawalAmount: number;
  expectedReturn: number;
  timePeriod: number;
  totalWithdrawal: number;
  finalValue: number;
}

export interface GSTCalculation {
  originalPrice: number;
  gstRate: number;
  gstAmount: number;
  finalPrice: number;
}

export interface ROICalculation {
  initialInvestment: number;
  finalValue: number;
  timePeriod: number;
  roi: number;
  annualizedReturn: number;
}

export interface StockReturnsCalculation {
  purchasePrice: number;
  currentPrice: number;
  quantity: number;
  dividends: number;
  totalReturn: number;
  percentageReturn: number;
  cagr: number;
}

export interface LoanPreclosureCalculation {
  loanAmount: number;
  interestRate: number;
  tenure: number;
  prepaymentAmount: number;
  prepaymentMonth: number;
  originalEMI: number;
  newEMI: number;
  tenureReduction: number;
  interestSaved: number;
  outstandingPrincipal: number;
  preclosureChargesAmount: number;
  preclosureAmount: number;
  amountPaidSoFar: number;
  totalIfContinued: number;
  totalSavings: number;
}

export interface VehicleTCOCalculation {
  vehiclePrice: number;
  downPayment: number;
  loanTenure: number;
  interestRate: number;
  fuelType: string;
  monthlyKm: number;
  ownershipYears: number;
  emi: number;
  fuelCost: number;
  maintenanceCost: number;
  insuranceCost: number;
  totalCost: number;
  costPerKm: number;
}
