'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth/authContext';

export default function UserMenu() {
  const { user, userTier, logout } = useAuth();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [showSignOutModal, setShowSignOutModal] = useState(false);

  const handleSignOut = () => {
    logout();
    setShowSignOutModal(false);
    setIsOpen(false);
    window.location.href = '/';
  };

  return (
    <>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-full font-semibold hover:from-orange-600 hover:to-orange-700 transition-all shadow-md cursor-pointer"
        >
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-30"
              onClick={() => setIsOpen(false)}
            ></div>
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 py-2 z-40">
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                <p className="font-semibold text-slate-900 dark:text-white">{user?.name || 'User'}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{user?.email}</p>
                <div className="mt-2">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      userTier === 'premium'
                        ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {userTier === 'premium' ? (
                      <>
                        <i className="ri-vip-crown-fill mr-1"></i>Premium
                      </>
                    ) : (
                      'Free Plan'
                    )}
                  </span>
                </div>
              </div>

              <div className="py-2">
                <Link
                  href="/profile"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <i className="ri-user-line text-lg"></i>
                  <span>Profile Settings</span>
                </Link>

                <Link
                  href="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <i className="ri-dashboard-line text-lg"></i>
                  <span>Dashboard</span>
                </Link>

                {userTier === 'free' && (
                  <Link
                    href="/subscription"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors cursor-pointer"
                  >
                    <i className="ri-vip-crown-line text-lg"></i>
                    <span>Upgrade to Premium</span>
                  </Link>
                )}
              </div>

              <div className="border-t border-slate-200 dark:border-slate-700 pt-2">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setShowSignOutModal(true);
                  }}
                  className="flex items-center gap-3 px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors w-full cursor-pointer"
                >
                  <i className="ri-logout-box-line text-lg"></i>
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {showSignOutModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 flex items-center justify-center bg-orange-100 dark:bg-orange-900/30 rounded-full">
                <i className="ri-logout-box-line text-3xl text-orange-600 dark:text-orange-400"></i>
              </div>
            </div>
            
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white text-center mb-3">
              Sign Out
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-center mb-6">
              Are you sure you want to sign out of your account?
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowSignOutModal(false)}
                className="flex-1 px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors whitespace-nowrap cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSignOut}
                className="flex-1 px-4 py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors whitespace-nowrap cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
