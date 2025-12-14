import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { AgeCalculator } from './components/calculators/AgeCalculator';
import { BMICalculator } from './components/calculators/BMICalculator';
import { PercentageCalculator } from './components/calculators/PercentageCalculator';
import { UnitConverter } from './components/calculators/UnitConverter';
import { DiscountCalculator } from './components/calculators/DiscountCalculator';
import { ZakatCalculator } from './components/calculators/ZakatCalculator';
import { LoanCalculator } from './components/calculators/LoanCalculator';
import { HistoryView } from './components/HistoryView';
import { PremiumPlaceholder } from './components/calculators/PremiumPlaceholder';
import { PaymentModal } from './components/PaymentModal';
import { AppView } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isDark, setIsDark] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);

  // Initialize theme from local storage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const shouldBeDark = savedTheme === 'dark' || (!savedTheme && systemDark);
    setIsDark(shouldBeDark);
    
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Initialize premium status from local storage
  useEffect(() => {
    const savedPremium = localStorage.getItem('isPremium');
    if (savedPremium === 'true') {
      setIsPremium(true);
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !isDark;
    setIsDark(newMode);
    
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const openPaymentModal = () => setPaymentModalOpen(true);
  
  const handlePurchaseSuccess = () => {
    setIsPremium(true);
    localStorage.setItem('isPremium', 'true');
    setPaymentModalOpen(false);
  };

  // Developer utility to reset premium for testing
  const resetPurchase = () => {
    setIsPremium(false);
    localStorage.removeItem('isPremium');
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard onNavigate={setCurrentView} />;
      case AppView.AGE_CALC:
        return <AgeCalculator isPremium={isPremium} onUpgrade={openPaymentModal} />;
      case AppView.BMI_CALC:
        return <BMICalculator isPremium={isPremium} onUpgrade={openPaymentModal} />;
      case AppView.PERCENT_CALC:
        return <PercentageCalculator />;
      case AppView.UNIT_CONVERT:
        return <UnitConverter />;
      case AppView.DISCOUNT_CALC:
        return <DiscountCalculator />;
      case AppView.ZAKAT_CALC:
        if (!isPremium) return <PremiumPlaceholder title="Zakat Calculator" description="Calculate your Zakat accurately according to Nisab thresholds." onUpgrade={openPaymentModal} />;
        return <ZakatCalculator />;
      case AppView.LOAN_CALC:
        if (!isPremium) return <PremiumPlaceholder title="Loan & EMI Calculator" description="Complete amortization schedules, total interest breakdown, and payment planning." onUpgrade={openPaymentModal} />;
        return <LoanCalculator />;
      case AppView.HISTORY:
        if (!isPremium) return <PremiumPlaceholder title="History & Export" description="Save your calculation history and export results to PDF." onUpgrade={openPaymentModal} />;
        return <HistoryView />;
      case AppView.SETTINGS:
        return (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-4 dark:text-white">Settings</h2>
            <div className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-700">
               <span className="dark:text-slate-300">Dark Mode</span>
               <button onClick={toggleTheme} className={`w-12 h-6 rounded-full p-1 transition-colors ${isDark ? 'bg-primary-500' : 'bg-slate-300'}`}>
                 <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isDark ? 'translate-x-6' : ''}`} />
               </button>
            </div>
            <div className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-700">
               <span className="dark:text-slate-300">Premium Status</span>
               <div className="flex items-center gap-4">
                 <span className={`text-sm font-bold ${isPremium ? 'text-green-500' : 'text-slate-400'}`}>{isPremium ? 'ACTIVE' : 'FREE TIER'}</span>
                 {isPremium && (
                   <button onClick={resetPurchase} className="text-xs text-red-400 hover:text-red-500 underline">
                     Reset (Dev)
                   </button>
                 )}
               </div>
            </div>
            <div className="py-4 text-xs text-slate-400">
              Version 1.1.0
            </div>
          </div>
        );
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <>
      <Layout 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        isDark={isDark}
        toggleTheme={toggleTheme}
        isPremium={isPremium}
        togglePremium={openPaymentModal}
      >
        {renderContent()}
      </Layout>
      
      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        onSuccess={handlePurchaseSuccess}
      />
    </>
  );
}

export default App;