'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';

export default function TCOCalculator() {
  const [evPrice, setEvPrice] = useState(1500000);
  const [petrolPrice, setPetrolPrice] = useState(1200000);
  const [kmPerYear, setKmPerYear] = useState(15000);
  const [years, setYears] = useState(5);
  const [electricityRate, setElectricityRate] = useState(8);
  const [petrolRate, setPetrolRate] = useState(100);

  const evEfficiency = 6;
  const petrolEfficiency = 15;

  const evRunningCost = (kmPerYear / evEfficiency) * electricityRate * years;
  const petrolRunningCost = (kmPerYear / petrolEfficiency) * petrolRate * years;

  const evMaintenance = 20000 * years;
  const petrolMaintenance = 40000 * years;

  const evTotalCost = evPrice + evRunningCost + evMaintenance;
  const petrolTotalCost = petrolPrice + petrolRunningCost + petrolMaintenance;

  const savings = petrolTotalCost - evTotalCost;
  const breakEvenYears = (evPrice - petrolPrice) / ((petrolRunningCost + petrolMaintenance - evRunningCost - evMaintenance) / years);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="Vehicle TCO Calculator"
        description="Compare EV vs Petrol total cost of ownership"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Vehicle Prices</h3>
              
              <div className="space-y-6">
                <SliderInput
                  label="EV Price"
                  value={evPrice}
                  min={500000}
                  max={5000000}
                  step={50000}
                  onChange={setEvPrice}
                  formatValue={(v) => `₹${(v / 100000).toFixed(1)}L`}
                  color="green"
                />

                <SliderInput
                  label="Petrol Car Price"
                  value={petrolPrice}
                  min={500000}
                  max={5000000}
                  step={50000}
                  onChange={setPetrolPrice}
                  formatValue={(v) => `₹${(v / 100000).toFixed(1)}L`}
                  color="amber"
                />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Usage & Costs</h3>
              
              <div className="space-y-6">
                <SliderInput
                  label="Annual Distance"
                  value={kmPerYear}
                  min={5000}
                  max={50000}
                  step={1000}
                  onChange={setKmPerYear}
                  unit=" km"
                  color="blue"
                />

                <SliderInput
                  label="Ownership Period"
                  value={years}
                  min={1}
                  max={15}
                  step={1}
                  onChange={setYears}
                  unit=" years"
                  color="purple"
                />

                <SliderInput
                  label="Electricity Rate"
                  value={electricityRate}
                  min={5}
                  max={15}
                  step={0.5}
                  onChange={setElectricityRate}
                  unit=" ₹/kWh"
                  color="green"
                />

                <SliderInput
                  label="Petrol Price"
                  value={petrolRate}
                  min={80}
                  max={150}
                  step={5}
                  onChange={setPetrolRate}
                  unit=" ₹/L"
                  color="amber"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-green-600 to-green-700 dark:from-green-700 dark:to-green-800 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-lg">
                  <i className="ri-charging-pile-2-line text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold">Electric Vehicle</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-green-100">Purchase Price</span>
                  <span className="font-semibold">₹{(evPrice / 100000).toFixed(1)}L</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-100">Running Cost ({years}y)</span>
                  <span className="font-semibold">₹{Math.round(evRunningCost / 1000)}K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-100">Maintenance ({years}y)</span>
                  <span className="font-semibold">₹{Math.round(evMaintenance / 1000)}K</span>
                </div>
                <div className="pt-3 border-t border-green-400/30">
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Total Cost</span>
                    <span className="text-2xl font-bold">₹{(evTotalCost / 100000).toFixed(1)}L</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-600 to-amber-700 dark:from-amber-700 dark:to-amber-800 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-lg">
                  <i className="ri-gas-station-line text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold">Petrol Vehicle</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-amber-100">Purchase Price</span>
                  <span className="font-semibold">₹{(petrolPrice / 100000).toFixed(1)}L</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-amber-100">Running Cost ({years}y)</span>
                  <span className="font-semibold">₹{Math.round(petrolRunningCost / 1000)}K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-amber-100">Maintenance ({years}y)</span>
                  <span className="font-semibold">₹{Math.round(petrolMaintenance / 1000)}K</span>
                </div>
                <div className="pt-3 border-t border-amber-400/30">
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Total Cost</span>
                    <span className="text-2xl font-bold">₹{(petrolTotalCost / 100000).toFixed(1)}L</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={`${savings > 0 ? 'bg-green-50 dark:bg-green-900/20 border-green-500 dark:border-green-400' : 'bg-amber-50 dark:bg-amber-900/20 border-amber-500 dark:border-amber-400'} border-l-4 rounded-xl p-6`}>
              <div className="flex gap-4">
                <div className={`w-12 h-12 flex items-center justify-center ${savings > 0 ? 'bg-green-500 dark:bg-green-600' : 'bg-amber-500 dark:bg-amber-600'} rounded-full flex-shrink-0`}>
                  <i className="ri-funds-line text-2xl text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                    {savings > 0 ? 'EV Saves Money!' : 'Petrol is Cheaper'}
                  </h4>
                  <p className={`${savings > 0 ? 'text-green-700 dark:text-green-300' : 'text-amber-700 dark:text-amber-300'} text-sm mb-2`}>
                    {savings > 0 
                      ? `You save ₹${Math.abs(Math.round(savings / 1000))}K with EV over ${years} years`
                      : `Petrol car is cheaper by ₹${Math.abs(Math.round(savings / 1000))}K over ${years} years`
                    }
                  </p>
                  {savings > 0 && breakEvenYears > 0 && (
                    <p className="text-slate-700 dark:text-slate-300 text-sm">
                      Break-even point: {breakEvenYears.toFixed(1)} years
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
