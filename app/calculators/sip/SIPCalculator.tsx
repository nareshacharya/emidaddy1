'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';
import ResultCard from '@/components/ui/ResultCard';
import SimpleChart from '@/components/charts/SimpleChart';
import { calculateSIP, getSIPProjection } from '@/lib/calculators/sipCalculator';

export default function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);

  const result = calculateSIP(monthlyInvestment, expectedReturn, timePeriod);
  const projection = getSIPProjection(monthlyInvestment, expectedReturn, timePeriod);

  const chartData = projection.map(p => ({
    year: `Year ${p.year}`,
    Invested: p.invested,
    Value: p.value
  }));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="SIP Calculator"
        description="Plan your systematic investment and watch your wealth grow"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Investment Details</h3>
              
              <div className="space-y-6">
                <SliderInput
                  label="Monthly Investment"
                  value={monthlyInvestment}
                  min={500}
                  max={100000}
                  step={500}
                  onChange={setMonthlyInvestment}
                  presets={[1000, 5000, 10000, 25000]}
                  formatValue={(v) => `₹${v.toLocaleString('en-IN')}`}
                  color="blue"
                />

                <SliderInput
                  label="Expected Return (% per year)"
                  value={expectedReturn}
                  min={1}
                  max={30}
                  step={0.5}
                  onChange={setExpectedReturn}
                  unit="%"
                  color="green"
                />

                <SliderInput
                  label="Time Period"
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

            <ResultCard
              title="Investment Summary"
              icon="ri-line-chart-line"
              color="blue"
              items={[
                { label: 'Total Investment', value: `₹${result.totalInvestment.toLocaleString('en-IN')}` },
                { label: 'Estimated Returns', value: `₹${result.estimatedReturns.toLocaleString('en-IN')}` },
                { label: 'Maturity Value', value: `₹${result.maturityValue.toLocaleString('en-IN')}`, highlight: true }
              ]}
            />
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Growth Projection</h3>
              <SimpleChart 
                data={chartData}
                xKey="year"
                yKey="Value"
                color="#0B63E5"
              />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Investment vs Returns</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-blue-100 dark:bg-blue-900/30 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="bg-blue-600 dark:bg-blue-500 h-full rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                      style={{ width: `${(result.totalInvestment / result.maturityValue) * 100}%` }}
                    >
                      {((result.totalInvestment / result.maturityValue) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 w-32">Investment</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-green-100 dark:bg-green-900/30 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="bg-green-600 dark:bg-green-500 h-full rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                      style={{ width: `${(result.estimatedReturns / result.maturityValue) * 100}%` }}
                    >
                      {((result.estimatedReturns / result.maturityValue) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 w-32">Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
