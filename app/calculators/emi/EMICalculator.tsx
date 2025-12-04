'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ui/ThemeToggle';
import SimpleChart from '@/components/charts/SimpleChart';
import PieChartComponent from '@/components/charts/PieChartComponent';

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(5);
  const [tenureType, setTenureType] = useState<'years' | 'months'>('years');
  const [downPayment, setDownPayment] = useState(0);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showAmortization, setShowAmortization] = useState(false);
  const [startMonth, setStartMonth] = useState(new Date().getMonth());
  const [startYear, setStartYear] = useState(new Date().getFullYear());
  const [expandedYears, setExpandedYears] = useState<Set<number>>(new Set());
  const [partPayments, setPartPayments] = useState<Array<{year: number, month: number, amount: number}>>([]);
  const [showPartPaymentModal, setShowPartPaymentModal] = useState(false);
  const [newPartPayment, setNewPartPayment] = useState({year: 1, month: 1, amount: 0});
  const [investmentReturn, setInvestmentReturn] = useState(12);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const calculateEMI = () => {
    const principal = loanAmount - downPayment;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureType === 'years' ? tenure * 12 : tenure;

    if (monthlyRate === 0) {
      return {
        emi: principal / months,
        totalInterest: 0,
        totalPayment: principal,
        principal,
        months
      };
    }

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      principal,
      months
    };
  };

  const result = calculateEMI();
  const interestPercentage = (result.totalInterest / result.totalPayment) * 100;

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const generateDetailedAmortization = () => {
    const principal = loanAmount - downPayment;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureType === 'years' ? tenure * 12 : tenure;
    const data = [];
    let balance = principal;
    let currentMonth = startMonth;
    let currentYear = startYear;

    for (let month = 1; month <= months; month++) {
      const interest = balance * monthlyRate;
      const principalPaid = result.emi - interest;
      
      const partPayment = partPayments.find(pp => {
        const ppMonthNumber = (pp.year - 1) * 12 + pp.month;
        return ppMonthNumber === month;
      });

      balance -= principalPaid;
      
      if (partPayment) {
        balance -= partPayment.amount;
      }

      data.push({
        monthNumber: month,
        monthName: monthNames[currentMonth],
        year: currentYear,
        emi: result.emi,
        principal: Math.round(principalPaid),
        interest: Math.round(interest),
        balance: Math.round(Math.max(0, balance)),
        partPayment: partPayment?.amount || 0
      });

      currentMonth++;
      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }

      if (balance <= 0) break;
    }

    return data;
  };

  const detailedData = generateDetailedAmortization();

  const calculateWithoutPartPayment = () => {
    const principal = loanAmount - downPayment;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureType === 'years' ? tenure * 12 : tenure;
    let balance = principal;
    let totalInterest = 0;

    for (let month = 1; month <= months; month++) {
      const interest = balance * monthlyRate;
      const principalPaid = result.emi - interest;
      totalInterest += interest;
      balance -= principalPaid;
      if (balance <= 0) break;
    }

    return {
      totalInterest: Math.round(totalInterest),
      totalMonths: months
    };
  };

  const withoutPartPayment = calculateWithoutPartPayment();
  const withPartPayment = {
    totalInterest: detailedData.reduce((sum, month) => sum + month.interest, 0),
    totalMonths: detailedData.length
  };

  const interestSaved = withoutPartPayment.totalInterest - withPartPayment.totalInterest;
  const monthsSaved = withoutPartPayment.totalMonths - withPartPayment.totalMonths;
  const totalPartPaymentAmount = partPayments.reduce((sum, pp) => sum + pp.amount, 0);

  const calculateInvestmentAlternative = () => {
    if (partPayments.length === 0) return { futureValue: 0, totalInvested: 0, returns: 0 };

    const monthlyInvestmentRate = investmentReturn / 12 / 100;
    const totalMonths = withoutPartPayment.totalMonths;
    let futureValue = 0;

    partPayments.forEach(pp => {
      const monthOfPayment = (pp.year - 1) * 12 + pp.month;
      const remainingMonths = totalMonths - monthOfPayment;
      const fv = pp.amount * Math.pow(1 + monthlyInvestmentRate, remainingMonths);
      futureValue += fv;
    });

    return {
      futureValue: Math.round(futureValue),
      totalInvested: totalPartPaymentAmount,
      returns: Math.round(futureValue - totalPartPaymentAmount)
    };
  };

  const investmentAlt = calculateInvestmentAlternative();
  const netBenefit = interestSaved - investmentAlt.returns;

  const generateAmortizationData = () => {
    const yearlyData: { [key: number]: any } = {};

    detailedData.forEach(month => {
      if (!yearlyData[month.year]) {
        yearlyData[month.year] = {
          year: month.year,
          Principal: 0,
          Interest: 0,
          Balance: 0,
          months: []
        };
      }
      yearlyData[month.year].Principal += month.principal;
      yearlyData[month.year].Interest += month.interest;
      yearlyData[month.year].Balance = month.balance;
      yearlyData[month.year].months.push(month);
    });

    return Object.values(yearlyData).map((data: any) => ({
      year: `${data.year}`,
      Principal: Math.round(data.Principal),
      Interest: Math.round(data.Interest),
      Balance: Math.round(data.Balance),
      months: data.months
    }));
  };

  const amortizationData = generateAmortizationData();

  const pieChartData = [
    { name: 'Principal', value: result.principal, color: '#3b82f6' },
    { name: 'Interest', value: withPartPayment.totalInterest, color: '#f97316' }
  ];

  const toggleYear = (year: string) => {
    const yearNum = parseInt(year);
    const newExpanded = new Set(expandedYears);
    if (newExpanded.has(yearNum)) {
      newExpanded.delete(yearNum);
    } else {
      newExpanded.add(yearNum);
    }
    setExpandedYears(newExpanded);
  };

  const addPartPayment = () => {
    if (newPartPayment.amount > 0) {
      setPartPayments([...partPayments, {...newPartPayment}]);
      setShowPartPaymentModal(false);
      setNewPartPayment({year: 1, month: 1, amount: 0});
    }
  };

  const removePartPayment = (index: number) => {
    setPartPayments(partPayments.filter((_, i) => i !== index));
  };

  const presets = [100000, 200000, 500000, 1000000, 2000000];

  const formatDateForInput = () => {
    const year = startYear;
    const month = String(startMonth + 1).padStart(2, '0');
    return `${year}-${month}`;
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const [year, month] = e.target.value.split('-');
    setStartYear(parseInt(year));
    setStartMonth(parseInt(month) - 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors" suppressHydrationWarning={true}>
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <Image src="https://static.readdy.ai/image/dbeb91d70bf7c7ea8c36eb3ec2049dba/88a435199b08821e99f6af37a151b749.png" alt="Logo" width={56} height={56} className="rounded-lg" />
            <span className="text-xl font-semibold text-slate-900 dark:text-slate-100">EMIdaddy</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className="w-10 h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
              <i className="ri-close-line text-2xl"></i>
            </Link>
          </div>
        </div>
      </header>

      <main className="px-4 sm:px-6 lg:px-8 py-8 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-100 mb-2">EMI Calculator</h1>
            <p className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
              Calculate your monthly loan installment
              <button className="w-5 h-5 flex items-center justify-center bg-slate-200 dark:bg-slate-700 rounded-full text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors cursor-pointer">
                <i className="ri-question-line"></i>
              </button>
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Loan Amount</label>
                      <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">₹{loanAmount.toLocaleString('en-IN')}</div>
                    </div>
                    <div className="flex gap-2 mb-3">
                      {presets.map((preset) => (
                        <button
                          key={preset}
                          onClick={() => setLoanAmount(preset)}
                          className={`whitespace-nowrap flex-1 px-3 py-2 text-xs rounded-lg border transition-colors cursor-pointer ${
                            loanAmount === preset
                              ? 'bg-blue-600 dark:bg-blue-500 text-white border-blue-600 dark:border-blue-500'
                              : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-blue-600 dark:hover:border-blue-500'
                          }`}
                        >
                          {preset >= 100000 ? `₹${preset / 100000}L` : `₹${preset / 1000}K`}
                        </button>
                      ))}
                    </div>
                    <input
                      type="range"
                      min="10000"
                      max="10000000"
                      step="10000"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600 dark:accent-blue-500"
                    />
                    <input
                      type="number"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full mt-3 px-4 py-2 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Interest Rate (% p.a.)</label>
                      <input
                        type="number"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-20 px-3 py-1 text-right text-lg font-semibold text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                        step="0.05"
                      />
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      step="0.05"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600 dark:accent-blue-500"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Loan Tenure</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={tenure}
                          onChange={(e) => setTenure(Number(e.target.value))}
                          className="w-16 px-3 py-1 text-right text-lg font-semibold text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                        />
                        <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                          <button
                            onClick={() => setTenureType('years')}
                            className={`whitespace-nowrap px-3 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                              tenureType === 'years' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            Years
                          </button>
                          <button
                            onClick={() => setTenureType('months')}
                            className={`whitespace-nowrap px-3 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                              tenureType === 'months' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            Months
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mb-3">
                      {[1, 3, 5, 10, 20].map((year) => (
                        <button
                          key={year}
                          onClick={() => {
                            setTenure(year);
                            setTenureType('years');
                          }}
                          className={`whitespace-nowrap flex-1 px-3 py-2 text-xs rounded-lg border transition-colors cursor-pointer ${
                            tenure === year && tenureType === 'years'
                              ? 'bg-blue-600 dark:bg-blue-500 text-white border-blue-600 dark:border-blue-500'
                              : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-blue-600 dark:hover:border-blue-500'
                          }`}
                        >
                          {year}Y
                        </button>
                      ))}
                    </div>
                    <input
                      type="range"
                      min={tenureType === 'years' ? 1 : 12}
                      max={tenureType === 'years' ? 30 : 360}
                      step="1"
                      value={tenure}
                      onChange={(e) => setTenure(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600 dark:accent-blue-500"
                    />
                  </div>

                  {showAdvanced && (
                    <>
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Down Payment (Optional)</label>
                          <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">₹{downPayment.toLocaleString('en-IN')}</div>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max={loanAmount}
                          step="10000"
                          value={downPayment}
                          onChange={(e) => setDownPayment(Number(e.target.value))}
                          className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600 dark:accent-blue-500"
                        />
                        <input
                          type="number"
                          value={downPayment}
                          onChange={(e) => setDownPayment(Number(e.target.value))}
                          className="w-full mt-3 px-4 py-2 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">EMI Start Date</label>
                        <div className="relative">
                          <input
                            type="month"
                            value={formatDateForInput()}
                            onChange={handleDateChange}
                            className="w-full px-4 py-3 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 cursor-pointer pr-10"
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                            <i className="ri-calendar-line text-slate-400"></i>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="whitespace-nowrap w-full py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                  >
                    {showAdvanced ? 'Hide' : 'Show'} Advanced Options
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 rounded-2xl p-6 text-white shadow-lg">
                <div className="text-center mb-6">
                  <div className="text-sm opacity-90 mb-1">Monthly EMI</div>
                  <div className="text-4xl font-bold">₹{result.emi.toLocaleString('en-IN')}</div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <div className="text-xs opacity-90 mb-1">Principal Amount</div>
                    <div className="text-xl font-semibold">₹{result.principal.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <div className="text-xs opacity-90 mb-1">Total Interest</div>
                    <div className="text-xl font-semibold">₹{withPartPayment.totalInterest.toLocaleString('en-IN')}</div>
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm">Total Payment</span>
                    <span className="text-lg font-semibold">₹{(result.principal + withPartPayment.totalInterest).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-orange-500 rounded-full transition-all"
                      style={{ width: `${100 - (withPartPayment.totalInterest / (result.principal + withPartPayment.totalInterest)) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs mt-2 opacity-90">
                    <span>Principal: {((result.principal / (result.principal + withPartPayment.totalInterest)) * 100).toFixed(1)}%</span>
                    <span>Interest: {((withPartPayment.totalInterest / (result.principal + withPartPayment.totalInterest)) * 100).toFixed(1)}%</span>
                  </div>
                </div>

                {partPayments.length > 0 && (
                  <div className="bg-green-500/20 rounded-xl p-4 backdrop-blur-sm border border-green-400/30">
                    <div className="flex items-center gap-2 mb-2">
                      <i className="ri-check-line text-green-300"></i>
                      <span className="text-sm font-medium text-green-100">Part Payment Savings</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <div className="text-green-200 opacity-90">Interest Saved</div>
                        <div className="text-lg font-semibold text-green-100">₹{interestSaved.toLocaleString('en-IN')}</div>
                      </div>
                      <div>
                        <div className="text-green-200 opacity-90">Time Saved</div>
                        <div className="text-lg font-semibold text-green-100">{monthsSaved} months</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 grid lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4 text-sm">Principal vs Interest</h3>
              <PieChartComponent data={pieChartData} height={200} />
              <div className="flex flex-col gap-2 mt-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                  <span className="text-slate-600 dark:text-slate-400">Principal: ₹{result.principal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span className="text-slate-600 dark:text-slate-400">Interest: ₹{withPartPayment.totalInterest.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4 text-sm">Payment Over Time</h3>
              <SimpleChart 
                data={amortizationData}
                xKey="year"
                yKey="Interest"
                color="#f97316"
                height={200}
              />
              <div className="flex flex-col gap-2 mt-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span className="text-slate-600 dark:text-slate-400">Interest</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                  <span className="text-slate-600 dark:text-slate-400">Principal</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid lg:grid-cols-2 gap-6">
            <button
              onClick={() => setShowAmortization(!showAmortization)}
              className="whitespace-nowrap py-3 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 border-2 border-blue-600 dark:border-blue-500 rounded-xl font-medium hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {showAmortization ? 'Hide' : 'Show'} Full Amortization Schedule
            </button>
            <button className="whitespace-nowrap py-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer">
              <i className="ri-download-line mr-2"></i>
              Download PDF Report
            </button>
          </div>

          {showAmortization && (
            <div className="mt-6 space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white">Part Payment Simulator</h3>
                  <button
                    onClick={() => setShowPartPaymentModal(true)}
                    className="whitespace-nowrap px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors cursor-pointer"
                  >
                    <i className="ri-add-line mr-1"></i>
                    Add Part Payment
                  </button>
                </div>
                
                {partPayments.length > 0 ? (
                  <>
                    <div className="space-y-2 mb-6">
                      {partPayments.map((pp, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                          <div className="text-sm text-slate-900 dark:text-slate-100">
                            <span className="font-medium">Year {pp.year}, Month {pp.month}</span>
                            <span className="mx-2">•</span>
                            <span className="text-blue-600 dark:text-blue-400 font-semibold">₹{pp.amount.toLocaleString('en-IN')}</span>
                          </div>
                          <button
                            onClick={() => removePartPayment(index)}
                            className="w-8 h-8 flex items-center justify-center text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors cursor-pointer"
                          >
                            <i className="ri-delete-bin-line"></i>
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="grid lg:grid-cols-2 gap-6 mb-6">
                      <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-4 border-green-500">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 flex items-center justify-center bg-green-500 rounded-full">
                            <i className="ri-hand-coin-line text-white text-xl"></i>
                          </div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">Part Payment Benefits</h4>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 dark:text-slate-400">Interest Saved</span>
                            <span className="text-lg font-bold text-green-600 dark:text-green-400">₹{interestSaved.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 dark:text-slate-400">Time Saved</span>
                            <span className="text-lg font-bold text-green-600 dark:text-green-400">{monthsSaved} months</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 dark:text-slate-400">Total Part Payments</span>
                            <span className="text-lg font-bold text-slate-900 dark:text-slate-100">₹{totalPartPaymentAmount.toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6 border-l-4 border-purple-500">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 flex items-center justify-center bg-purple-500 rounded-full">
                            <i className="ri-line-chart-line text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-slate-900 dark:text-white">Investment Alternative</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-slate-600 dark:text-slate-400">Expected Return</span>
                              <input
                                type="number"
                                value={investmentReturn}
                                onChange={(e) => setInvestmentReturn(Number(e.target.value))}
                                className="w-16 px-2 py-1 text-xs text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:border-purple-500"
                                step="0.5"
                              />
                              <span className="text-xs text-slate-600 dark:text-slate-400">% p.a.</span>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 dark:text-slate-400">Future Value</span>
                            <span className="text-lg font-bold text-purple-600 dark:text-purple-400">₹{investmentAlt.futureValue.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 dark:text-slate-400">Investment Returns</span>
                            <span className="text-lg font-bold text-purple-600 dark:text-purple-400">₹{investmentAlt.returns.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 dark:text-slate-400">Total Invested</span>
                            <span className="text-lg font-bold text-slate-900 dark:text-slate-100">₹{investmentAlt.totalInvested.toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={`rounded-xl p-6 border-l-4 ${netBenefit > 0 ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500' : 'bg-amber-50 dark:bg-amber-900/20 border-amber-500'}`}>
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 flex items-center justify-center rounded-full ${netBenefit > 0 ? 'bg-blue-500' : 'bg-amber-500'}`}>
                          <i className={`text-white text-2xl ${netBenefit > 0 ? 'ri-thumb-up-line' : 'ri-information-line'}`}></i>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Smart Decision Analysis</h4>
                          {netBenefit > 0 ? (
                            <>
                              <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                                Making part payments saves you <span className="font-bold text-blue-600 dark:text-blue-400">₹{Math.abs(netBenefit).toLocaleString('en-IN')}</span> more than investing the same amount at {investmentReturn}% annual return.
                              </p>
                              <div className="bg-white dark:bg-slate-800 rounded-lg p-3">
                                <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Net Benefit of Part Payment</div>
                                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">₹{Math.abs(netBenefit).toLocaleString('en-IN')}</div>
                              </div>
                            </>
                          ) : (
                            <>
                              <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                                Investing this amount at {investmentReturn}% return could earn you <span className="font-bold text-amber-600 dark:text-amber-400">₹{Math.abs(netBenefit).toLocaleString('en-IN')}</span> more than the interest saved from part payments.
                              </p>
                              <div className="bg-white dark:bg-slate-800 rounded-lg p-3">
                                <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Potential Additional Gain from Investment</div>
                                <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">₹{Math.abs(netBenefit).toLocaleString('en-IN')}</div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-slate-600 dark:text-slate-400 text-center py-4">No part payments added. Click "Add Part Payment" to simulate prepayments and compare with investment alternatives.</p>
                )}
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white">Detailed Amortization Schedule</h3>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Loan Start Date:</span>
                    <div className="relative">
                      <input
                        type="month"
                        value={formatDateForInput()}
                        onChange={handleDateChange}
                        className="px-4 py-2 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 cursor-pointer pr-10"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                        <i className="ri-calendar-line text-slate-400"></i>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  {amortizationData.map((yearData, index) => (
                    <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleYear(yearData.year)}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <i className={`ri-arrow-${expandedYears.has(parseInt(yearData.year)) ? 'down' : 'right'}-s-line text-slate-600 dark:text-slate-400`}></i>
                          <span className="font-medium text-slate-900 dark:text-slate-100">{yearData.year}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-slate-600 dark:text-slate-400">Principal: <span className="font-semibold text-slate-900 dark:text-slate-100">₹{yearData.Principal.toLocaleString('en-IN')}</span></span>
                          <span className="text-slate-600 dark:text-slate-400">Interest: <span className="font-semibold text-orange-600 dark:text-orange-400">₹{yearData.Interest.toLocaleString('en-IN')}</span></span>
                          <span className="text-slate-600 dark:text-slate-400">Balance: <span className="font-semibold text-slate-900 dark:text-slate-100">₹{yearData.Balance.toLocaleString('en-IN')}</span></span>
                        </div>
                      </button>
                      
                      {expandedYears.has(parseInt(yearData.year)) && (
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead className="bg-slate-100 dark:bg-slate-800">
                              <tr>
                                <th className="text-left py-2 px-4 font-medium text-slate-700 dark:text-slate-300">Month</th>
                                <th className="text-right py-2 px-4 font-medium text-slate-700 dark:text-slate-300">EMI</th>
                                <th className="text-right py-2 px-4 font-medium text-slate-700 dark:text-slate-300">Principal</th>
                                <th className="text-right py-2 px-4 font-medium text-slate-700 dark:text-slate-300">Interest</th>
                                <th className="text-right py-2 px-4 font-medium text-slate-700 dark:text-slate-300">Part Payment</th>
                                <th className="text-right py-2 px-4 font-medium text-slate-700 dark:text-slate-300">Balance</th>
                              </tr>
                            </thead>
                            <tbody>
                              {yearData.months.map((month: any, mIndex: number) => (
                                <tr key={mIndex} className="border-t border-slate-200 dark:border-slate-700">
                                  <td className="py-2 px-4 text-slate-900 dark:text-slate-100">{month.monthName} {month.year}</td>
                                  <td className="text-right py-2 px-4 text-slate-900 dark:text-slate-100">₹{month.emi.toLocaleString('en-IN')}</td>
                                  <td className="text-right py-2 px-4 text-blue-600 dark:text-blue-400">₹{month.principal.toLocaleString('en-IN')}</td>
                                  <td className="text-right py-2 px-4 text-orange-600 dark:text-orange-400">₹{month.interest.toLocaleString('en-IN')}</td>
                                  <td className="text-right py-2 px-4 text-green-600 dark:text-green-400">
                                    {month.partPayment > 0 ? `₹${month.partPayment.toLocaleString('en-IN')}` : '-'}
                                  </td>
                                  <td className="text-right py-2 px-4 text-slate-600 dark:text-slate-400">₹{month.balance.toLocaleString('en-IN')}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {showPartPaymentModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Add Part Payment</h3>
              <button
                onClick={() => setShowPartPaymentModal(false)}
                className="w-8 h-8 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">Year</label>
                <input
                  type="number"
                  min="1"
                  max={tenureType === 'years' ? tenure : Math.ceil(tenure / 12)}
                  value={newPartPayment.year}
                  onChange={(e) => setNewPartPayment({...newPartPayment, year: Number(e.target.value)})}
                  className="w-full px-4 py-2 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">Month</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={newPartPayment.month}
                  onChange={(e) => setNewPartPayment({...newPartPayment, month: Number(e.target.value)})}
                  className="w-full px-4 py-2 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">Amount (₹)</label>
                <input
                  type="number"
                  min="0"
                  step="1000"
                  value={newPartPayment.amount}
                  onChange={(e) => setNewPartPayment({...newPartPayment, amount: Number(e.target.value)})}
                  className="w-full px-4 py-2 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowPartPaymentModal(false)}
                className="whitespace-nowrap flex-1 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={addPartPayment}
                className="whitespace-nowrap flex-1 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors cursor-pointer"
              >
                Add Payment
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 px-4 sm:px-6 lg:px-8 py-3 shadow-lg">
        <div className="max-w-6xl mx-auto flex gap-3">
          <button className="whitespace-nowrap flex-1 py-3 bg-orange-600 dark:bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-700 dark:hover:bg-orange-600 transition-colors shadow-lg cursor-pointer">
            Get Loan Offers
          </button>
          <button className="whitespace-nowrap px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
