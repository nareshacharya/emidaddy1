'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';
import ResultCard from '@/components/ui/ResultCard';
import SimpleChart from '@/components/charts/SimpleChart';
import { calculateSWP, getSWPProjection } from '@/lib/calculators/swpCalculator';

export default function SWPCalculator() {
  const [initialInvestment, setInitialInvestment] = useState(1000000);
  const [monthlyWithdrawal, setMonthlyWithdrawal] = useState(10000);
  const [expectedReturn, setExpectedReturn] = useState(10);
  const [timePeriod, setTimePeriod] = useState(15);

  const result = calculateSWP(initialInvestment, monthlyWithdrawal, expectedReturn, timePeriod);
  const projection = getSWPProjection(initialInvestment, monthlyWithdrawal, expectedReturn, timePeriod);

  const chartData = projection.map(p => ({
    year: `Year ${p.year}`,
    Balance: p.balance,
    Withdrawn: p.totalWithdrawn
  }));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="SWP Calculator"
        description="Plan systematic withdrawals from your investments"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Withdrawal Plan</h3>
              
              <div className="space-y-6">
                <SliderInput
                  label="Initial Investment"
                  value={initialInvestment}
                  min={100000}
                  max={10000000}
                  step={10000}
                  onChange={setInitialInvestment}
                  presets={[500000, 1000000, 2000000, 5000000]}
                  formatValue={(v) => `₹${v.toLocaleString('en-IN')}`}
                  color="blue"
                />

                <SliderInput
                  label="Monthly Withdrawal"
                  value={monthlyWithdrawal}
                  min={1000}
                  max={100000}
                  step={1000}
                  onChange={setMonthlyWithdrawal}
                  presets={[5000, 10000, 25000, 50000]}
                  formatValue={(v) => `₹${v.toLocaleString('en-IN')}`}
                  color="orange"
                />

                <SliderInput
                  label="Expected Return (% per year)"
                  value={expectedReturn}
                  min={1}
                  max={20}
                  step={0.5}
                  onChange={setExpectedReturn}
                  unit="%"
                  color="green"
                />

                <SliderInput
                  label="Withdrawal Period"
                  value={timePeriod}
                  min={1}
                  max={40}
                  step={1}
                  onChange={setTimePeriod}
                  unit=" years"
                  color="purple"
                />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Withdrawal vs Balance</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 dark:text-slate-400">Total Withdrawn</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      ₹{result.totalWithdrawn.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-orange-600 dark:bg-orange-500 rounded-full flex items-center justify-end pr-3 text-white text-xs font-medium"
                      style={{ width: `${(result.totalWithdrawn / (result.totalWithdrawn + result.remainingBalance)) * 100}%` }}
                    >
                      {((result.totalWithdrawn / (result.totalWithdrawn + result.remainingBalance)) * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 dark:text-slate-400">Remaining Balance</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      ₹{result.remainingBalance.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-end pr-3 text-white text-xs font-medium"
                      style={{ width: `${(result.remainingBalance / (result.totalWithdrawn + result.remainingBalance)) * 100}%` }}
                    >
                      {((result.remainingBalance / (result.totalWithdrawn + result.remainingBalance)) * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <ResultCard
              title="Withdrawal Summary"
              icon="ri-wallet-3-line"
              color="orange"
              items={[
                { label: 'Monthly Withdrawal', value: `₹${monthlyWithdrawal.toLocaleString('en-IN')}` },
                { label: 'Total Withdrawn', value: `₹${result.totalWithdrawn.toLocaleString('en-IN')}` },
                { label: 'Remaining Balance', value: `₹${result.remainingBalance.toLocaleString('en-IN')}`, highlight: true },
                { label: 'Sustainability', value: result.isSustainable ? 'Sustainable' : 'Not Sustainable' }
              ]}
            />

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Balance Over Time</h3>
              <SimpleChart 
                data={chartData}
                xKey="year"
                yKey="Balance"
                color="#0B63E5"
                height={280}
              />
            </div>

            <div className={`${result.isSustainable ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800'} rounded-2xl p-6 border`}>
              <div className="flex gap-3">
                <div className={`w-10 h-10 flex items-center justify-center ${result.isSustainable ? 'bg-green-600 dark:bg-green-500' : 'bg-orange-600 dark:bg-orange-500'} rounded-lg text-white flex-shrink-0`}>
                  <i className={`${result.isSustainable ? 'ri-checkbox-circle-line' : 'ri-alert-line'} text-xl`}></i>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                    {result.isSustainable ? 'Sustainable Plan' : 'Warning'}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {result.isSustainable 
                      ? 'Your withdrawal plan is sustainable. You will have funds remaining after the withdrawal period.' 
                      : 'Your withdrawal rate is too high. Consider reducing monthly withdrawals or increasing the initial investment.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
              <div className="flex gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-blue-600 dark:bg-blue-500 rounded-lg text-white flex-shrink-0">
                  <i className="ri-lightbulb-line text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">SWP Tips</h4>
                  <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                    <li>• Keep withdrawal rate below 6% annually</li>
                    <li>• Review and adjust withdrawals periodically</li>
                    <li>• Maintain emergency fund separately</li>
                    <li>• Consider inflation impact on withdrawals</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
