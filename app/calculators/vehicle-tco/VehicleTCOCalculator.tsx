'use client';

import { useState } from 'react';
import CalculatorHeader from '@/components/ui/CalculatorHeader';
import SliderInput from '@/components/ui/SliderInput';
import { calculateVehicleTCO } from '@/lib/calculators/vehicleTCOCalculator';

export default function VehicleTCOCalculator() {
  const [evPrice, setEvPrice] = useState(1500000);
  const [petrolPrice, setPetrolPrice] = useState(1200000);
  const [dieselPrice, setDieselPrice] = useState(1300000);
  const [kmPerYear, setKmPerYear] = useState(15000);
  const [years, setYears] = useState(5);
  const [electricityRate, setElectricityRate] = useState(8);
  const [petrolRate, setPetrolRate] = useState(100);
  const [dieselRate, setDieselRate] = useState(90);

  const evResult = calculateVehicleTCO('ev', evPrice, kmPerYear, years, electricityRate);
  const petrolResult = calculateVehicleTCO('petrol', petrolPrice, kmPerYear, years, petrolRate);
  const dieselResult = calculateVehicleTCO('diesel', dieselPrice, kmPerYear, years, dieselRate);

  const results = [
    { ...evResult, color: 'green', icon: 'ri-charging-pile-2-line' },
    { ...petrolResult, color: 'amber', icon: 'ri-gas-station-line' },
    { ...dieselResult, color: 'blue', icon: 'ri-oil-line' }
  ].sort((a, b) => a.totalCost - b.totalCost);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <CalculatorHeader 
        title="Vehicle TCO Comparison"
        description="Compare EV, Petrol, and Diesel total ownership costs"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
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

              <SliderInput
                label="Diesel Car Price"
                value={dieselPrice}
                min={500000}
                max={5000000}
                step={50000}
                onChange={setDieselPrice}
                formatValue={(v) => `₹${(v / 100000).toFixed(1)}L`}
                color="blue"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Usage & Fuel Costs</h3>
            
            <div className="space-y-6">
              <SliderInput
                label="Annual Distance"
                value={kmPerYear}
                min={5000}
                max={50000}
                step={1000}
                onChange={setKmPerYear}
                unit=" km"
                color="purple"
              />

              <SliderInput
                label="Ownership Period"
                value={years}
                min={1}
                max={15}
                step={1}
                onChange={setYears}
                unit=" years"
                color="indigo"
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

              <SliderInput
                label="Diesel Price"
                value={dieselRate}
                min={70}
                max={140}
                step={5}
                onChange={setDieselRate}
                unit=" ₹/L"
                color="blue"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {results.map((result, index) => (
            <div
              key={result.type}
              className={`bg-gradient-to-br from-${result.color}-600 to-${result.color}-700 dark:from-${result.color}-700 dark:to-${result.color}-800 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden`}
            >
              {index === 0 && (
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                  Best Value
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-lg">
                  <i className={`${result.icon} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-semibold capitalize">{result.type}</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className={`text-${result.color}-100`}>Purchase Price</span>
                  <span className="font-semibold">₹{(result.purchasePrice / 100000).toFixed(1)}L</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`text-${result.color}-100`}>Running Cost</span>
                  <span className="font-semibold">₹{Math.round(result.runningCost / 1000)}K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`text-${result.color}-100`}>Maintenance</span>
                  <span className="font-semibold">₹{Math.round(result.maintenanceCost / 1000)}K</span>
                </div>
                <div className={`pt-3 border-t border-${result.color}-400/30`}>
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Total Cost</span>
                    <span className="text-2xl font-bold">₹{(result.totalCost / 100000).toFixed(1)}L</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-400 rounded-xl p-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 flex items-center justify-center bg-blue-500 dark:bg-blue-600 rounded-full flex-shrink-0">
              <i className="ri-lightbulb-line text-2xl text-white"></i>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">TCO Analysis</h4>
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                Total Cost of Ownership (TCO) includes purchase price, fuel costs, maintenance, and other expenses over the ownership period. 
                {results[0].type === 'ev' && ' EVs typically have lower running and maintenance costs despite higher initial prices.'}
                {results[0].type === 'diesel' && ' Diesel vehicles are often more economical for high-mileage users.'}
                {results[0].type === 'petrol' && ' Petrol vehicles offer a balance between purchase price and running costs.'}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
