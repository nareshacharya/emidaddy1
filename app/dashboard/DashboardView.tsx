'use client';

import { useState } from 'react';
import Link from 'next/link';
import ThemeToggle from '@/components/ui/ThemeToggle';
import UserMenu from '@/components/ui/UserMenu';
import Image from 'next/image';
import { useAuth } from '@/lib/auth/authContext';
import PremiumGate from '@/components/auth/PremiumGate';

interface Loan {
  id: string;
  name: string;
  type: 'home' | 'car' | 'personal';
  status: 'active' | 'closed';
  principal: number;
  remainingPrincipal: number;
  emi: number;
  interestRate: number;
  nextEmiDate: string;
  monthsLeft: number;
  totalMonths: number;
}

export default function DashboardView() {
  const { hasFeature, userTier } = useAuth();
  const [loans, setLoans] = useState<Loan[]>([
    {
      id: '1',
      name: 'Home Loan - HDFC',
      type: 'home',
      status: 'active',
      principal: 5000000,
      remainingPrincipal: 3850000,
      emi: 45000,
      interestRate: 8.5,
      nextEmiDate: '2024-02-05',
      monthsLeft: 156,
      totalMonths: 240
    },
    {
      id: '2',
      name: 'Car Loan - ICICI',
      type: 'car',
      status: 'active',
      principal: 800000,
      remainingPrincipal: 420000,
      emi: 18500,
      interestRate: 9.2,
      nextEmiDate: '2024-02-10',
      monthsLeft: 24,
      totalMonths: 60
    },
    {
      id: '3',
      name: 'Personal Loan - Axis',
      type: 'personal',
      status: 'active',
      principal: 300000,
      remainingPrincipal: 125000,
      emi: 12000,
      interestRate: 11.5,
      nextEmiDate: '2024-02-15',
      monthsLeft: 11,
      totalMonths: 36
    }
  ]);

  const [showAddLoan, setShowAddLoan] = useState(false);

  const totalRemaining = loans.reduce((sum, loan) => sum + loan.remainingPrincipal, 0);
  const totalEMI = loans.reduce((sum, loan) => sum + loan.emi, 0);
  const avgMonthsLeft = Math.round(loans.reduce((sum, loan) => sum + loan.monthsLeft, 0) / loans.length);

  const canAddMoreLoans = hasFeature('maxLoans') === 999 || loans.length < 1;

  const getLoanIcon = (type: string) => {
    switch (type) {
      case 'home': return 'ri-home-4-line';
      case 'car': return 'ri-car-line';
      case 'personal': return 'ri-wallet-line';
      default: return 'ri-money-rupee-circle-line';
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-600';
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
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
            <UserMenu />
            <ThemeToggle />
            <Link href="/" className="w-10 h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
              <i className="ri-close-line text-2xl"></i>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mb-2">
            My Loan Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Track and manage your loans, accelerate payoff
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-600 dark:bg-blue-700 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full">
                <i className="ri-money-rupee-circle-line text-2xl"></i>
              </div>
              <div className="text-blue-100 text-sm">Total Remaining</div>
            </div>
            <div className="text-3xl font-bold mb-1">₹{(totalRemaining / 100000).toFixed(1)}L</div>
            <div className="text-blue-100 text-sm">Across {loans.length} active loans</div>
          </div>

          <div className="bg-purple-600 dark:bg-purple-700 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full">
                <i className="ri-calendar-check-line text-2xl"></i>
              </div>
              <div className="text-purple-100 text-sm">Monthly EMI Total</div>
            </div>
            <div className="text-3xl font-bold mb-1">₹{totalEMI.toLocaleString('en-IN')}</div>
            <div className="text-purple-100 text-sm">Next payment in 3 days</div>
          </div>

          <div className="bg-amber-600 dark:bg-amber-700 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full">
                <i className="ri-time-line text-2xl"></i>
              </div>
              <div className="text-amber-100 text-sm">Avg. Months Left</div>
            </div>
            <div className="text-3xl font-bold mb-1">{avgMonthsLeft}</div>
            <div className="text-amber-100 text-sm">At current pace</div>
          </div>
        </div>

        <PremiumGate feature="aiSuggestions">
          <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 dark:border-green-600 rounded-xl p-6 mb-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-green-500 dark:bg-green-600 rounded-full flex-shrink-0">
                <i className="ri-lightbulb-line text-2xl text-white"></i>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold text-slate-900 dark:text-white">AI Suggestion</h4>
                  <span className="px-2 py-0.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs rounded-full font-medium">Premium</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-3">
                  Pay an extra ₹5,000 towards your Car Loan this month to reduce tenure by 2 months and save ₹8,400 in interest.
                </p>
                <button className="px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg font-medium hover:bg-green-700 dark:hover:bg-green-600 transition-colors whitespace-nowrap">
                  View Part-pay Calculator
                </button>
              </div>
            </div>
          </div>
        </PremiumGate>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Active Loans</h2>
          <button
            onClick={() => {
              if (canAddMoreLoans) {
                setShowAddLoan(true);
              }
            }}
            className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 whitespace-nowrap transition-colors ${
              canAddMoreLoans
                ? 'bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600'
                : 'bg-slate-300 dark:bg-slate-700 text-slate-500 dark:text-slate-400 cursor-not-allowed'
            }`}
          >
            <i className="ri-add-line text-xl"></i>
            Add Loan
            {!canAddMoreLoans && userTier === 'free' && (
              <i className="ri-lock-line text-sm"></i>
            )}
          </button>
        </div>

        {!canAddMoreLoans && userTier === 'free' && (
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <i className="ri-information-line text-amber-600 dark:text-amber-400 text-xl mt-0.5"></i>
              <div className="flex-1">
                <p className="text-amber-800 dark:text-amber-200 text-sm">
                  You've reached the limit of 1 loan on the free plan. Upgrade to Premium to manage unlimited loans and unlock AI suggestions.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4 mb-8">
          {loans.map((loan) => (
            <PremiumGate key={loan.id} feature="partPaymentSimulator">
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 flex items-center justify-center bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                      <i className={`${getLoanIcon(loan.type)} text-2xl text-blue-600 dark:text-blue-400`}></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{loan.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(loan.status)}`}>
                        {loan.status.charAt(0).toUpperCase() + loan.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  <button className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
                    <i className="ri-more-2-fill text-xl text-slate-600 dark:text-slate-400"></i>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm mb-1">Remaining</div>
                    <div className="font-semibold text-slate-900 dark:text-white">₹{(loan.remainingPrincipal / 100000).toFixed(1)}L</div>
                  </div>
                  <div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm mb-1">Monthly EMI</div>
                    <div className="font-semibold text-slate-900 dark:text-white">₹{loan.emi.toLocaleString('en-IN')}</div>
                  </div>
                  <div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm mb-1">Interest Rate</div>
                    <div className="font-semibold text-slate-900 dark:text-white">{loan.interestRate}%</div>
                  </div>
                  <div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm mb-1">Months Left</div>
                    <div className="font-semibold text-slate-900 dark:text-white">{loan.monthsLeft}</div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 dark:text-slate-400">Progress</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {Math.round(((loan.totalMonths - loan.monthsLeft) / loan.totalMonths) * 100)}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all"
                      style={{ width: `${((loan.totalMonths - loan.monthsLeft) / loan.totalMonths) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link
                    href="/calculators/prepayment"
                    className="flex-1 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-center whitespace-nowrap"
                  >
                    Part-pay
                  </Link>
                  <button className="flex-1 py-3 bg-white dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors whitespace-nowrap">
                    Rebalance
                  </button>
                  <button className="px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors whitespace-nowrap">
                    <i className="ri-share-line"></i>
                  </button>
                </div>
              </div>
            </PremiumGate>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Recent Notifications</h2>
            <button className="text-blue-600 dark:text-blue-400 font-medium whitespace-nowrap">View All</button>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: 'ri-calendar-event-line',
                color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
                title: 'EMI Due Soon',
                message: 'Home Loan EMI of ₹45,000 due on Feb 5',
                time: '2 days'
              },
              {
                icon: 'ri-arrow-down-line',
                color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
                title: 'Interest Rate Drop',
                message: 'HDFC reduced home loan rates to 8.35%',
                time: '1 week'
              },
              {
                icon: 'ri-time-line',
                color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
                title: 'Prepayment Window',
                message: 'Car loan prepayment window opens Mar 1',
                time: '2 weeks'
              }
            ].map((notification, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer">
                <div className={`w-12 h-12 flex items-center justify-center ${notification.color} rounded-full flex-shrink-0`}>
                  <i className={`${notification.icon} text-xl`}></i>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1">{notification.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">{notification.message}</p>
                </div>
                <div className="text-slate-400 dark:text-slate-500 text-sm whitespace-nowrap">{notification.time}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {showAddLoan && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Add Loan</h3>
              <button
                onClick={() => setShowAddLoan(false)}
                className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
              >
                <i className="ri-close-line text-2xl text-slate-600 dark:text-slate-400"></i>
              </button>
            </div>

            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Add loans manually or connect with partner bank (coming soon)
            </p>

            <div className="space-y-4">
              <button className="w-full py-4 bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                <i className="ri-add-line text-xl"></i>
                Add Manually
              </button>
              <button className="w-full py-4 bg-white dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                <i className="ri-bank-line text-xl"></i>
                Connect Bank (Coming Soon)
              </button>
            </div>
          </div>
        </div>
      )}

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