'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';
import ResultCard from '@/components/ui/ResultCard';
import SimpleChart from '@/components/charts/SimpleChart';
import { calculateRetirement, getRetirementProjection } from '@/lib/calculators/retirementCalculator';

export default function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [currentSavings, setCurrentSavings] = useState(500000);
  const [monthlyContribution, setMonthlyContribution] = useState(10000);
  const [expectedReturn, setExpectedReturn] = useState(10);
  const [inflationRate, setInflationRate] = useState(6);

  const result = calculateRetirement(
    currentAge,
    retirementAge,
    currentSavings,
    monthlyContribution,
    expectedReturn,
    inflationRate
  );

  const projection = getRetirementProjection(
    currentAge,
    retirementAge,
    currentSavings,
    monthlyContribution,
    expectedReturn
  );

  const chartData = projection.map(p => ({
    age: `Age ${p.age}`,
    Savings: p.totalSavings
  }));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="Retirement Calculator"
        description="Plan your retirement and secure your financial future"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Personal Details</h3>
              
              <div className="space-y-6">
                <SliderInput
                  label="Current Age"
                  value={currentAge}
                  min={18}
                  max={65}
                  step={1}
                  onChange={setCurrentAge}
                  unit=" years"
                  color="blue"
                />

                <SliderInput
                  label="Retirement Age"
                  value={retirementAge}
                  min={currentAge + 1}
                  max={80}
                  step={1}
                  onChange={setRetirementAge}
                  unit=" years"
                  color="purple"
                />

                <SliderInput
                  label="Current Savings"
                  value={currentSavings}
                  min={0}
                  max={10000000}
                  step={10000}
                  onChange={setCurrentSavings}
                  presets={[100000, 500000, 1000000, 5000000]}
                  formatValue={(v) => `₹${v.toLocaleString('en-IN')}`}
                  color="green"
                />

                <SliderInput
                  label="Monthly Contribution"
                  value={monthlyContribution}
                  min={1000}
                  max={100000}
                  step={1000}
                  onChange={setMonthlyContribution}
                  presets={[5000, 10000, 25000, 50000]}
                  formatValue={(v) => `₹${v.toLocaleString('en-IN')}`}
                  color="blue"
                />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Assumptions</h3>
              
              <div className="space-y-6">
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
                  label="Inflation Rate (% per year)"
                  value={inflationRate}
                  min={1}
                  max={15}
                  step={0.5}
                  onChange={setInflationRate}
                  unit="%"
                  color="orange"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <ResultCard
              title="Retirement Summary"
              icon="ri-time-line"
              color="purple"
              items={[
                { label: 'Years to Retirement', value: `${retirementAge - currentAge} years` },
                { label: 'Total Contributions', value: `₹${result.totalContributions.toLocaleString('en-IN')}` },
                { label: 'Expected Corpus', value: `₹${result.retirementCorpus.toLocaleString('en-IN')}`, highlight: true },
                { label: 'Real Value (Inflation Adjusted)', value: `₹${result.realValue.toLocaleString('en-IN')}` }
              ]}
            />

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Savings Growth Projection</h3>
              <SimpleChart 
                data={chartData}
                xKey="age"
                yKey="Savings"
                color="#9333ea"
                height={280}
              />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Corpus Breakdown</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-blue-100 dark:bg-blue-900/30 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="bg-blue-600 dark:bg-blue-500 h-full rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                      style={{ width: `${(currentSavings / result.retirementCorpus) * 100}%` }}
                    >
                      {((currentSavings / result.retirementCorpus) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 w-32">Initial Savings</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-green-100 dark:bg-green-900/30 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="bg-green-600 dark:bg-green-500 h-full rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                      style={{ width: `${((result.totalContributions - currentSavings) / result.retirementCorpus) * 100}%` }}
                    >
                      {(((result.totalContributions - currentSavings) / result.retirementCorpus) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 w-32">Contributions</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-purple-100 dark:bg-purple-900/30 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="bg-purple-600 dark:bg-purple-500 h-full rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                      style={{ width: `${((result.retirementCorpus - result.totalContributions) / result.retirementCorpus) * 100}%` }}
                    >
                      {(((result.retirementCorpus - result.totalContributions) / result.retirementCorpus) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 w-32">Returns</span>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-2xl p-6 border border-orange-200 dark:border-orange-800">
              <div className="flex gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-orange-600 dark:bg-orange-500 rounded-lg text-white flex-shrink-0">
                  <i className="ri-lightbulb-line text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Retirement Tips</h4>
                  <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                    <li>• Start saving early to benefit from compound interest</li>
                    <li>• Increase contributions with salary increments</li>
                    <li>• Diversify investments across asset classes</li>
                    <li>• Review and adjust your plan annually</li>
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
