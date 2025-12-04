'use client';

import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useState } from 'react';

export default function CalculatorsPage() {
  const [activeTab, setActiveTab] = useState('all');

  const calculators = [
    {
      name: 'EMI Calculator',
      desc: 'Calculate monthly loan payments',
      icon: 'ri-calculator-line',
      href: '/calculators/emi',
      color: 'blue'
    },
    {
      name: 'Loan Pre-closure',
      desc: 'Part-payment & closure analysis',
      icon: 'ri-money-rupee-circle-line',
      href: '/calculators/loan-preclosure',
      color: 'green'
    },
    {
      name: 'Vehicle TCO',
      desc: 'Car, bike & EV total cost',
      icon: 'ri-car-line',
      href: '/calculators/vehicle-tco',
      color: 'orange'
    },
    {
      name: 'Rent vs Buy',
      desc: 'Compare renting vs buying',
      icon: 'ri-home-line',
      href: '/calculators/rent-vs-buy',
      color: 'purple'
    },
    {
      name: 'SIP Calculator',
      desc: 'Systematic investment planning',
      icon: 'ri-line-chart-line',
      href: '/calculators/sip',
      color: 'indigo'
    },
    {
      name: 'Retirement Planner',
      desc: 'Plan your retirement corpus',
      icon: 'ri-user-heart-line',
      href: '/calculators/retirement',
      color: 'pink'
    },
    {
      name: 'SWP Calculator',
      desc: 'Systematic withdrawal plan',
      icon: 'ri-wallet-line',
      href: '/calculators/swp',
      color: 'teal'
    },
    {
      name: 'GST Calculator',
      desc: 'Calculate GST on products',
      icon: 'ri-percent-line',
      href: '/calculators/gst',
      color: 'red'
    },
    {
      name: 'ROI Calculator',
      desc: 'Return on investment',
      icon: 'ri-funds-line',
      href: '/calculators/roi',
      color: 'yellow'
    },
    {
      name: 'Stock Returns',
      desc: 'Calculate stock returns',
      icon: 'ri-stock-line',
      href: '/calculators/stock-returns',
      color: 'cyan'
    },
  ];

  const colorClasses = {
    blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800',
    orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800',
    purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800',
    indigo: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800',
    pink: 'bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-800',
    teal: 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-800',
    red: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800',
    yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
    cyan: 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-800',
  };

  const tabs = [
    { id: 'all', label: 'All', icon: 'ri-calculator-line' },
    { id: 'loans', label: 'Loans', icon: 'ri-money-rupee-circle-line' },
    { id: 'vehicles', label: 'Vehicles', icon: 'ri-car-line' },
    { id: 'real-estate', label: 'Real Estate', icon: 'ri-home-line' },
    { id: 'investments', label: 'Investments', icon: 'ri-line-chart-line' },
    { id: 'retirement', label: 'Retirement', icon: 'ri-user-heart-line' },
    { id: 'taxes', label: 'Taxes', icon: 'ri-percent-line' },
    { id: 'stocks', label: 'Stocks', icon: 'ri-stock-line' },
  ];

  const filteredCalculators = calculators.filter((calc) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'loans') return ['EMI Calculator', 'Loan Pre-closure'].includes(calc.name);
    if (activeTab === 'vehicles') return ['Vehicle TCO'].includes(calc.name);
    if (activeTab === 'real-estate') return ['Rent vs Buy'].includes(calc.name);
    if (activeTab === 'investments') return ['SIP Calculator'].includes(calc.name);
    if (activeTab === 'retirement') return ['Retirement Planner'].includes(calc.name);
    if (activeTab === 'taxes') return ['GST Calculator'].includes(calc.name);
    if (activeTab === 'stocks') return ['Stock Returns'].includes(calc.name);
    return false;
  });

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">EMIdaddy</span>
            <Image 
              src="https://static.readdy.ai/image/dbeb91d70bf7c7ea8c36eb3ec2049dba/88a435199b08821e99f6af37a151b749.png" 
              alt="Logo" 
              width={40} 
              height={40} 
              className="rounded-lg" 
            />
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className="w-10 h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
              <i className="ri-close-line text-2xl"></i>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-24">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">All Calculators</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Choose from our comprehensive collection of financial calculators</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden mb-12">
          <div className="border-b border-slate-200 dark:border-slate-700">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  <i className={`${tab.icon} text-lg`}></i>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCalculators.map((calc, index) => (
                <Link
                  key={index}
                  href={calc.href}
                  className="group flex items-start gap-5 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg transition-all cursor-pointer bg-white dark:bg-slate-800/50"
                >
                  <div className={`w-14 h-14 flex items-center justify-center ${colorClasses[calc.color as keyof typeof colorClasses]} rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform border`}>
                    <i className={`${calc.icon} text-2xl`}></i>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-1.5 text-lg">{calc.name}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{calc.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-400 rounded-xl p-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 flex items-center justify-center bg-blue-500 dark:bg-blue-600 rounded-full flex-shrink-0">
              <i className="ri-information-line text-2xl text-white"></i>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">All Calculations are Private</h4>
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                Your financial data never leaves your device. All calculations happen locally in your browser, ensuring complete privacy and security.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 dark:bg-black text-slate-300 dark:text-slate-400 px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Loan Calculators</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/emi" className="hover:text-white transition-colors cursor-pointer">EMI Calculator</Link></li>
                <li><Link href="/calculators/loan-preclosure" className="hover:text-white transition-colors cursor-pointer">Loan Pre-closure</Link></li>
                <li><Link href="/calculators/prepayment" className="hover:text-white transition-colors cursor-pointer">Prepayment Calculator</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Investment Calculators</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/sip" className="hover:text-white transition-colors cursor-pointer">SIP Calculator</Link></li>
                <li><Link href="/calculators/swp" className="hover:text-white transition-colors cursor-pointer">SWP Calculator</Link></li>
                <li><Link href="/calculators/retirement" className="hover:text-white transition-colors cursor-pointer">Retirement Planner</Link></li>
                <li><Link href="/calculators/roi" className="hover:text-white transition-colors cursor-pointer">ROI Calculator</Link></li>
                <li><Link href="/calculators/stock-returns" className="hover:text-white transition-colors cursor-pointer">Stock Returns</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Property & Vehicle</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/rent-vs-buy" className="hover:text-white transition-colors cursor-pointer">Rent vs Buy</Link></li>
                <li><Link href="/calculators/tco" className="hover:text-white transition-colors cursor-pointer">Vehicle TCO</Link></li>
                <li><Link href="/calculators/vehicle-tco" className="hover:text-white transition-colors cursor-pointer">Vehicle TCO Comparison</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Other Tools</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/gst" className="hover:text-white transition-colors cursor-pointer">GST Calculator</Link></li>
                <li><Link href="/calculators" className="hover:text-white transition-colors cursor-pointer">All Calculators</Link></li>
                <li><Link href="/decisions/affordability" className="hover:text-white transition-colors cursor-pointer">Affordability Check</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors cursor-pointer">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/learn" className="hover:text-white transition-colors cursor-pointer">Learn</Link></li>
                <li><Link href="/tools" className="hover:text-white transition-colors cursor-pointer">Tools & Resources</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors cursor-pointer">About Us</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors cursor-pointer">Privacy Policy</Link></li>
                <li><Link href="/partner" className="hover:text-white transition-colors cursor-pointer">Partner With Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2024 EMIdaddy. All rights reserved.</p>
            <Link href="https://readdy.ai/?origin=logo" target="_blank" className="hover:text-white transition-colors cursor-pointer">Made with Readdy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
