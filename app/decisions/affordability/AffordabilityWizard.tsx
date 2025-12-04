'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ui/ThemeToggle';

type PurchaseType = 'property' | 'vehicle' | 'gadget' | 'other' | null;
type ClosurePace = 'aggressive' | 'medium' | 'relaxed' | null;

export default function AffordabilityWizard() {
  const [step, setStep] = useState(1);
  const [purchaseItem, setPurchaseItem] = useState('');
  const [purchasePrice, setPurchasePrice] = useState(0);
  const [purchaseType, setPurchaseType] = useState<PurchaseType>(null);
  const [price, setPrice] = useState(500000);
  const [downPayment, setDownPayment] = useState(100000);
  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [currentSavings, setCurrentSavings] = useState(0);
  const [monthlyExpenses, setMonthlyExpenses] = useState(0);
  const [existingEMIs, setExistingEMIs] = useState(0);
  const [dependents, setDependents] = useState(0);
  const [jobStability, setJobStability] = useState<'stable' | 'moderate' | 'unstable'>('stable');
  const [closurePace, setClosurePace] = useState<ClosurePace>(null);

  const totalSteps = 4;

  const monthlySurplus = monthlyIncome - monthlyExpenses - existingEMIs;
  const canAfford = monthlySurplus > 0 && currentSavings >= (purchasePrice * 0.2);

  const calculateAffordability = () => {
    const loanAmount = price - downPayment;
    const disposableIncome = monthlyIncome - monthlyExpenses;
    const maxEMI = disposableIncome * 0.4;
    
    const stabilityFactor = jobStability === 'stable' ? 1 : jobStability === 'moderate' ? 0.85 : 0.7;
    const dependentsFactor = Math.max(0.7, 1 - (dependents * 0.1));
    
    const adjustedMaxEMI = maxEMI * stabilityFactor * dependentsFactor;
    
    const interestRate = 8.5;
    const monthlyRate = interestRate / 12 / 100;
    const months = closurePace === 'aggressive' ? 36 : closurePace === 'medium' ? 60 : 84;
    
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    
    const affordabilityScore = Math.min(100, Math.round((adjustedMaxEMI / emi) * 100));
    const recommendedDownPayment = Math.max(downPayment, price - (adjustedMaxEMI * months / (1 + (interestRate / 100) * (months / 12))));
    
    return {
      score: affordabilityScore,
      maxEMI: Math.round(adjustedMaxEMI),
      currentEMI: Math.round(emi),
      recommendedDownPayment: Math.round(recommendedDownPayment),
      canAfford: affordabilityScore >= 80,
      months
    };
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const result = step === totalSteps && closurePace ? calculateAffordability() : null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">EMIdaddy</span>
            <Image 
              src="https://static.readdy.ai/image/dbeb91d70bf7c7ea8c36eb3ec2049dba/88a435199b08821e99f6af37a151b749.png" 
              alt="Logo" 
              width={40} 
              height={40} 
              className="rounded-lg" 
            />
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className="w-10 h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
              <i className="ri-close-line text-2xl"></i>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 p-8 text-white">
            <h1 className="text-3xl font-bold mb-2">Can I Afford This?</h1>
            <p className="text-blue-100">Answer a few questions to get personalized affordability advice</p>
          </div>

          <div className="p-8">
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">What do you want to buy?</h2>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Item/Purchase
                  </label>
                  <input
                    type="text"
                    value={purchaseItem}
                    onChange={(e) => setPurchaseItem(e.target.value)}
                    placeholder="e.g., New car, House, Laptop"
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Purchase Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400">₹</span>
                    <input
                      type="number"
                      value={purchasePrice}
                      onChange={(e) => setPurchasePrice(Number(e.target.value))}
                      placeholder="0"
                      className="w-full pl-8 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!purchaseItem || !purchasePrice}
                  className="w-full py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  Continue
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">Your Income</h2>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Monthly Income (after tax)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400">₹</span>
                    <input
                      type="number"
                      value={monthlyIncome}
                      onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                      placeholder="0"
                      className="w-full pl-8 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Current Savings
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400">₹</span>
                    <input
                      type="number"
                      value={currentSavings}
                      onChange={(e) => setCurrentSavings(Number(e.target.value))}
                      placeholder="0"
                      className="w-full pl-8 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!monthlyIncome}
                    className="flex-1 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">Your Expenses</h2>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Monthly Expenses (rent, bills, food, etc.)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400">₹</span>
                    <input
                      type="number"
                      value={monthlyExpenses}
                      onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
                      placeholder="0"
                      className="w-full pl-8 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Existing EMIs/Loans (monthly)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400">₹</span>
                    <input
                      type="number"
                      value={existingEMIs}
                      onChange={(e) => setExistingEMIs(Number(e.target.value))}
                      placeholder="0"
                      className="w-full pl-8 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    disabled={!monthlyExpenses}
                    className="flex-1 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    Get Results
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className={`p-6 rounded-2xl ${
                  canAfford 
                    ? 'bg-green-50 dark:bg-green-900/20 border-2 border-green-500 dark:border-green-400' 
                    : 'bg-amber-50 dark:bg-amber-900/20 border-2 border-amber-500 dark:border-amber-400'
                }`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-16 h-16 flex items-center justify-center ${
                      canAfford ? 'bg-green-500 dark:bg-green-600' : 'bg-amber-500 dark:bg-amber-600'
                    } rounded-full`}>
                      <i className={`${canAfford ? 'ri-check-line' : 'ri-alert-line'} text-3xl text-white`}></i>
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold ${
                        canAfford ? 'text-green-900 dark:text-green-100' : 'text-amber-900 dark:text-amber-100'
                      }`}>
                        {canAfford ? 'You Can Afford This!' : 'Reconsider This Purchase'}
                      </h3>
                      <p className={`${
                        canAfford ? 'text-green-700 dark:text-green-300' : 'text-amber-700 dark:text-amber-300'
                      }`}>
                        {canAfford 
                          ? 'Based on your finances, this purchase is within your budget'
                          : 'This purchase might strain your finances'
                        }
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Financial Breakdown</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600 dark:text-slate-400">Monthly Income</span>
                      <span className="font-semibold text-slate-900 dark:text-white">₹{monthlyIncome.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600 dark:text-slate-400">Monthly Expenses</span>
                      <span className="font-semibold text-slate-900 dark:text-white">₹{monthlyExpenses.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600 dark:text-slate-400">Existing EMIs</span>
                      <span className="font-semibold text-slate-900 dark:text-white">₹{existingEMIs.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-600">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 dark:text-slate-400">Monthly Surplus</span>
                        <span className={`font-bold text-lg ${
                          monthlySurplus > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          ₹{monthlySurplus.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-400 rounded-xl p-6">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Recommendation</h4>
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                    {canAfford 
                      ? `You have a healthy monthly surplus of ₹${monthlySurplus.toLocaleString('en-IN')}. Consider saving at least 20% of your income for emergencies before making this purchase.`
                      : `Your monthly surplus is only ₹${monthlySurplus.toLocaleString('en-IN')}. Consider reducing expenses or increasing income before making this purchase. Build an emergency fund first.`
                    }
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setStep(1);
                      setPurchaseItem('');
                      setPurchasePrice(0);
                      setMonthlyIncome(0);
                      setCurrentSavings(0);
                      setMonthlyExpenses(0);
                      setExistingEMIs(0);
                    }}
                    className="flex-1 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Start Over
                  </button>
                  <Link
                    href="/"
                    className="flex-1 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-center cursor-pointer whitespace-nowrap"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 dark:bg-black text-slate-300 dark:text-slate-400 px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Loan Calculators</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/emi" className="hover:text-white transition-colors cursor-pointer">EMI Calculator</Link></li>
                <li><Link href="/calculators/loan-preclosure" className="hover:text-white transition-colors cursor-pointer">Loan Pre-closure</Link></li>
                <li><Link href="/calculators/prepayment" className="hover:text-white transition-colors cursor-pointer">Prepayment Calculator</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Investment Calculators</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/sip" className="hover:text-white transition-colors cursor-pointer">SIP Calculator</Link></li>
                <li><Link href="/calculators/swp" className="hover:text-white transition-colors cursor-pointer">SWP Calculator</Link></li>
                <li><Link href="/calculators/retirement" className="hover:text-white transition-colors cursor-pointer">Retirement Planner</Link></li>
                <li><Link href="/calculators/roi" className="hover:text-white transition-colors cursor-pointer">ROI Calculator</Link></li>
                <li><Link href="/calculators/stock-returns" className="hover:text-white transition-colors cursor-pointer">Stock Returns</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Property & Vehicle</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/rent-vs-buy" className="hover:text-white transition-colors cursor-pointer">Rent vs Buy</Link></li>
                <li><Link href="/calculators/tco" className="hover:text-white transition-colors cursor-pointer">Vehicle TCO</Link></li>
                <li><Link href="/calculators/vehicle-tco" className="hover:text-white transition-colors cursor-pointer">Vehicle TCO Comparison</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Other Tools</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/gst" className="hover:text-white transition-colors cursor-pointer">GST Calculator</Link></li>
                <li><Link href="/calculators" className="hover:text-white transition-colors cursor-pointer">All Calculators</Link></li>
                <li><Link href="/decisions/affordability" className="hover:text-white transition-colors cursor-pointer">Affordability Check</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors cursor-pointer">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/learn" className="hover:text-white transition-colors cursor-pointer">Learn</Link></li>
                <li><Link href="/tools" className="hover:text-white transition-colors cursor-pointer">Tools & Resources</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors cursor-pointer">About Us</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors cursor-pointer">Privacy Policy</Link></li>
                <li><Link href="/partner" className="hover:text-white transition-colors cursor-pointer">Partner With Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2024 EMIdaddy. All rights reserved.</p>
            <Link href="https://readdy.ai/?origin=logo" target="_blank" className="hover:text-white transition-colors cursor-pointer">Made with Readdy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
