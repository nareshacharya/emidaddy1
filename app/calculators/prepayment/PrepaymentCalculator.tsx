'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';
import ResultCard from '@/components/ui/ResultCard';

export default function PrepaymentCalculator() {
  const [loanAmount, setLoanAmount] = useState(2000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [prepaymentAmount, setPrepaymentAmount] = useState(200000);
  const [prepaymentAfter, setPrepaymentAfter] = useState(2);

  const monthlyRate = interestRate / 12 / 100;
  const months = tenure * 12;
  
  const originalEMI = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
    (Math.pow(1 + monthlyRate, months) - 1);
  
  const monthsPaid = prepaymentAfter * 12;
  const outstandingPrincipal = loanAmount * (Math.pow(1 + monthlyRate, months) - Math.pow(1 + monthlyRate, monthsPaid)) / 
    (Math.pow(1 + monthlyRate, months) - 1);
  
  const newPrincipal = outstandingPrincipal - prepaymentAmount;
  const remainingMonths = months - monthsPaid;
  
  const newEMI = (newPrincipal * monthlyRate * Math.pow(1 + monthlyRate, remainingMonths)) / 
    (Math.pow(1 + monthlyRate, remainingMonths) - 1);
  
  const originalTotalPayment = originalEMI * months;
  const newTotalPayment = (originalEMI * monthsPaid) + prepaymentAmount + (newEMI * remainingMonths);
  const totalSavings = originalTotalPayment - newTotalPayment;
  const interestSaved = totalSavings;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="Prepayment Calculator"
        description="Calculate savings from loan prepayment"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Loan Details</h3>
              
              <div className="space-y-6">
                <SliderInput
                  label="Loan Amount"
                  value={loanAmount}
                  min={100000}
                  max={10000000}
                  step={100000}
                  onChange={setLoanAmount}
                  formatValue={(v) => `₹${(v / 100000).toFixed(1)}L`}
                  color="blue"
                />

                <SliderInput
                  label="Interest Rate"
                  value={interestRate}
                  min={5}
                  max={20}
                  step={0.5}
                  onChange={setInterestRate}
                  unit="% p.a."
                  color="purple"
                />

                <SliderInput
                  label="Loan Tenure"
                  value={tenure}
                  min={1}
                  max={30}
                  step={1}
                  onChange={setTenure}
                  unit=" years"
                  color="green"
                />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Prepayment Details</h3>
              
              <div className="space-y-6">
                <SliderInput
                  label="Prepayment Amount"
                  value={prepaymentAmount}
                  min={10000}
                  max={1000000}
                  step={10000}
                  onChange={setPrepaymentAmount}
                  formatValue={(v) => `₹${(v / 100000).toFixed(1)}L`}
                  color="amber"
                />

                <SliderInput
                  label="Prepay After"
                  value={prepaymentAfter}
                  min={1}
                  max={tenure - 1}
                  step={1}
                  onChange={setPrepaymentAfter}
                  unit=" years"
                  color="orange"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <ResultCard
              title="Prepayment Summary"
              icon="ri-wallet-line"
              color="green"
              items={[
                { label: 'Original EMI', value: `₹${Math.round(originalEMI).toLocaleString('en-IN')}` },
                { label: 'New EMI', value: `₹${Math.round(newEMI).toLocaleString('en-IN')}` },
                { label: 'Total Savings', value: `₹${Math.round(totalSavings).toLocaleString('en-IN')}`, highlight: true }
              ]}
            />

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Savings Breakdown</h3>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <div className="text-sm text-blue-700 dark:text-blue-300 mb-1">Outstanding Principal</div>
                  <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                    ₹{Math.round(outstandingPrincipal).toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                    After {prepaymentAfter} years
                  </div>
                </div>

                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                  <div className="text-sm text-purple-700 dark:text-purple-300 mb-1">New Principal</div>
                  <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                    ₹{Math.round(newPrincipal).toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-purple-600 dark:text-purple-400 mt-1">
                    After prepayment of ₹{prepaymentAmount.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div className="text-sm text-green-700 dark:text-green-300 mb-1">Interest Saved</div>
                  <div className="text-2xl font-bold text-green-900 dark:text-green-100">
                    ₹{Math.round(interestSaved).toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400 mt-1">
                    Over remaining tenure
                  </div>
                </div>

                <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                  <div className="text-sm text-amber-700 dark:text-amber-300 mb-1">EMI Reduction</div>
                  <div className="text-2xl font-bold text-amber-900 dark:text-amber-100">
                    ₹{Math.round(originalEMI - newEMI).toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                    Monthly savings
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 dark:border-green-400 rounded-xl p-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-green-500 dark:bg-green-600 rounded-full flex-shrink-0">
                  <i className="ri-lightbulb-line text-2xl text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Prepayment Strategy</h4>
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                    Making regular prepayments can significantly reduce your loan burden. Even small prepayments early in the loan tenure can lead to substantial interest savings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
