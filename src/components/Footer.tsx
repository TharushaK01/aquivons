import { RouteId } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onOpenTrial: (plan?: string) => void;
}

export function Footer({ onNavigate, onOpenTrial }: FooterProps) {
  return (
    <footer className="border-t border-[#B1ADA1]/35 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] transition-colors duration-200">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C] rounded-md"
            >
              <BrandLogo />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
              Automated tax intelligence and deterministic ledger reconciliation for modern businesses, founders, and accounting teams.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
              <span>AES-256 Encrypted</span>
              <span aria-hidden="true">·</span>
              <span>SOC 2 Type II</span>
              <span aria-hidden="true">·</span>
              <span>2026 Tax Rules</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C5A54] dark:text-[#B1ADA1]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-[#191918] dark:text-[#F4F3EE] hover:text-[#C15F3C] dark:hover:text-[#D97757] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#platform"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('platform');
                  }}
                  className="text-[#191918] dark:text-[#F4F3EE] hover:text-[#C15F3C] dark:hover:text-[#D97757] transition-colors"
                >
                  Platform &amp; Simulator
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('pricing');
                  }}
                  className="text-[#191918] dark:text-[#F4F3EE] hover:text-[#C15F3C] dark:hover:text-[#D97757] transition-colors"
                >
                  Pricing &amp; ROI
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="text-[#191918] dark:text-[#F4F3EE] hover:text-[#C15F3C] dark:hover:text-[#D97757] transition-colors"
                >
                  About &amp; Team
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C5A54] dark:text-[#B1ADA1]">
              Compliance Ready
            </h3>
            <p className="text-sm leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
              Connect your general ledger and run a live 2026 deduction audit in under five minutes.
            </p>
            <button
              type="button"
              onClick={() => onOpenTrial('Pro')}
              className="inline-flex items-center justify-center rounded-lg bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-colors"
            >
              Start Free Trial
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#B1ADA1]/25 dark:border-[#3A3834] pt-6 text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
          <p>© {new Date().getFullYear()} aquivons Inc. All rights reserved.</p>
          <p className="tabular-nums">Tax Year 2026 Engine · Direct E-File Ready</p>
        </div>
      </div>
    </footer>
  );
}
