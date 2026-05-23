import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export interface TourStep {
  target: string;
  title: string;
  content: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
}

const TOUR_KEY = 'business_nexus_tour_done';

const dashboardSteps: TourStep[] = [
  {
    target: '[data-tour="role-badge"]',
    title: 'Your role',
    content: 'Business Nexus shows a tailored dashboard for Entrepreneurs or Investors.',
    placement: 'bottom',
  },
  {
    target: '[data-tour="wallet-balance"]',
    title: 'Wallet balance',
    content: 'View your simulated wallet balance and open the payments center.',
    placement: 'bottom',
  },
  {
    target: '[data-tour="quick-links"]',
    title: 'All modules',
    content: 'Jump to messages, schedule, video calls, payments, document chamber, and more.',
    placement: 'top',
  },
  {
    target: '[data-tour="sidebar-nav"]',
    title: 'Navigation',
    content: 'Use the sidebar on desktop — all features are listed here too.',
    placement: 'right',
  },
  {
    target: '[data-tour="tour-trigger"]',
    title: 'Replay anytime',
    content: 'Click "Take tour" in the header to run this walkthrough again.',
    placement: 'bottom',
  },
];

interface TourContextValue {
  isActive: boolean;
  currentStep: number;
  steps: TourStep[];
  startTour: () => void;
  endTour: () => void;
  nextStep: () => void;
  prevStep: () => void;
}

const TourContext = createContext<TourContextValue | undefined>(undefined);

export const TourProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const location = useLocation();

  const startTour = useCallback(() => {
    setCurrentStep(0);
    setIsActive(true);
  }, []);

  const endTour = useCallback(() => {
    setIsActive(false);
    localStorage.setItem(TOUR_KEY, 'true');
  }, []);

  const nextStep = useCallback(() => {
    setCurrentStep(s => {
      if (s >= dashboardSteps.length - 1) {
        endTour();
        return 0;
      }
      return s + 1;
    });
  }, [endTour]);

  const prevStep = useCallback(() => {
    setCurrentStep(s => Math.max(0, s - 1));
  }, []);

  useEffect(() => {
    const isDashboard =
      location.pathname.includes('/dashboard/entrepreneur') ||
      location.pathname.includes('/dashboard/investor');
    const done = localStorage.getItem(TOUR_KEY);
    if (isDashboard && !done) {
      const timer = setTimeout(startTour, 800);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, startTour]);

  return (
    <TourContext.Provider
      value={{
        isActive,
        currentStep,
        steps: dashboardSteps,
        startTour,
        endTour,
        nextStep,
        prevStep,
      }}
    >
      {children}
    </TourContext.Provider>
  );
};

export const useTour = (): TourContextValue => {
  const ctx = useContext(TourContext);
  if (!ctx) throw new Error('useTour must be used within TourProvider');
  return ctx;
};
