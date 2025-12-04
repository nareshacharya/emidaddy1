export const translations = {
  en: {
    common: {
      calculate: 'Calculate',
      reset: 'Reset',
      download: 'Download Report',
      share: 'Share',
      currency: '₹',
      years: 'years',
      months: 'months',
      perMonth: 'per month',
      perYear: 'per year',
      total: 'Total',
      monthly: 'Monthly'
    },
    emi: {
      title: 'EMI Calculator',
      description: 'Calculate your monthly loan payments',
      loanAmount: 'Loan Amount',
      interestRate: 'Interest Rate',
      tenure: 'Loan Tenure',
      monthlyEMI: 'Monthly EMI',
      totalInterest: 'Total Interest',
      totalPayment: 'Total Payment',
      principal: 'Principal',
      interest: 'Interest'
    },
    sip: {
      title: 'SIP Calculator',
      description: 'Plan your systematic investment',
      monthlyInvestment: 'Monthly Investment',
      expectedReturn: 'Expected Return',
      timePeriod: 'Time Period',
      totalInvestment: 'Total Investment',
      estimatedReturns: 'Estimated Returns',
      maturityValue: 'Maturity Value'
    },
    retirement: {
      title: 'Retirement Planner',
      description: 'Plan your retirement corpus',
      currentAge: 'Current Age',
      retirementAge: 'Retirement Age',
      currentSavings: 'Current Savings',
      monthlyExpenses: 'Monthly Expenses',
      inflation: 'Inflation Rate',
      expectedReturn: 'Expected Return',
      requiredCorpus: 'Required Corpus',
      monthlySavings: 'Monthly Savings Needed'
    },
    swp: {
      title: 'SWP Calculator',
      description: 'Systematic withdrawal planning',
      investmentAmount: 'Investment Amount',
      withdrawalAmount: 'Monthly Withdrawal',
      expectedReturn: 'Expected Return',
      timePeriod: 'Time Period',
      totalWithdrawal: 'Total Withdrawal',
      finalValue: 'Final Value'
    },
    gst: {
      title: 'GST Calculator',
      description: 'Calculate GST on products',
      originalPrice: 'Original Price',
      gstRate: 'GST Rate',
      gstAmount: 'GST Amount',
      finalPrice: 'Final Price',
      includeGST: 'Price includes GST',
      excludeGST: 'Price excludes GST'
    },
    roi: {
      title: 'ROI Calculator',
      description: 'Calculate return on investment',
      initialInvestment: 'Initial Investment',
      finalValue: 'Final Value',
      timePeriod: 'Time Period',
      roi: 'Return on Investment',
      annualizedReturn: 'Annualized Return'
    },
    stock: {
      title: 'Stock Returns Calculator',
      description: 'Calculate your stock returns',
      purchasePrice: 'Purchase Price',
      currentPrice: 'Current Price',
      quantity: 'Quantity',
      dividends: 'Total Dividends',
      holdingPeriod: 'Holding Period',
      totalReturn: 'Total Return',
      percentageReturn: 'Percentage Return',
      cagr: 'CAGR'
    },
    preclosure: {
      title: 'Loan Pre-closure Calculator',
      description: 'Analyze part-payment benefits',
      prepaymentAmount: 'Prepayment Amount',
      prepaymentMonth: 'Prepayment Month',
      reduceTenure: 'Reduce Tenure',
      reduceEMI: 'Reduce EMI',
      originalEMI: 'Original EMI',
      newEMI: 'New EMI',
      tenureReduction: 'Tenure Reduction',
      interestSaved: 'Interest Saved'
    },
    tco: {
      title: 'Vehicle TCO Calculator',
      description: 'Total cost of ownership',
      vehiclePrice: 'Vehicle Price',
      downPayment: 'Down Payment',
      loanTenure: 'Loan Tenure',
      interestRate: 'Interest Rate',
      fuelType: 'Fuel Type',
      monthlyKm: 'Monthly Kilometers',
      ownershipYears: 'Ownership Years',
      petrol: 'Petrol',
      diesel: 'Diesel',
      cng: 'CNG',
      electric: 'Electric',
      fuelCost: 'Fuel Cost',
      maintenanceCost: 'Maintenance',
      insuranceCost: 'Insurance',
      totalCost: 'Total Cost',
      costPerKm: 'Cost per Km'
    }
  }
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;

export function getTranslation(lang: Language, section: string, key: string): string {
  const langData = translations[lang] || translations.en;
  const sectionData = (langData as any)[section];
  return sectionData?.[key] || key;
}
