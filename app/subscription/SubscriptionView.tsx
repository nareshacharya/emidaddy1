'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ui/ThemeToggle';
import UserMenu from '@/components/ui/UserMenu';
import { useAuth } from '@/lib/auth/authContext';
import { SUBSCRIPTION_PLANS } from '@/lib/auth/authConfig';

export default function SubscriptionView() {
  const { user, userTier } = useAuth();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const premium = SUBSCRIPTION_PLANS.premium;
  const price = billingCycle === 'monthly' ? premium.monthlyPrice : premium.yearlyPrice;
  const savings = billingCycle === 'yearly' ? Math.round(((premium.monthlyPrice * 12 - premium.yearlyPrice) / (premium.monthlyPrice * 12)) * 100) : 0;

  const handleUpgrade = () => {
    setShowSuccessModal(true);
    setTimeout(() => {
      setShowSuccessModal(false);
      window.location.href = '/dashboard';
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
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
          </div>
        </div>
      </header>

      <main className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Choose Your Plan
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Unlock powerful features and take complete control of your financial journey
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 mb-12">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-8 py-3 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-orange-500 text-white shadow-lg scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-8 py-3 rounded-xl font-semibold transition-all relative whitespace-nowrap cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-orange-500 text-white shadow-lg scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Yearly
              {savings > 0 && (
                <span className="absolute -top-3 -right-3 px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full shadow-lg">
                  Save {savings}%
                </span>
              )}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl border-2 border-slate-200 dark:border-slate-700 p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Free Plan</h3>
                <div className="text-5xl font-bold text-slate-900 dark:text-white mb-4">
                  ₹0
                  <span className="text-xl text-slate-600 dark:text-slate-400 font-normal">/month</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400">Perfect for getting started</p>
              </div>

              <div className="space-y-4 mb-8">
                {SUBSCRIPTION_PLANS.free.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 flex items-center justify-center bg-slate-200 dark:bg-slate-700 rounded-full flex-shrink-0 mt-0.5">
                      <i className="ri-check-line text-slate-600 dark:text-slate-400 text-sm"></i>
                    </div>
                    <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>

              {userTier === 'free' ? (
                <button
                  disabled
                  className="w-full py-4 bg-slate-300 dark:bg-slate-700 text-slate-500 dark:text-slate-500 rounded-xl font-semibold text-lg cursor-not-allowed whitespace-nowrap"
                >
                  Current Plan
                </button>
              ) : (
                <button
                  disabled
                  className="w-full py-4 bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-500 rounded-xl font-semibold text-lg cursor-not-allowed whitespace-nowrap"
                >
                  Not Available
                </button>
              )}
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-2xl border-2 border-orange-500 p-8 relative shadow-2xl">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full font-bold text-sm shadow-lg">
                MOST POPULAR
              </div>

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 flex items-center justify-center gap-2">
                  <i className="ri-vip-crown-fill text-amber-500"></i>
                  Premium Plan
                </h3>
                <div className="text-5xl font-bold text-slate-900 dark:text-white mb-2">
                  ₹{price}
                  <span className="text-xl text-slate-600 dark:text-slate-400 font-normal">
                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>
                {billingCycle === 'yearly' && (
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Just ₹{Math.round(premium.yearlyPrice / 12)}/month
                  </p>
                )}
                <p className="text-slate-600 dark:text-slate-400 mt-2">Everything you need to succeed</p>
              </div>

              <div className="space-y-4 mb-8">
                {premium.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 flex items-center justify-center bg-orange-500 rounded-full flex-shrink-0 mt-0.5">
                      <i className="ri-check-line text-white text-sm"></i>
                    </div>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              {userTier === 'premium' ? (
                <button
                  disabled
                  className="w-full py-4 bg-slate-300 dark:bg-slate-700 text-slate-500 dark:text-slate-500 rounded-xl font-semibold text-lg cursor-not-allowed whitespace-nowrap"
                >
                  Current Plan
                </button>
              ) : (
                <button
                  onClick={handleUpgrade}
                  className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-semibold text-lg hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-vip-crown-line mr-2"></i>Upgrade to Premium
                </button>
              )}
            </div>
          </div>

          <div className="mt-16 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Can I cancel anytime?</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Yes! You can cancel your subscription at any time. No questions asked, and you'll have access until the end of your billing period.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Is there a money-back guarantee?</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Absolutely! We offer a 30-day money-back guarantee. If you're not satisfied, we'll refund your payment in full.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">What payment methods do you accept?</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  We accept all major credit cards, debit cards, UPI, net banking, and digital wallets for your convenience.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Can I switch between plans?</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Need help choosing? Contact our support team
            </p>
            <div className="flex items-center justify-center gap-4">
              <a href="mailto:support@emidaddy.com" className="text-orange-500 hover:text-orange-600 font-medium cursor-pointer">
                <i className="ri-mail-line mr-2"></i>support@emidaddy.com
              </a>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <a href="tel:+911234567890" className="text-orange-500 hover:text-orange-600 font-medium cursor-pointer">
                <i className="ri-phone-line mr-2"></i>+91 123 456 7890
              </a>
            </div>
          </div>
        </div>
      </main>

      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
            <div className="w-20 h-20 flex items-center justify-center bg-green-100 dark:bg-green-900/30 rounded-full mx-auto mb-6">
              <i className="ri-check-line text-4xl text-green-600 dark:text-green-400"></i>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
              Welcome to Premium!
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Your subscription has been activated successfully. Enjoy all premium features!
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <i className="ri-loader-4-line animate-spin"></i>
              Redirecting to dashboard...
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
