'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';
import ResultCard from '@/components/ui/ResultCard';

export default function ROICalculator() {
  const [initialInvestment, setInitialInvestment] = useState(100000);
  const [finalValue, setFinalValue] = useState(150000);
  const [investmentPeriod, setInvestmentPeriod] = useState(12);

  const calculateROI = () => {
    const gain = finalValue - initialInvestment;
    const roi = (gain / initialInvestment) * 100;
    const annualizedROI = ((Math.pow(finalValue / initialInvestment, 12 / investmentPeriod) - 1) * 100);
    
    return {
      gain: Math.round(gain),
      roi: roi.toFixed(2),
      annualizedROI: annualizedROI.toFixed(2),
      isProfit: gain >= 0
    };
  };

  const result = calculateROI();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="ROI Calculator"
        description="Calculate return on investment and track your gains"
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
                  label="Final Value"
                  value={finalValue}
                  min={1000}
                  max={10000000}
                  step={1000}
                  onChange={setFinalValue}
                  presets={[50000, 100000, 200000, 1000000]}
                  formatValue={(v) => `₹${v.toLocaleString('en-IN')}`}
                  color="green"
                />

                <SliderInput
                  label="Investment Period"
                  value={investmentPeriod}
                  min={1}
                  max={120}
                  step={1}
                  onChange={setInvestmentPeriod}
                  unit=" months"
                  color="purple"
                />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Investment Comparison</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 dark:text-slate-400">Initial Investment</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {((initialInvestment / finalValue) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-end pr-3 text-white text-xs font-medium"
                      style={{ width: `${(initialInvestment / finalValue) * 100}%` }}
                    >
                      ₹{initialInvestment.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 dark:text-slate-400">
                      {result.isProfit ? 'Gain' : 'Loss'}
                    </span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {((Math.abs(result.gain) / finalValue) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className={`h-8 ${result.isProfit ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'} rounded-full overflow-hidden`}>
                    <div 
                      className={`h-full ${result.isProfit ? 'bg-green-600 dark:bg-green-500' : 'bg-red-600 dark:bg-red-500'} rounded-full flex items-center justify-end pr-3 text-white text-xs font-medium`}
                      style={{ width: `${(Math.abs(result.gain) / finalValue) * 100}%` }}
                    >
                      ₹{Math.abs(result.gain).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <ResultCard
              title="ROI Summary"
              icon="ri-line-chart-line"
              color={result.isProfit ? 'green' : 'red'}
              items={[
                { 
                  label: result.isProfit ? 'Total Gain' : 'Total Loss', 
                  value: `₹${Math.abs(result.gain).toLocaleString('en-IN')}`,
                  highlight: true 
                },
                { label: 'ROI Percentage', value: `${result.roi}%` },
                { label: 'Annualized ROI', value: `${result.annualizedROI}%` },
                { label: 'Investment Duration', value: `${investmentPeriod} months` }
              ]}
            />

            <div className={`bg-gradient-to-br ${result.isProfit ? 'from-green-600 to-green-800 dark:from-green-700 dark:to-green-900' : 'from-red-600 to-red-800 dark:from-red-700 dark:to-red-900'} rounded-2xl p-6 text-white shadow-lg`}>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                  <i className={`${result.isProfit ? 'ri-arrow-up-line' : 'ri-arrow-down-line'} text-3xl`}></i>
                </div>
                <div className="text-sm opacity-90 mb-1">Your Investment</div>
                <div className="text-3xl font-bold mb-2">
                  {result.isProfit ? 'Gained' : 'Lost'} {Math.abs(parseFloat(result.roi))}%
                </div>
                <p className="text-sm opacity-90">
                  {result.isProfit 
                    ? 'Great job! Your investment is performing well.' 
                    : 'Consider reviewing your investment strategy.'}
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Performance Metrics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <i className="ri-money-rupee-circle-line text-blue-600 dark:text-blue-400 text-xl"></i>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Initial Investment</div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">₹{initialInvestment.toLocaleString('en-IN')}</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-green-100 dark:bg-green-900/30 rounded-lg">
                      <i className="ri-wallet-3-line text-green-600 dark:text-green-400 text-xl"></i>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Current Value</div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">₹{finalValue.toLocaleString('en-IN')}</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 flex items-center justify-center ${result.isProfit ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'} rounded-lg`}>
                      <i className={`ri-line-chart-line ${result.isProfit ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'} text-xl`}></i>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Net {result.isProfit ? 'Gain' : 'Loss'}</div>
                      <div className={`font-semibold ${result.isProfit ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        ₹{Math.abs(result.gain).toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
              <div className="flex gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-blue-600 dark:bg-blue-500 rounded-lg text-white flex-shrink-0">
                  <i className="ri-information-line text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Understanding ROI</h4>
                  <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                    <li>• ROI measures the efficiency of an investment</li>
                    <li>• Annualized ROI helps compare different time periods</li>
                    <li>• Higher ROI indicates better investment performance</li>
                    <li>• Consider risk factors alongside ROI</li>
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
