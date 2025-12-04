'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ui/ThemeToggle';
import UserMenu from '@/components/ui/UserMenu';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAllTools, setShowAllTools] = useState(false);
  const [activeTab, setActiveTab] = useState('loans');
  
  const [heroCalcType, setHeroCalcType] = useState<'emi' | 'tco' | 'rent' | 'sip'>('emi');
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(5);

  const [rentAmount, setRentAmount] = useState(25000);
  const [propertyPrice, setPropertyPrice] = useState(5000000);
  const [rentYears, setRentYears] = useState(10);

  const [sipAmount, setSipAmount] = useState(5000);
  const [sipRate, setSipRate] = useState(12);
  const [sipYears, setSipYears] = useState(10);

  const calculateEMI = () => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenure * 12;

    if (monthlyRate === 0) {
      return Math.round(principal / months);
    }

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  };

  const calculateRentVsBuy = () => {
    const totalRent = rentAmount * 12 * rentYears;
    const downPayment = propertyPrice * 0.2;
    const loanAmt = propertyPrice - downPayment;
    const monthlyRate = 8.5 / 12 / 100;
    const months = rentYears * 12;
    const emi = (loanAmt * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalEMI = emi * months;
    const totalBuyCost = downPayment + totalEMI;
    
    return {
      totalRent: Math.round(totalRent),
      totalBuyCost: Math.round(totalBuyCost),
      savings: Math.round(totalRent - totalBuyCost)
    };
  };

  const calculateSIP = () => {
    const monthlyRate = sipRate / 12 / 100;
    const months = sipYears * 12;
    const futureValue = sipAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const invested = sipAmount * months;
    const returns = futureValue - invested;
    
    return {
      invested: Math.round(invested),
      returns: Math.round(returns),
      total: Math.round(futureValue)
    };
  };

  const emiResult = calculateEMI();
  const rentVsBuyResult = calculateRentVsBuy();
  const sipResult = calculateSIP();

  const popularTools = [
    {
      title: 'EMI Calculator',
      description: 'Calculate monthly loan installments',
      icon: 'ri-calculator-line',
      color: 'bg-blue-600',
      href: '/calculators/emi'
    },
    {
      title: 'Vehicle TCO',
      description: 'Compare EV vs Fuel costs',
      icon: 'ri-car-line',
      color: 'bg-amber-600',
      href: '/calculators/tco'
    },
    {
      title: 'Rent vs Buy',
      description: 'Should you rent or buy property?',
      icon: 'ri-home-line',
      color: 'bg-green-600',
      href: '/calculators/rent-vs-buy'
    },
    {
      title: 'Prepayment',
      description: 'Calculate loan prepayment savings',
      icon: 'ri-money-rupee-circle-line',
      color: 'bg-purple-600',
      href: '/calculators/prepayment'
    }
  ];

  const calculators = [
    {
      name: 'EMI Calculator',
      desc: 'Calculate monthly loan installments',
      icon: 'ri-calculator-line',
      href: '/calculators/emi'
    },
    {
      name: 'Loan Pre-closure',
      desc: 'Calculate prepayment savings',
      icon: 'ri-money-rupee-circle-line',
      href: '/calculators/loan-preclosure'
    },
    {
      name: 'Prepayment Calculator',
      desc: 'Plan your loan prepayments',
      icon: 'ri-wallet-line',
      href: '/calculators/prepayment'
    },
    {
      name: 'Vehicle TCO',
      desc: 'Compare EV vs Fuel costs',
      icon: 'ri-car-line',
      href: '/calculators/vehicle-tco'
    },
    {
      name: 'Rent vs Buy',
      desc: 'Should you rent or buy property?',
      icon: 'ri-home-line',
      href: '/calculators/rent-vs-buy'
    },
    {
      name: 'SIP Calculator',
      desc: 'Plan mutual fund investments',
      icon: 'ri-line-chart-line',
      href: '/calculators/sip'
    },
    {
      name: 'Retirement Planner',
      desc: 'Plan retirement corpus',
      icon: 'ri-user-heart-line',
      href: '/calculators/retirement'
    },
    {
      name: 'SWP Calculator',
      desc: 'Systematic withdrawal planning',
      icon: 'ri-wallet-3-line',
      href: '/calculators/swp'
    },
    {
      name: 'GST Calculator',
      desc: 'Calculate GST on products',
      icon: 'ri-file-text-line',
      href: '/calculators/gst'
    },
    {
      name: 'ROI Calculator',
      desc: 'Calculate return on investment',
      icon: 'ri-percent-line',
      href: '/calculators/roi'
    },
    {
      name: 'Stock Returns',
      desc: 'Calculate stock returns',
      icon: 'ri-stock-line',
      href: '/calculators/stock-returns'
    }
  ];

  const decisions = [
    {
      title: 'Can I Afford This?',
      desc: 'Check if you can afford a purchase',
      icon: 'ri-question-line',
      href: '/decisions/affordability',
      color: 'bg-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Vehicle Advisor',
      desc: 'Get personalized vehicle recommendations',
      icon: 'ri-car-line',
      href: '/decisions/vehicle-advisor',
      color: 'bg-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      title: 'Loan Offers',
      desc: 'Compare best loan offers for you',
      icon: 'ri-bank-line',
      href: '#',
      color: 'bg-blue-600',
      bgColor: 'bg-blue-50'
    }
  ];

  const calculatorTabs = [
    {
      id: 'loans',
      label: 'Loans & EMI',
      icon: 'ri-bank-card-line',
      calculators: [
        {
          title: 'EMI Calculator',
          description: 'Calculate monthly loan installments',
          icon: 'ri-calculator-line',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
          href: '/calculators/emi'
        },
        {
          title: 'Loan Pre-closure',
          description: 'Calculate prepayment savings',
          icon: 'ri-money-rupee-circle-line',
          color: 'text-purple-600',
          bgColor: 'bg-purple-50',
          href: '/calculators/loan-preclosure'
        },
        {
          title: 'Prepayment Calculator',
          description: 'Plan your loan prepayments',
          icon: 'ri-wallet-line',
          color: 'text-indigo-600',
          bgColor: 'bg-indigo-50',
          href: '/calculators/prepayment'
        }
      ]
    },
    {
      id: 'property',
      label: 'Property',
      icon: 'ri-home-line',
      calculators: [
        {
          title: 'Rent vs Buy',
          description: 'Should you rent or buy property?',
          icon: 'ri-home-line',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          href: '/calculators/rent-vs-buy'
        }
      ]
    },
    {
      id: 'vehicles',
      label: 'Vehicles',
      icon: 'ri-car-line',
      calculators: [
        {
          title: 'Vehicle TCO',
          description: 'Compare EV vs Fuel costs',
          icon: 'ri-car-line',
          color: 'text-amber-600',
          bgColor: 'bg-amber-50',
          href: '/calculators/vehicle-tco'
        }
      ]
    },
    {
      id: 'investments',
      label: 'Investments',
      icon: 'ri-line-chart-line',
      calculators: [
        {
          title: 'SIP Calculator',
          description: 'Plan your mutual fund investments',
          icon: 'ri-line-chart-line',
          color: 'text-indigo-600',
          bgColor: 'bg-indigo-50',
          href: '/calculators/sip'
        },
        {
          title: 'Retirement Planner',
          description: 'Plan for your retirement corpus',
          icon: 'ri-user-heart-line',
          color: 'text-rose-600',
          bgColor: 'bg-rose-50',
          href: '/calculators/retirement'
        },
        {
          title: 'SWP Calculator',
          description: 'Systematic withdrawal planning',
          icon: 'ri-wallet-line',
          color: 'text-cyan-600',
          bgColor: 'bg-cyan-50',
          href: '/calculators/swp'
        },
        {
          title: 'ROI Calculator',
          description: 'Calculate return on investment',
          icon: 'ri-percent-line',
          color: 'text-teal-600',
          bgColor: 'bg-teal-50',
          href: '/calculators/roi'
        },
        {
          title: 'Stock Returns',
          description: 'Calculate stock investment returns',
          icon: 'ri-stock-line',
          color: 'text-violet-600',
          bgColor: 'bg-violet-50',
          href: '/calculators/stock-returns'
        }
      ]
    },
    {
      id: 'taxes',
      label: 'Taxes & GST',
      icon: 'ri-file-text-line',
      calculators: [
        {
          title: 'GST Calculator',
          description: 'Calculate GST on products',
          icon: 'ri-file-text-line',
          color: 'text-orange-600',
          bgColor: 'bg-orange-50',
          href: '/calculators/gst'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors" suppressHydrationWarning={true}>
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 cursor-pointer flex-shrink-0">
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">EMIdaddy</span>
              <Image 
                src="https://static.readdy.ai/image/dbeb91d70bf7c7ea8c36eb3ec2049dba/88a435199b08821e99f6af37a151b749.png" 
                alt="Logo" 
                width={36} 
                height={36} 
                className="rounded-lg w-8 h-8 sm:w-10 sm:h-10" 
              />
            </Link>
            
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/calculators" className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors cursor-pointer whitespace-nowrap">
                Calculators
              </Link>
              <Link href="/decisions/affordability" className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors cursor-pointer whitespace-nowrap">
                Decisions
              </Link>
              <Link href="/dashboard" className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors cursor-pointer whitespace-nowrap">
                Dashboard
              </Link>
              <Link href="/learn" className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors cursor-pointer whitespace-nowrap">
                Learn
              </Link>
            </nav>

            <div className="flex items-center gap-1 sm:gap-2">
              <div className="hidden sm:block">
                <UserMenu />
              </div>
              <ThemeToggle />
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white dark:bg-slate-900 overflow-y-auto lg:hidden" style={{ top: '64px' }}>
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="sm:hidden mb-6 pb-6 border-b border-slate-200 dark:border-slate-700">
              <UserMenu />
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Calculators</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {calculators.map((calc) => (
                  <Link
                    key={calc.name}
                    href={calc.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900/30 rounded-lg flex-shrink-0">
                      <i className={`${calc.icon} text-2xl text-blue-600 dark:text-blue-400`}></i>
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900 dark:text-white truncate">{calc.name}</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 truncate">{calc.desc}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Decisions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {decisions.map((decision) => (
                  <Link
                    key={decision.title}
                    href={decision.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 flex items-center justify-center bg-orange-100 dark:bg-orange-900/30 rounded-lg flex-shrink-0">
                      <i className={`${decision.icon} text-2xl text-orange-600 dark:text-orange-400`}></i>
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900 dark:text-white truncate">{decision.title}</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 truncate">{decision.desc}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowAllTools(true);
                }}
                className="block w-full py-3 text-center bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                View All Tools
              </button>
            </div>
          </div>
        </div>
      )}

      <main>
        <section className="max-w-7xl mx-auto px-4 py-6 sm:py-8 mb-8 sm:mb-16">
          <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-800 dark:via-slate-900 dark:to-black rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-5 flex items-center justify-center pointer-events-none">
              <Image 
                src="https://static.readdy.ai/image/dbeb91d70bf7c7ea8c36eb3ec2049dba/88a435199b08821e99f6af37a151b749.png" 
                alt="EMIdaddy Logo" 
                width={600} 
                height={600} 
                className="object-contain"
              />
            </div>

            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 p-6 sm:p-8 lg:p-12 relative z-10">
              <div className="flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 w-fit">
                  <Image 
                    src="https://static.readdy.ai/image/dbeb91d70bf7c7ea8c36eb3ec2049dba/88a435199b08821e99f6af37a151b749.png" 
                    alt="Logo" 
                    width={24} 
                    height={24} 
                    className="rounded w-5 h-5 sm:w-6 sm:h-6" 
                  />
                  <span className="text-white font-semibold text-xs sm:text-sm">EMIdaddy</span>
                </div>
                
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight">
                  Smart Financial<br />Calculators by<br />
                  <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">EMIdaddy</span>
                </h1>
                <p className="text-slate-300 text-base sm:text-lg mb-4 sm:mb-6">
                  Get instant calculations for loans, investments, and property decisions. Make informed financial choices faster with our trusted tools.
                </p>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  <Link href="/calculators" className="px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-slate-900 rounded-xl font-semibold hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap text-sm sm:text-base">
                    View All Calculators
                  </Link>
                  <Link href="/decisions/affordability" className="px-4 sm:px-6 py-2.5 sm:py-3 bg-slate-700 text-white border-2 border-slate-600 rounded-xl font-semibold hover:bg-slate-600 transition-colors cursor-pointer whitespace-nowrap text-sm sm:text-base">
                    Check Affordability
                  </Link>
                </div>
              </div>

              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl">
                <div className="grid grid-cols-4 gap-1 sm:gap-1.5 mb-4 sm:mb-6">
                  <button
                    onClick={() => setHeroCalcType('emi')}
                    className={`py-2 sm:py-2.5 px-1.5 sm:px-2 rounded-lg font-medium transition-all whitespace-nowrap text-xs ${
                      heroCalcType === 'emi'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <i className="ri-calculator-line block mb-0.5 sm:mb-1 text-base sm:text-lg"></i>
                    EMI
                  </button>
                  <button
                    onClick={() => setHeroCalcType('sip')}
                    className={`py-2 sm:py-2.5 px-1.5 sm:px-2 rounded-lg font-medium transition-all whitespace-nowrap text-xs ${
                      heroCalcType === 'sip'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <i className="ri-line-chart-line block mb-0.5 sm:mb-1 text-base sm:text-lg"></i>
                    SIP
                  </button>
                  <button
                    onClick={() => setHeroCalcType('rent')}
                    className={`py-2 sm:py-2.5 px-1.5 sm:px-2 rounded-lg font-medium transition-all whitespace-nowrap text-xs ${
                      heroCalcType === 'rent'
                        ? 'bg-green-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <i className="ri-home-line block mb-0.5 sm:mb-1 text-base sm:text-lg"></i>
                    Rent
                  </button>
                  <button
                    onClick={() => setHeroCalcType('tco')}
                    className={`py-2 sm:py-2.5 px-1.5 sm:px-2 rounded-lg font-medium transition-all whitespace-nowrap text-xs ${
                      heroCalcType === 'tco'
                        ? 'bg-amber-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <i className="ri-car-line block mb-0.5 sm:mb-1 text-base sm:text-lg"></i>
                    Car
                  </button>
                </div>

                {heroCalcType === 'emi' && (
                  <div className="space-y-4 sm:space-y-5">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-slate-700 text-sm font-medium">Loan Amount</label>
                        <input
                          type="number"
                          min="50000"
                          max="10000000"
                          step="50000"
                          value={loanAmount}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val)) setLoanAmount(val);
                          }}
                          onBlur={(e) => {
                            let val = Number(e.target.value);
                            if (isNaN(val)) val = loanAmount;
                            if (val < 50000) val = 50000;
                            if (val > 10000000) val = 10000000;
                            setLoanAmount(val);
                          }}
                          className="w-32 px-3 py-1 text-right text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="range"
                        min="50000"
                        max="10000000"
                        step="50000"
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-slate-700 text-sm font-medium">Interest Rate (% p.a.)</label>
                        <input
                          type="number"
                          min="5"
                          max="20"
                          step="0.05"
                          value={interestRate}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val)) setInterestRate(val);
                          }}
                          onBlur={(e) => {
                            let val = Number(e.target.value);
                            if (isNaN(val)) val = interestRate;
                            if (val < 5) val = 5;
                            if (val > 20) val = 20;
                            setInterestRate(val);
                          }}
                          className="w-20 px-3 py-1 text-right text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="20"
                        step="0.05"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-slate-700 text-sm font-medium">Tenure (Years)</label>
                        <input
                          type="number"
                          min="1"
                          max="30"
                          step="1"
                          value={tenure}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val)) setTenure(val);
                          }}
                          onBlur={(e) => {
                            let val = Number(e.target.value);
                            if (isNaN(val)) val = tenure;
                            if (val < 1) val = 1;
                            if (val > 30) val = 30;
                            setTenure(val);
                          }}
                          className="w-20 px-3 py-1 text-right text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="30"
                        step="1"
                        value={tenure}
                        onChange={(e) => setTenure(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                    </div>

                    <div className="bg-blue-600 rounded-xl p-6 mt-6">
                      <div className="text-blue-100 text-sm mb-1">Your Monthly EMI</div>
                      <div className="text-white text-4xl font-bold mb-3">₹{emiResult.toLocaleString('en-IN')}</div>
                      <div className="flex items-center gap-2 text-blue-100 text-sm">
                        <i className="ri-information-line"></i>
                        <span>Total Payment: ₹{(emiResult * tenure * 12).toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <Link 
                      href="/calculators/emi"
                      className="block w-full py-3 text-center bg-slate-100 dark:bg-slate-200 text-slate-900 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Advanced Calculator
                    </Link>
                  </div>
                )}

                {heroCalcType === 'sip' && (
                  <div className="space-y-4 sm:space-y-5">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-slate-700 text-sm font-medium">Monthly Investment</label>
                        <input
                          type="number"
                          min="500"
                          max="100000"
                          step="500"
                          value={sipAmount}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val)) setSipAmount(val);
                          }}
                          onBlur={(e) => {
                            let val = Number(e.target.value);
                            if (isNaN(val)) val = sipAmount;
                            if (val < 500) val = 500;
                            if (val > 100000) val = 100000;
                            setSipAmount(val);
                          }}
                          className="w-28 px-3 py-1 text-right text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="range"
                        min="500"
                        max="100000"
                        step="500"
                        value={sipAmount}
                        onChange={(e) => setSipAmount(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-slate-700 text-sm font-medium">Expected Return (% p.a.)</label>
                        <input
                          type="number"
                          min="8"
                          max="20"
                          step="0.05"
                          value={sipRate}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val)) setSipRate(val);
                          }}
                          onBlur={(e) => {
                            let val = Number(e.target.value);
                            if (isNaN(val)) val = sipRate;
                            if (val < 8) val = 8;
                            if (val > 20) val = 20;
                            setSipRate(val);
                          }}
                          className="w-20 px-3 py-1 text-right text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="range"
                        min="8"
                        max="20"
                        step="0.05"
                        value={sipRate}
                        onChange={(e) => setSipRate(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-slate-700 text-sm font-medium">Investment Period (Years)</label>
                        <input
                          type="number"
                          min="1"
                          max="30"
                          step="1"
                          value={sipYears}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val)) setSipYears(val);
                          }}
                          onBlur={(e) => {
                            let val = Number(e.target.value);
                            if (isNaN(val)) val = sipYears;
                            if (val < 1) val = 1;
                            if (val > 30) val = 30;
                            setSipYears(val);
                          }}
                          className="w-20 px-3 py-1 text-right text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="30"
                        step="1"
                        value={sipYears}
                        onChange={(e) => setSipYears(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>

                    <div className="bg-indigo-600 rounded-xl p-6 mt-6">
                      <div className="text-indigo-100 text-sm mb-1">Maturity Value</div>
                      <div className="text-white text-4xl font-bold mb-3">₹{sipResult.total.toLocaleString('en-IN')}</div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <div className="text-indigo-200">Invested</div>
                          <div className="text-white font-semibold">₹{sipResult.invested.toLocaleString('en-IN')}</div>
                        </div>
                        <div>
                          <div className="text-indigo-200">Returns</div>
                          <div className="text-white font-semibold">₹{sipResult.returns.toLocaleString('en-IN')}</div>
                        </div>
                      </div>
                    </div>

                    <Link 
                      href="/calculators/sip"
                      className="block w-full py-3 text-center bg-slate-100 dark:bg-slate-200 text-slate-900 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Advanced Calculator
                    </Link>
                  </div>
                )}

                {heroCalcType === 'rent' && (
                  <div className="space-y-4 sm:space-y-5">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-slate-700 text-sm font-medium">Monthly Rent</label>
                        <input
                          type="number"
                          min="5000"
                          max="100000"
                          step="1000"
                          value={rentAmount}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val)) setRentAmount(val);
                          }}
                          onBlur={(e) => {
                            let val = Number(e.target.value);
                            if (isNaN(val)) val = rentAmount;
                            if (val < 5000) val = 5000;
                            if (val > 100000) val = 100000;
                            setRentAmount(val);
                          }}
                          className="w-28 px-3 py-1 text-right text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:border-green-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="range"
                        min="5000"
                        max="100000"
                        step="1000"
                        value={rentAmount}
                        onChange={(e) => setRentAmount(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-slate-700 text-sm font-medium">Property Price</label>
                        <input
                          type="number"
                          min="1000000"
                          max="20000000"
                          step="100000"
                          value={propertyPrice}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val)) setPropertyPrice(val);
                          }}
                          onBlur={(e) => {
                            let val = Number(e.target.value);
                            if (isNaN(val)) val = propertyPrice;
                            if (val < 1000000) val = 1000000;
                            if (val > 20000000) val = 20000000;
                            setPropertyPrice(val);
                          }}
                          className="w-32 px-3 py-1 text-right text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:border-green-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="range"
                        min="1000000"
                        max="20000000"
                        step="100000"
                        value={propertyPrice}
                        onChange={(e) => setPropertyPrice(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-slate-700 text-sm font-medium">Time Period (Years)</label>
                        <input
                          type="number"
                          min="5"
                          max="30"
                          step="1"
                          value={rentYears}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val)) setRentYears(val);
                          }}
                          onBlur={(e) => {
                            let val = Number(e.target.value);
                            if (isNaN(val)) val = rentYears;
                            if (val < 5) val = 5;
                            if (val > 30) val = 30;
                            setRentYears(val);
                          }}
                          className="w-20 px-3 py-1 text-right text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:border-green-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="30"
                        step="1"
                        value={rentYears}
                        onChange={(e) => setRentYears(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                      />
                    </div>

                    <div className="bg-green-600 rounded-xl p-6 mt-6">
                      <div className="text-green-100 text-sm mb-3">Cost Comparison</div>
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div>
                          <div className="text-green-200 text-xs">Total Rent</div>
                          <div className="text-white text-xl font-bold">₹{(rentVsBuyResult.totalRent / 100000).toFixed(1)}L</div>
                        </div>
                        <div>
                          <div className="text-green-200 text-xs">Buy Cost</div>
                          <div className="text-white text-xl font-bold">₹{(rentVsBuyResult.totalBuyCost / 100000).toFixed(1)}L</div>
                        </div>
                      </div>
                      <div className="text-green-100 text-sm">
                        {rentVsBuyResult.savings > 0 ? '🏠 Buying is cheaper' : '🏘️ Renting is cheaper'}
                      </div>
                    </div>

                    <Link 
                      href="/calculators/rent-vs-buy"
                      className="block w-full py-3 text-center bg-slate-100 dark:bg-slate-200 text-slate-900 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Advanced Calculator
                    </Link>
                  </div>
                )}

                {heroCalcType === 'tco' && (
                  <div className="text-center py-8 sm:py-12">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4 sm:mb-6">
                      <i className="ri-car-line text-3xl sm:text-4xl text-amber-600"></i>
                    </div>
                    <h3 className="text-slate-900 text-lg sm:text-xl font-semibold mb-2">Vehicle TCO Calculator</h3>
                    <p className="text-slate-600 mb-4 sm:mb-6 text-sm sm:text-base px-2">Compare EV vs Petrol vs Diesel total ownership costs</p>
                    <Link href="/calculators/tco" className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition-colors cursor-pointer whitespace-nowrap text-sm sm:text-base">
                      Start Comparison
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto mb-8 sm:mb-16 px-4">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mb-1">Most Used Tools</h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">Quick access to popular financial calculators</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {popularTools.map((tool, index) => (
              <Link
                key={index}
                href={tool.href}
                className="group relative bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all border-2 border-slate-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-600 cursor-pointer overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-slate-50 dark:from-slate-700 to-transparent rounded-bl-full opacity-50"></div>
                <div className="relative">
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center ${tool.color} rounded-xl sm:rounded-2xl mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg`}>
                    <i className={`${tool.icon} text-3xl sm:text-4xl text-white`}></i>
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-base sm:text-lg">{tool.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 sm:mb-4">{tool.description}</p>
                  <div className="flex items-center text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-medium">
                    <span>Calculate now</span>
                    <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
                  </div>
                </div>
              </Link>
            ))}

            <button
              onClick={() => setShowAllTools(!showAllTools)}
              className="group relative bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all border-2 border-blue-700 dark:border-blue-500 cursor-pointer text-white overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-white/10 rounded-bl-full"></div>
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all">
                  <i className={`${showAllTools ? 'ri-close-line' : 'ri-grid-line'} text-3xl sm:text-4xl text-white`}></i>
                </div>
                <h3 className="font-semibold mb-2 text-base sm:text-lg">All Tools</h3>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed mb-3 sm:mb-4">Browse complete calculator library</p>
                <div className="flex items-center text-white text-xs sm:text-sm font-medium">
                  <span>{showAllTools ? 'Close' : 'View all'}</span>
                  <i className={`${showAllTools ? 'ri-arrow-up-line' : 'ri-arrow-right-line'} ml-2 group-hover:translate-x-1 transition-transform`}></i>
                </div>
              </div>
            </button>
          </div>

          {showAllTools && (
            <div className="mt-4 sm:mt-6 bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="border-b border-slate-200 dark:border-slate-700">
                <div className="flex overflow-x-auto">
                  {calculatorTabs.map((tab) => (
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

              <div className="p-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {calculatorTabs
                    .find((tab) => tab.id === activeTab)
                    ?.calculators.map((calc, index) => (
                      <Link
                        key={index}
                        href={calc.href}
                        className="group flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className={`w-12 h-12 flex items-center justify-center ${calc.bgColor} dark:bg-opacity-20 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                          <i className={`${calc.icon} text-xl ${calc.color} dark:brightness-125`}></i>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white mb-1">{calc.title}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{calc.description}</p>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">Smart Financial Decisions</h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Get personalized advice for your major financial decisions</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <Link href="/decisions/affordability" className="group relative bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all border-2 border-slate-100 dark:border-slate-700 hover:border-orange-200 dark:hover:border-orange-600 cursor-pointer overflow-hidden">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-slate-50 dark:from-slate-700 to-transparent rounded-bl-full opacity-50"></div>
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-blue-600 rounded-xl sm:rounded-2xl mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg">
                    <i className="ri-home-heart-line text-3xl sm:text-4xl text-white"></i>
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-base sm:text-lg">Home Affordability</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 sm:mb-4">Find out how much home you can afford</p>
                  <div className="flex items-center text-orange-600 dark:text-orange-400 text-xs sm:text-sm font-medium">
                    <span>Check affordability</span>
                    <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
                  </div>
                </div>
              </Link>

              <Link href="/decisions/vehicle-advisor" className="group relative bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all border-2 border-slate-100 dark:border-slate-700 hover:border-orange-200 dark:hover:border-orange-600 cursor-pointer overflow-hidden">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-slate-50 dark:from-slate-700 to-transparent rounded-bl-full opacity-50"></div>
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-amber-600 rounded-xl sm:rounded-2xl mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg">
                    <i className="ri-car-line text-3xl sm:text-4xl text-white"></i>
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-base sm:text-lg">Vehicle Advisor</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 sm:mb-4">Get personalized vehicle recommendations</p>
                  <div className="flex items-center text-orange-600 dark:text-orange-400 text-xs sm:text-sm font-medium">
                    <span>Get advice</span>
                    <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
                  </div>
                </div>
              </Link>

              <Link href="/decisions/loan-offers" className="group relative bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all border-2 border-slate-100 dark:border-slate-700 hover:border-orange-200 dark:hover:border-orange-600 cursor-pointer overflow-hidden">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-slate-50 dark:from-slate-700 to-transparent rounded-bl-full opacity-50"></div>
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-blue-600 rounded-xl sm:rounded-2xl mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg">
                    <i className="ri-bank-line text-3xl sm:text-4xl text-white"></i>
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-base sm:text-lg">Loan Offers</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 sm:mb-4">Compare best loan offers for you</p>
                  <div className="flex items-center text-orange-600 dark:text-orange-400 text-xs sm:text-sm font-medium">
                    <span>Compare offers</span>
                    <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto mb-8 sm:mb-16 px-4">
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 dark:from-blue-700 dark:via-blue-800 dark:to-blue-900 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
            <div className="relative p-8 sm:p-12 text-center">
              <div className="absolute top-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-white/5 rounded-full -translate-x-24 sm:-translate-x-32 -translate-y-24 sm:-translate-y-32"></div>
              <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white/5 rounded-full translate-x-32 sm:translate-x-48 translate-y-32 sm:translate-y-48"></div>
              
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl mx-auto mb-4 sm:mb-6 shadow-xl">
                  <i className="ri-shield-check-line text-3xl sm:text-4xl text-white"></i>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3">Your Data is Safe with Us</h2>
                <p className="text-blue-100 text-sm sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
                  We never share your personal information. All calculations happen locally on your device.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-8">
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 sm:px-6 py-2.5 sm:py-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-white/20 rounded-lg flex-shrink-0">
                      <i className="ri-lock-line text-lg sm:text-xl text-white"></i>
                    </div>
                    <div className="text-left">
                      <div className="text-white font-semibold text-sm sm:text-base">Encrypted</div>
                      <div className="text-blue-200 text-xs sm:text-sm">Bank-level security</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 sm:px-6 py-2.5 sm:py-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-white/20 rounded-lg flex-shrink-0">
                      <i className="ri-eye-off-line text-lg sm:text-xl text-white"></i>
                    </div>
                    <div className="text-left">
                      <div className="text-white font-semibold text-sm sm:text-base">Private</div>
                      <div className="text-blue-200 text-xs sm:text-sm">No data tracking</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 sm:px-6 py-2.5 sm:py-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-white/20 rounded-lg flex-shrink-0">
                      <i className="ri-shield-line text-lg sm:text-xl text-white"></i>
                    </div>
                    <div className="text-left">
                      <div className="text-white font-semibold text-sm sm:text-base">Secure</div>
                      <div className="text-blue-200 text-xs sm:text-sm">100% protected</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto mb-8 sm:mb-16 px-4">
          <div className="mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mb-1">Popular Resources</h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">Everything you need to manage your finances better</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            <Link 
              href="/learn" 
              className="group relative bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all border-2 border-slate-100 dark:border-slate-700 hover:border-green-200 dark:hover:border-green-600 cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-green-50 dark:from-green-900/20 to-transparent rounded-bl-full opacity-50"></div>
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-green-600 dark:bg-green-500 rounded-xl sm:rounded-2xl mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg">
                  <i className="ri-book-open-line text-3xl sm:text-4xl text-white"></i>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-base sm:text-lg">Learn</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 sm:mb-4">Financial guides, tips, and educational content</p>
                <div className="flex items-center text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium">
                  <span>Start learning</span>
                  <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
                </div>
              </div>
            </Link>

            <Link 
              href="/tools" 
              className="group relative bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all border-2 border-slate-100 dark:border-slate-700 hover:border-purple-200 dark:hover:border-purple-600 cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-purple-50 dark:from-purple-900/20 to-transparent rounded-bl-full opacity-50"></div>
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-purple-600 dark:bg-purple-500 rounded-xl sm:rounded-2xl mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg">
                  <i className="ri-tools-line text-3xl sm:text-4xl text-white"></i>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-base sm:text-lg">Tools</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 sm:mb-4">PDF reports, exports, and advanced utilities</p>
                <div className="flex items-center text-purple-600 dark:text-purple-400 text-xs sm:text-sm font-medium">
                  <span>Explore tools</span>
                  <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
                </div>
              </div>
            </Link>

            <Link 
              href="/dashboard" 
              className="group relative bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all border-2 border-slate-100 dark:border-slate-700 hover:border-orange-200 dark:hover:border-orange-600 cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-orange-50 dark:from-orange-900/20 to-transparent rounded-bl-full opacity-50"></div>
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-orange-600 dark:bg-orange-500 rounded-xl sm:rounded-2xl mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg">
                  <i className="ri-dashboard-line text-3xl sm:text-4xl text-white"></i>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-base sm:text-lg">Dashboard</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 sm:mb-4">Track your loans, investments, and goals</p>
                <div className="flex items-center text-orange-600 dark:text-orange-400 text-xs sm:text-sm font-medium">
                  <span>View dashboard</span>
                  <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
                </div>
              </div>
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 dark:bg-black text-slate-300 dark:text-slate-400 px-4 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 mb-6 sm:mb-8">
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
          <div className="pt-6 sm:pt-8 border-t border-slate-800 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm">
            <p>© 2024 EMIdaddy. All rights reserved.</p>
            <Link href="https://readdy.ai/?origin=logo" target="_blank" className="hover:text-white transition-colors cursor-pointer">Made with Readdy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
