'use client';

import { useState, ReactNode } from 'react';
import { useAuth } from '@/lib/auth/authContext';
import LoginModal from './LoginModal';
import UpgradeModal from './UpgradeModal';

interface PremiumGateProps {
  feature: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export default function PremiumGate({ feature, children, fallback }: PremiumGateProps) {
  const { isAuthenticated, userTier, hasFeature } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const featureKey = feature as keyof ReturnType<typeof hasFeature>;
  const hasAccess = hasFeature(featureKey as any);

  if (hasAccess) {
    return <>{children}</>;
  }

  const handleClick = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
    } else if (userTier === 'free') {
      setShowUpgradeModal(true);
    }
  };

  return (
    <>
      <div onClick={handleClick} className="cursor-pointer relative">
        {fallback || (
          <>
            <div className="blur-sm pointer-events-none select-none opacity-60">
              {children}
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-md rounded-xl">
              <div className="text-center p-6 max-w-sm">
                <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-amber-500 to-orange-500 rounded-full mx-auto mb-4 shadow-lg">
                  <i className="ri-lock-line text-3xl text-white"></i>
                </div>
                <h4 className="text-white font-bold text-lg mb-2">Premium Feature</h4>
                <p className="text-slate-200 text-sm mb-4">
                  {!isAuthenticated ? 'Sign in to unlock this feature' : 'Upgrade to Premium to access'}
                </p>
                <button className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl whitespace-nowrap">
                  {!isAuthenticated ? 'Sign In' : 'Upgrade Now'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />

      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
    </>
  );
}