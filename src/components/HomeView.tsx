import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CORE_CAPABILITIES, FAQ_ITEMS, WORKFLOW_STEPS } from '../data/aquivonsData';
import { RouteId } from '../types';
import { HeroCanvas3D } from './HeroCanvas3D';
import { LiveTaxDashboard } from './LiveTaxDashboard';
import { PricingSection } from './PricingSection';

interface HomeViewProps {
  isDark: boolean;
  onNavigate: (route: RouteId) => void;
  onOpenTrial: (plan?: string) => void;
}

export function HomeView({ isDark, onNavigate, onOpenTrial }: HomeViewProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div>
      {/* Hero Section with Interactive 3D Three.js Backdrop & Live Animated Dashboard */}
      <section className="relative overflow-hidden border-b border-[#B1ADA1]/30 dark:border-[#3A3834]">
        <HeroCanvas3D isDark={isDark} />

        {/* Subtle editorial scrim for high-contrast WCAG AAA text legibility without backdrop-blur */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F3EE]/80 via-[#F4F3EE]/55 to-[#F4F3EE]/95 dark:from-[#141413]/85 dark:via-[#141413]/60 dark:to-[#141413]/95"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-24">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2.5 border-b border-[#C15F3C]/50 pb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C15F3C] dark:text-[#D97757]">
              <span>Automated Tax Intelligence</span>
              <span aria-hidden="true">·</span>
              <span>2026 Ready</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-[#191918] dark:text-[#F4F3EE]">
              Tax compliance, automated with architectural precision.
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
              aquivons connects your ledgers, categorizes deductions in real time, and prepares audit-ready filings automatically—turning weeks of tax prep into minutes.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenTrial('Pro')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C15F3C] hover:bg-[#D97757] px-5 py-3 text-sm font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C]"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('platform')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#B1ADA1]/60 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] hover:border-[#C15F3C] px-5 py-3 text-sm font-medium text-[#191918] dark:text-[#F4F3EE] whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C]"
              >
                <span>Explore Live Simulator</span>
              </button>
            </div>
          </div>

          {/* Centerpiece Live Interactive HTML/CSS/SVG Dashboard */}
          <div className="mt-10 sm:mt-12">
            <LiveTaxDashboard />
          </div>
        </div>
      </section>

      {/* Core Capabilities Bento Grid */}
      <section className="py-16 sm:py-24 border-b border-[#B1ADA1]/25 dark:border-[#3A3834]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
              Core Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
              Deterministic tax engineering across every ledger entry.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {CORE_CAPABILITIES.map((cap, idx) => {
              const colClass =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <article
                  key={cap.id}
                  className={`${colClass} flex flex-col justify-between rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 sm:p-8`}
                >
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#B1ADA1]/25 dark:border-[#3A3834] pb-4">
                      <span className="font-mono text-xs font-medium text-[#C15F3C] dark:text-[#D97757] tabular-nums">
                        {cap.index}.
                      </span>
                      <span className="text-xs text-[#5C5A54] dark:text-[#B1ADA1] text-right">
                        {cap.metricContext}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="text-xl font-semibold text-[#191918] dark:text-[#F4F3EE]">
                        {cap.title}
                      </h3>
                      <span className="font-mono text-2xl font-semibold text-[#C15F3C] dark:text-[#D97757] tabular-nums shrink-0">
                        {cap.metric}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
                      {cap.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#B1ADA1]/20 dark:border-[#3A3834] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
                    {cap.details.map((detail, dIdx) => (
                      <span key={detail} className="inline-flex items-center gap-3">
                        <span>{detail}</span>
                        {dIdx < cap.details.length - 1 && (
                          <span aria-hidden="true" className="text-[#B1ADA1]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Automated Workflow Section */}
      <section className="py-16 sm:py-24 border-b border-[#B1ADA1]/25 dark:border-[#3A3834] bg-[#FFFFFF]/55 dark:bg-[#1E1D1B]/45">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
                Compliance Workflow
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
                From raw bank feed to accepted return in three structured steps.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('platform')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C15F3C] dark:text-[#D97757] hover:underline self-start md:self-auto"
            >
              <span>Inspect OCR &amp; Rule Engine</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <span className="font-mono text-sm font-semibold text-[#C15F3C] dark:text-[#D97757] tabular-nums">
                    Step {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-[#191918] dark:text-[#F4F3EE]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
                    {item.description}
                  </p>
                </div>
                <p className="border-t border-[#B1ADA1]/25 dark:border-[#3A3834] pt-3 text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
                  {item.meta}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Tier Pricing Section */}
      <div className="border-b border-[#B1ADA1]/25 dark:border-[#3A3834]">
        <PricingSection onOpenTrial={onOpenTrial} />
      </div>

      {/* SEO-Rich FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6">
          <div className="space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
              Security &amp; Accuracy FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
              Questions finance leaders ask before automating tax compliance.
            </h2>
          </div>

          <div className="divide-y divide-[#B1ADA1]/30 dark:divide-[#3A3834] rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B]">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="px-6 py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C] rounded-md"
                  >
                    <span className="text-base font-medium text-[#191918] dark:text-[#F4F3EE]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5C5A54] dark:text-[#B1ADA1] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C15F3C]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
