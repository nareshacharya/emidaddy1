
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SUBSCRIPTION_PLANS } from '@/lib/auth/authConfig';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UpgradeModal({ isOpen, onClose }: UpgradeModalProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  if (!isOpen) return null;

  // Add defensive check for SUBSCRIPTION_PLANS.premium
  if (!SUBSCRIPTION_PLANS?.premium) {
    console.error('Premium plan configuration is missing');
    return null;
  }

  const premium = SUBSCRIPTION_PLANS.premium;
  const price = billingCycle === 'monthly' ? premium.monthlyPrice : premium.yearlyPrice;
  const savings = billingCycle === 'yearly' 
    ? Math.round(((premium.monthlyPrice * 12 - premium.yearlyPrice) / (premium.monthlyPrice * 12)) * 100) 
    : 0;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-1">
              Upgrade to Premium
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Unlock all features and take control of your finances
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <i className="ri-close-line text-2xl text-slate-600 dark:text-slate-400"></i>
          </button>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6 mb-6">
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-lg font-medium transition-all relative whitespace-nowrap cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              Yearly
              {savings > 0 && (
                <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">
                  Save {savings}%
                </span>
              )}
            </button>
          </div>

          <div className="text-center mb-6">
            <div className="text-5xl font-bold text-slate-900 dark:text-white mb-2">
              ₹{price}
              <span className="text-xl text-slate-600 dark:text-slate-400 font-normal">
                /{billingCycle === 'monthly' ? 'month' : 'year'}
              </span>
            </div>
            {billingCycle === 'yearly' && (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                That's just ₹{Math.round(premium.yearlyPrice / 12)}/month
              </p>
            )}
          </div>

          <Link href="/subscription" onClick={onClose}>
            <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg whitespace-nowrap cursor-pointer">
              Start Premium Now
            </button>
          </Link>
        </div>

        <div className="space-y-3 mb-6">
          <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
            Everything in Premium:
          </h4>
          {premium.features?.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-6 h-6 flex items-center justify-center bg-green-100 dark:bg-green-900/30 rounded-full flex-shrink-0 mt-0.5">
                <i className="ri-check-line text-green-600 dark:text-green-400 text-sm"></i>
              </div>
              <span className="text-slate-700 dark:text-slate-300">{feature}</span>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Cancel anytime. 30-day money-back guarantee.
            </p>
            <Link href="/subscription" onClick={onClose}>
              <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer">
                View All Plans
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
