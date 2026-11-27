import { useCallback, useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { PlatformView } from './components/PlatformView';
import { PricingView } from './components/PricingView';
import { TrialModal } from './components/TrialModal';
import { RouteId } from './types';

const ROUTE_META: Record<RouteId, { title: string; description: string }> = {
  home: {
    title: 'aquivons — Automated Tax Filing & Financial Compliance',
    description:
      'aquivons connects your ledgers, categorizes deductions in real time, and prepares audit-ready filings automatically.',
  },
  platform: {
    title: 'Platform & Tax Savings Simulator — aquivons',
    description:
      'Explore aquivons automated OCR extraction, multi-jurisdiction tax rules, and live 2026 tax savings simulator.',
  },
  pricing: {
    title: 'Pricing & Compliance ROI — aquivons',
    description:
      'Transparent monthly and annual compliance plans for freelancers, SMEs, and accounting firms, plus interactive ROI calculator.',
  },
  about: {
    title: 'About & Leadership Team — aquivons',
    description:
      'Meet Shameela Gurumulla (CEO) and Tharusha Kavinda (Lead Software Engineer) and explore aquivons security architecture.',
  },
};

function parseHashRoute(): RouteId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'platform' || hash === 'pricing' || hash === 'about' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => parseHashRoute());
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });
  const [trialOpen, setTrialOpen] = useState(false);
  const [trialPlan, setTrialPlan] = useState('Pro');

  // Sync URL hash changes (browser back/forward)
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update document title and meta description per route
  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route]);

  const handleNavigate = useCallback((nextRoute: RouteId) => {
    setRoute(nextRoute);
    const targetHash = `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem('aquivons-theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const handleOpenTrial = useCallback((plan = 'Pro') => {
    setTrialPlan(plan);
    setTrialOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EE] text-[#191918] dark:bg-[#141413] dark:text-[#F4F3EE] transition-colors duration-200">
      <Navbar
        currentRoute={route}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenTrial={handleOpenTrial}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            isDark={isDark}
            onNavigate={handleNavigate}
            onOpenTrial={handleOpenTrial}
          />
        )}
        {route === 'platform' && <PlatformView onOpenTrial={handleOpenTrial} />}
        {route === 'pricing' && <PricingView onOpenTrial={handleOpenTrial} />}
        {route === 'about' && <AboutView onOpenTrial={handleOpenTrial} />}
      </main>

      <Footer onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />

      <TrialModal
        isOpen={trialOpen}
        defaultPlan={trialPlan}
        onClose={() => setTrialOpen(false)}
      />
    </div>
  );
}
