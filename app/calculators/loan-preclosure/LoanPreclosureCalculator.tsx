'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';
import ResultCard from '@/components/ui/ResultCard';
import { calculateLoanPreclosure } from '@/lib/calculators/loanPreclosureCalculator';

export default function LoanPreclosureCalculator() {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [interestRate, setInterestRate] = useState(9);
  const [tenure, setTenure] = useState(10);
  const [preclosureAfter, setPreclosureAfter] = useState(3);
  const [preclosureCharges, setPreclosureCharges] = useState(2);

  const result = calculateLoanPreclosure(
    loanAmount,
    interestRate,
    tenure,
    preclosureAfter,
    preclosureCharges
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="Loan Pre-closure Calculator"
        description="Calculate savings from early loan closure"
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

                <SliderInput
                  label="Pre-close After"
                  value={preclosureAfter}
                  min={1}
                  max={tenure - 1}
                  step={1}
                  onChange={setPreclosureAfter}
                  unit=" years"
                  color="amber"
                />

                <SliderInput
                  label="Pre-closure Charges"
                  value={preclosureCharges}
                  min={0}
                  max={5}
                  step={0.5}
                  onChange={setPreclosureCharges}
                  unit="%"
                  color="orange"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <ResultCard
              title="Pre-closure Summary"
              icon="ri-money-rupee-circle-line"
              color="green"
              items={[
                { label: 'Outstanding Principal', value: `₹${result.outstandingPrincipal.toLocaleString('en-IN')}` },
                { label: 'Pre-closure Charges', value: `₹${result.preclosureChargesAmount.toLocaleString('en-IN')}` },
                { label: 'Total Savings', value: `₹${result.totalSavings.toLocaleString('en-IN')}`, highlight: true }
              ]}
            />

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Cost Comparison</h3>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <div className="text-sm text-blue-700 dark:text-blue-300 mb-1">Amount Paid So Far</div>
                  <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                    ₹{result.amountPaidSoFar.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                    EMI paid for {preclosureAfter} years
                  </div>
                </div>

                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                  <div className="text-sm text-purple-700 dark:text-purple-300 mb-1">Pre-closure Amount</div>
                  <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                    ₹{result.preclosureAmount.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-purple-600 dark:text-purple-400 mt-1">
                    Outstanding + charges
                  </div>
                </div>

                <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                  <div className="text-sm text-amber-700 dark:text-amber-300 mb-1">If Continued</div>
                  <div className="text-2xl font-bold text-amber-900 dark:text-amber-100">
                    ₹{result.totalIfContinued.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                    Total cost for full tenure
                  </div>
                </div>

                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div className="text-sm text-green-700 dark:text-green-300 mb-1">Interest Saved</div>
                  <div className="text-2xl font-bold text-green-900 dark:text-green-100">
                    ₹{result.interestSaved.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400 mt-1">
                    By pre-closing after {preclosureAfter} years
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
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Pre-closure Tip</h4>
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                    Pre-closing your loan early can save significant interest. However, consider the pre-closure charges and ensure you have sufficient funds before making the decision.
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
