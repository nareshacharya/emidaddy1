'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';
import ResultCard from '@/components/ui/ResultCard';
import SimpleChart from '@/components/charts/SimpleChart';
import { calculateStockReturns, getStockProjection } from '@/lib/calculators/stockReturnsCalculator';

export default function StockReturnsCalculator() {
  const [initialInvestment, setInitialInvestment] = useState(100000);
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);
  const [dividendYield, setDividendYield] = useState(2);

  const result = calculateStockReturns(
    initialInvestment,
    monthlyInvestment,
    expectedReturn,
    timePeriod,
    dividendYield
  );

  const projection = getStockProjection(
    initialInvestment,
    monthlyInvestment,
    expectedReturn,
    timePeriod
  );

  const chartData = projection.map(p => ({
    year: `Year ${p.year}`,
    Invested: p.invested,
    Value: p.value
  }));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="Stock Returns Calculator"
        description="Calculate potential returns from stock market investments"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Investment Details</h3>
              
              <div className="space-y-6">
                <SliderInput
                  label="Initial Investment"
                  value={initialInvestment}
                  min={1000}
                  max={10000000}
                  step={1000}
                  onChange={setInitialInvestment}
                  presets={[10000, 50000, 100000, 500000]}
                  formatValue={(v) => `₹${v.toLocaleString('en-IN')}`}
                  color="blue"
                />

                <SliderInput
                  label="Monthly Investment"
                  value={monthlyInvestment}
                  min={0}
                  max={100000}
                  step={500}
                  onChange={setMonthlyInvestment}
                  presets={[1000, 5000, 10000, 25000]}
                  formatValue={(v) => `₹${v.toLocaleString('en-IN')}`}
                  color="green"
                />

                <SliderInput
                  label="Expected Return (% per year)"
                  value={expectedReturn}
                  min={1}
                  max={30}
                  step={0.5}
                  onChange={setExpectedReturn}
                  unit="%"
                  color="purple"
                />

                <SliderInput
                  label="Time Period"
                  value={timePeriod}
                  min={1}
                  max={40}
                  step={1}
                  onChange={setTimePeriod}
                  unit=" years"
                  color="orange"
                />

                <SliderInput
                  label="Dividend Yield (% per year)"
                  value={dividendYield}
                  min={0}
                  max={10}
                  step={0.1}
                  onChange={setDividendYield}
                  unit="%"
                  color="blue"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <ResultCard
              title="Investment Summary"
              icon="ri-stock-line"
              color="blue"
              items={[
                { label: 'Total Investment', value: `₹${result.totalInvestment.toLocaleString('en-IN')}` },
                { label: 'Capital Gains', value: `₹${result.capitalGains.toLocaleString('en-IN')}` },
                { label: 'Dividend Income', value: `₹${result.dividendIncome.toLocaleString('en-IN')}` },
                { label: 'Final Value', value: `₹${result.finalValue.toLocaleString('en-IN')}`, highlight: true }
              ]}
            />

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Growth Projection</h3>
              <SimpleChart 
                data={chartData}
                xKey="year"
                yKey="Value"
                color="#0B63E5"
                height={280}
              />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Returns Breakdown</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-blue-100 dark:bg-blue-900/30 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="bg-blue-600 dark:bg-blue-500 h-full rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                      style={{ width: `${(result.totalInvestment / result.finalValue) * 100}%` }}
                    >
                      {((result.totalInvestment / result.finalValue) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 w-32">Investment</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-green-100 dark:bg-green-900/30 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="bg-green-600 dark:bg-green-500 h-full rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                      style={{ width: `${(result.capitalGains / result.finalValue) * 100}%` }}
                    >
                      {((result.capitalGains / result.finalValue) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 w-32">Capital Gains</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-purple-100 dark:bg-purple-900/30 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="bg-purple-600 dark:bg-purple-500 h-full rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                      style={{ width: `${(result.dividendIncome / result.finalValue) * 100}%` }}
                    >
                      {((result.dividendIncome / result.finalValue) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 w-32">Dividends</span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6 border border-green-200 dark:border-green-800">
              <div className="flex gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-green-600 dark:bg-green-500 rounded-lg text-white flex-shrink-0">
                  <i className="ri-lightbulb-line text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Investment Tips</h4>
                  <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                    <li>• Diversify across sectors and market caps</li>
                    <li>• Consider both growth and dividend stocks</li>
                    <li>• Review portfolio quarterly and rebalance</li>
                    <li>• Stay invested for long-term wealth creation</li>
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
