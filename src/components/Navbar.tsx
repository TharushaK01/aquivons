import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { RouteId } from '../types';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenTrial: (plan?: string) => void;
}

const NAV_ITEMS: { id: RouteId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'platform', label: 'Platform' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'about', label: 'About & Team' },
];

export function Navbar({
  currentRoute,
  onNavigate,
  isDark,
  onToggleTheme,
  onOpenTrial,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: RouteId) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#B1ADA1]/30 dark:border-[#3A3834] bg-[#F4F3EE]/95 dark:bg-[#141413]/95 transition-colors duration-200">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 h-16">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="aquivons Home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C] rounded-md py-1 whitespace-nowrap shrink-0"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C] rounded-sm ${
                  active
                    ? 'text-[#191918] dark:text-[#F4F3EE]'
                    : 'text-[#5C5A54] hover:text-[#191918] dark:text-[#B1ADA1] dark:hover:text-[#F4F3EE]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#C15F3C]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switch + Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] text-[#191918] dark:text-[#F4F3EE] hover:border-[#C15F3C] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C] shrink-0"
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => onOpenTrial('Pro')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F3EE] dark:focus-visible:ring-offset-[#141413]"
          >
            Start Free Trial
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] text-[#191918] dark:text-[#F4F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#B1ADA1]/30 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? 'bg-[#F4F3EE] dark:bg-[#141413] text-[#C15F3C]'
                      : 'text-[#191918] dark:text-[#F4F3EE]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-xs text-[#C15F3C]">Current</span>}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTrial('Pro');
              }}
              className="mt-2 w-full rounded-lg bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors"
            >
              Start Free Trial
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
