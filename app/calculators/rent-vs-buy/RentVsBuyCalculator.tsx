'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function RentVsBuyCalculator() {
  const [propertyPrice, setPropertyPrice] = useState(5000000);
  const [loanTenure, setLoanTenure] = useState(20);
  const [monthlyRent, setMonthlyRent] = useState(25000);
  const [appreciation, setAppreciation] = useState(5);
  const [commuteCostDiff, setCommuteCostDiff] = useState(3000);
  const [lifestyleCost, setLifestyleCost] = useState(5000);
  const [includeInvestment, setIncludeInvestment] = useState(true);
  const [timeHorizon, setTimeHorizon] = useState(10);

  const interestRate = 8.5;
  const downPayment = propertyPrice * 0.2;
  const loanAmount = propertyPrice - downPayment;
  
  const monthlyInterest = interestRate / 12 / 100;
  const numPayments = loanTenure * 12;
  const emi = (loanAmount * monthlyInterest * Math.pow(1 + monthlyInterest, numPayments)) / 
               (Math.pow(1 + monthlyInterest, numPayments) - 1);

  const maintenanceCost = propertyPrice * 0.01 / 12;
  const propertyTax = propertyPrice * 0.005 / 12;
  const totalMonthlyBuyCost = emi + maintenanceCost + propertyTax;

  const totalMonthlyRentCost = monthlyRent + commuteCostDiff + lifestyleCost;

  const futurePropertyValue = propertyPrice * Math.pow(1 + appreciation / 100, timeHorizon);
  
  const totalBuyCost = (totalMonthlyBuyCost * timeHorizon * 12) + downPayment;
  const totalRentCost = totalMonthlyRentCost * timeHorizon * 12;

  const buyNPV = futurePropertyValue - totalBuyCost;
  
  let rentNPV = -totalRentCost;
  if (includeInvestment) {
    const monthlyInvestment = downPayment / (timeHorizon * 12) + (totalMonthlyBuyCost - totalMonthlyRentCost);
    if (monthlyInvestment > 0) {
      const investmentReturn = 12;
      const months = timeHorizon * 12;
      const monthlyRate = investmentReturn / 12 / 100;
      const futureValue = monthlyInvestment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
      const downPaymentGrowth = downPayment * Math.pow(1 + investmentReturn / 100, timeHorizon);
      rentNPV = futureValue + downPaymentGrowth - totalRentCost;
    }
  }

  const [emotionalFactors, setEmotionalFactors] = useState({
    stability: false,
    customization: false,
    schools: false,
    socialLife: false,
    flexibility: false,
    investment: false
  });

  const toggleFactor = (factor: keyof typeof emotionalFactors) => {
    setEmotionalFactors(prev => ({ ...prev, [factor]: !prev[factor] }));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <Image src="https://static.readdy.ai/image/dbeb91d70bf7c7ea8c36eb3ec2049dba/2a78244fb8e30a47c4d1a6f9deeec5c1.png" alt="Logo" width={40} height={40} className="rounded-lg" />
            <span className="text-xl font-semibold text-slate-900 dark:text-white">EMIdaddy</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/calculators" className="w-10 h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
              <i className="ri-close-line text-2xl"></i>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-32">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mb-2">
            Rent vs Buy Calculator
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Compare financial & lifestyle costs of renting vs buying a home
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Property & Loan Details</h3>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Property Price
            </label>
            <div className="flex gap-2 mb-3">
              {[3000000, 5000000, 7500000, 10000000].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setPropertyPrice(preset)}
                  className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 hover:border-green-400 dark:hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors whitespace-nowrap text-slate-700 dark:text-slate-300"
                >
                  ₹{preset / 100000}L
                </button>
              ))}
            </div>
            <input
              type="range"
              min="2000000"
              max="20000000"
              step="100000"
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-600 dark:accent-green-500"
            />
            <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
              ₹{(propertyPrice / 100000).toFixed(1)}L
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Loan Tenure (years)
              </label>
              <input
                type="range"
                min="5"
                max="30"
                step="5"
                value={loanTenure}
                onChange={(e) => setLoanTenure(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-600 dark:accent-green-500"
              />
              <div className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                {loanTenure} years
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Monthly Rent
              </label>
              <input
                type="range"
                min="10000"
                max="100000"
                step="5000"
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600 dark:accent-blue-500"
              />
              <div className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                ₹{monthlyRent.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Expected Appreciation (% per year)
              </label>
              <input
                type="range"
                min="0"
                max="15"
                step="0.5"
                value={appreciation}
                onChange={(e) => setAppreciation(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-600 dark:accent-green-500"
              />
              <div className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                {appreciation}%
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Analysis Period (years)
              </label>
              <input
                type="range"
                min="5"
                max="30"
                step="5"
                value={timeHorizon}
                onChange={(e) => setTimeHorizon(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-600 dark:accent-green-500"
              />
              <div className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                {timeHorizon} years
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Lifestyle Costs</h3>
          
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Monthly Commute Cost Difference
                <button className="ml-2 w-4 h-4 inline-flex items-center justify-center">
                  <i className="ri-information-line text-slate-400 dark:text-slate-500"></i>
                </button>
              </label>
              <input
                type="range"
                min="0"
                max="10000"
                step="500"
                value={commuteCostDiff}
                onChange={(e) => setCommuteCostDiff(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-600 dark:accent-amber-500"
              />
              <div className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                ₹{commuteCostDiff.toLocaleString('en-IN')}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Lifestyle Cost Adjustment
                <button className="ml-2 w-4 h-4 inline-flex items-center justify-center">
                  <i className="ri-information-line text-slate-400 dark:text-slate-500"></i>
                </button>
              </label>
              <input
                type="range"
                min="0"
                max="20000"
                step="1000"
                value={lifestyleCost}
                onChange={(e) => setLifestyleCost(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-600 dark:accent-amber-500"
              />
              <div className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                ₹{lifestyleCost.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Investment Alternative</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Include returns from investing saved rent</p>
            </div>
            <button
              onClick={() => setIncludeInvestment(!includeInvestment)}
              className={`w-14 h-8 rounded-full transition-colors relative cursor-pointer ${
                includeInvestment ? 'bg-green-600 dark:bg-green-500' : 'bg-slate-300 dark:bg-slate-600'
              }`}
            >
              <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-transform ${
                includeInvestment ? 'translate-x-7' : 'translate-x-1'
              }`}></div>
            </button>
          </div>
          {includeInvestment && (
            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
              <p className="text-sm text-green-800 dark:text-green-300">
                Assuming 12% annual return on investments made from down payment and monthly savings difference
              </p>
            </div>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-6">
          <div className="bg-green-600 dark:bg-green-700 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full">
                <i className="ri-home-4-line text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold">Buy</h3>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-green-100">Down Payment</span>
                <span className="font-semibold">₹{(downPayment / 100000).toFixed(1)}L</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-100">Monthly EMI</span>
                <span className="font-semibold">₹{emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-100">Maintenance + Tax</span>
                <span className="font-semibold">₹{(maintenanceCost + propertyTax).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/20">
                <span className="text-green-100">Total Monthly</span>
                <span className="text-2xl font-bold">₹{totalMonthlyBuyCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-green-100 text-sm mb-1">Net Position ({timeHorizon}Y)</div>
              <div className="text-2xl font-bold">₹{(buyNPV / 100000).toFixed(1)}L</div>
              <div className="text-green-100 text-sm mt-2">
                Property value: ₹{(futurePropertyValue / 100000).toFixed(1)}L
              </div>
            </div>
          </div>

          <div className="bg-blue-600 dark:bg-blue-700 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full">
                <i className="ri-key-line text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold">Rent</h3>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-blue-100">Monthly Rent</span>
                <span className="font-semibold">₹{monthlyRent.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100">Commute Difference</span>
                <span className="font-semibold">₹{commuteCostDiff.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100">Lifestyle Adjustment</span>
                <span className="font-semibold">₹{lifestyleCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/20">
                <span className="text-blue-100">Total Monthly</span>
                <span className="text-2xl font-bold">₹{totalMonthlyRentCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-blue-100 text-sm mb-1">Net Position ({timeHorizon}Y)</div>
              <div className="text-2xl font-bold">
                {includeInvestment ? `₹${(rentNPV / 100000).toFixed(1)}L` : `-₹${(totalRentCost / 100000).toFixed(1)}L`}
              </div>
              {includeInvestment && (
                <div className="text-blue-100 text-sm mt-2">
                  With investment returns
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={`${buyNPV > rentNPV ? 'bg-green-50 dark:bg-green-900/20 border-green-500 dark:border-green-600' : 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-600'} border-l-4 rounded-xl p-6 mb-6`}>
          <div className="flex gap-4">
            <div className={`w-12 h-12 flex items-center justify-center ${buyNPV > rentNPV ? 'bg-green-500 dark:bg-green-600' : 'bg-blue-500 dark:bg-blue-600'} rounded-full flex-shrink-0`}>
              <i className="ri-trophy-line text-2xl text-white"></i>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Financial Recommendation</h4>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-3">
                {buyNPV > rentNPV 
                  ? `Buying appears financially better by ₹${((buyNPV - rentNPV) / 100000).toFixed(1)}L over ${timeHorizon} years, assuming ${appreciation}% annual appreciation.`
                  : `Renting with investment appears better by ₹${((rentNPV - buyNPV) / 100000).toFixed(1)}L over ${timeHorizon} years, assuming 12% investment returns.`
                }
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                This is purely financial. Consider emotional factors below for a complete decision.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Emotional & Lifestyle Factors</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
            Check factors that matter to you. These are subjective and should weigh into your decision.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { key: 'stability', label: 'Long-term stability & roots', icon: 'ri-plant-line' },
              { key: 'customization', label: 'Freedom to customize home', icon: 'ri-paint-brush-line' },
              { key: 'schools', label: 'Proximity to good schools', icon: 'ri-school-line' },
              { key: 'socialLife', label: 'Social life & community', icon: 'ri-group-line' },
              { key: 'flexibility', label: 'Job flexibility & mobility', icon: 'ri-flight-takeoff-line' },
              { key: 'investment', label: 'Real estate as investment', icon: 'ri-line-chart-line' }
            ].map((factor) => (
              <button
                key={factor.key}
                onClick={() => toggleFactor(factor.key as keyof typeof emotionalFactors)}
                className={`p-4 rounded-xl border-2 transition-all text-left cursor-pointer ${
                  emotionalFactors[factor.key as keyof typeof emotionalFactors]
                    ? 'border-green-500 dark:border-green-400 bg-green-50 dark:bg-green-900/20'
                    : 'border-slate-200 dark:border-slate-600 hover:border-green-300 dark:hover:border-green-500'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 flex items-center justify-center rounded-full ${
                    emotionalFactors[factor.key as keyof typeof emotionalFactors]
                      ? 'bg-green-500 dark:bg-green-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                  }`}>
                    <i className={`${factor.icon} text-xl`}></i>
                  </div>
                  <span className="font-medium text-slate-900 dark:text-white">{factor.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 p-4 shadow-lg z-40">
        <div className="max-w-7xl mx-auto flex gap-3">
          <button className="flex-1 py-4 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap">
            <i className="ri-download-line mr-2"></i>
            Download Decision Report
          </button>
          <button className="flex-1 py-4 bg-green-600 dark:bg-green-500 text-white rounded-xl font-semibold hover:bg-green-700 dark:hover:bg-green-600 transition-all shadow-lg whitespace-nowrap">
            See Financing Options
          </button>
        </div>
      </div>
    </div>
  );
}