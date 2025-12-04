export const AUTH_CONFIG = {
  testMode: true,
  testUser: {
    id: 'test-user-123',
    email: 'test@emidaddy.com',
    name: 'Test User',
    tier: 'premium',
    createdAt: new Date().toISOString()
  }
};

export type UserTier = 'free' | 'premium';

export interface User {
  id: string;
  email: string;
  name: string;
  tier: UserTier;
  createdAt: string;
  avatar?: string;
}

export const FEATURE_FLAGS = {
  free: {
    basicCalculators: true,
    maxLoans: 1,
    advancedOptions: false,
    partPaymentSimulator: false,
    aiSuggestions: false,
    amortizationSchedule: false,
    investmentComparison: false,
    downloadReports: false,
    prioritySupport: false
  },
  premium: {
    basicCalculators: true,
    maxLoans: 999,
    advancedOptions: true,
    partPaymentSimulator: true,
    aiSuggestions: true,
    amortizationSchedule: true,
    investmentComparison: true,
    downloadReports: true,
    prioritySupport: true
  }
};

export const SUBSCRIPTION_PLANS = {
  free: {
    name: 'Free',
    price: 0,
    features: [
      'Basic EMI Calculator',
      'Manage 1 Loan',
      'Basic Reports',
      'Community Support'
    ]
  },
  premium: {
    name: 'Premium',
    monthlyPrice: 299,
    yearlyPrice: 2999,
    features: [
      'All Calculators with Advanced Options',
      'Unlimited Loan Management',
      'AI-Powered Suggestions',
      'Part Payment Simulator',
      'Investment Comparison',
      'Detailed Amortization Schedule',
      'Download PDF Reports',
      'Priority Support'
    ]
  }
};
