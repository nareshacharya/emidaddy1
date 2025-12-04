'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';

export default function GSTCalculator() {
  const [amount, setAmount] = useState(10000);
  const [gstRate, setGstRate] = useState(18);
  const [calculationType, setCalculationType] = useState<'exclusive' | 'inclusive'>('exclusive');

  const calculateGST = () => {
    if (calculationType === 'exclusive') {
      const gstAmount = (amount * gstRate) / 100;
      const totalAmount = amount + gstAmount;
      return {
        baseAmount: amount,
        gstAmount: Math.round(gstAmount),
        totalAmount: Math.round(totalAmount),
        cgst: Math.round(gstAmount / 2),
        sgst: Math.round(gstAmount / 2)
      };
    } else {
      const baseAmount = (amount * 100) / (100 + gstRate);
      const gstAmount = amount - baseAmount;
      return {
        baseAmount: Math.round(baseAmount),
        gstAmount: Math.round(gstAmount),
        totalAmount: amount,
        cgst: Math.round(gstAmount / 2),
        sgst: Math.round(gstAmount / 2)
      };
    }
  };

  const result = calculateGST();
  const gstPercentage = (result.gstAmount / result.totalAmount) * 100;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="GST Calculator"
        description="Calculate GST inclusive and exclusive amounts"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">GST Details</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">Calculation Type</label>
                  <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                    <button
                      onClick={() => setCalculationType('exclusive')}
                      className={`whitespace-nowrap flex-1 px-4 py-2 text-sm rounded-md transition-colors cursor-pointer ${
                        calculationType === 'exclusive' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      GST Exclusive
                    </button>
                    <button
                      onClick={() => setCalculationType('inclusive')}
                      className={`whitespace-nowrap flex-1 px-4 py-2 text-sm rounded-md transition-colors cursor-pointer ${
                        calculationType === 'inclusive' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      GST Inclusive
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    {calculationType === 'exclusive' 
                      ? 'Add GST to the base amount' 
                      : 'Extract GST from the total amount'}
                  </p>
                </div>

                <SliderInput
                  label={calculationType === 'exclusive' ? 'Base Amount' : 'Total Amount'}
                  value={amount}
                  min={100}
                  max={1000000}
                  step={100}
                  onChange={setAmount}
                  presets={[1000, 5000, 10000, 50000]}
                  formatValue={(v) => `₹${v.toLocaleString('en-IN')}`}
                  color="blue"
                />

                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">GST Rate</label>
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    {[5, 12, 18, 28].map((rate) => (
                      <button
                        key={rate}
                        onClick={() => setGstRate(rate)}
                        className={`whitespace-nowrap px-3 py-2 text-sm rounded-lg border transition-colors cursor-pointer ${
                          gstRate === rate
                            ? 'bg-green-600 dark:bg-green-500 text-white border-green-600 dark:border-green-500'
                            : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-green-600 dark:hover:border-green-500'
                        }`}
                      >
                        {rate}%
                      </button>
                    ))}
                  </div>
                  <SliderInput
                    label=""
                    value={gstRate}
                    min={0}
                    max={28}
                    step={0.5}
                    onChange={setGstRate}
                    unit="%"
                    color="green"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">GST Breakdown</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-slate-600 dark:text-slate-400">CGST ({gstRate / 2}%)</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">₹{result.cgst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-slate-600 dark:text-slate-400">SGST ({gstRate / 2}%)</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">₹{result.sgst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-600 dark:text-slate-400">Total GST</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">₹{result.gstAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-green-600 to-green-800 dark:from-green-700 dark:to-green-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-center mb-6">
                <div className="text-sm opacity-90 mb-1">Total Amount</div>
                <div className="text-4xl font-bold">₹{result.totalAmount.toLocaleString('en-IN')}</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-xs opacity-90 mb-1">Base Amount</div>
                  <div className="text-xl font-semibold">₹{result.baseAmount.toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-xs opacity-90 mb-1">GST Amount</div>
                  <div className="text-xl font-semibold">₹{result.gstAmount.toLocaleString('en-IN')}</div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Amount Distribution</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 dark:text-slate-400">Base Amount</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">{(100 - gstPercentage).toFixed(1)}%</span>
                  </div>
                  <div className="h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-end pr-3 text-white text-xs font-medium"
                      style={{ width: `${100 - gstPercentage}%` }}
                    >
                      ₹{result.baseAmount.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 dark:text-slate-400">GST Amount</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">{gstPercentage.toFixed(1)}%</span>
                  </div>
                  <div className="h-8 bg-green-100 dark:bg-green-900/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-600 dark:bg-green-500 rounded-full flex items-center justify-end pr-3 text-white text-xs font-medium"
                      style={{ width: `${gstPercentage}%` }}
                    >
                      ₹{result.gstAmount.toLocaleString('en-IN')}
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
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">GST Rates in India</h4>
                  <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                    <li>• 5% - Essential goods and services</li>
                    <li>• 12% - Standard goods and services</li>
                    <li>• 18% - Most goods and services</li>
                    <li>• 28% - Luxury items and sin goods</li>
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
