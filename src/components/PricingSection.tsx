import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/aquivonsData';

interface PricingSectionProps {
  onOpenTrial: (plan: string) => void;
}

export function PricingSection({ onOpenTrial }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');

  return (
    <section id="pricing-tiers" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
              Transparent Pricing
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
              Predictable compliance plans scaled to your ledger volume.
            </h2>
            <p className="text-sm sm:text-base text-[#5C5A54] dark:text-[#B1ADA1]">
              Every plan includes 2026 statutory tax updates, encrypted receipt storage, and direct e-file readiness.
            </p>
          </div>

          {/* Monthly / Annual Billing Toggle */}
          <div
            className="inline-flex items-center gap-1 rounded-xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-1 self-start md:self-auto"
            role="group"
            aria-label="Billing frequency"
          >
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              aria-pressed={billing === 'monthly'}
              className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                billing === 'monthly'
                  ? 'bg-[#191918] dark:bg-[#F4F3EE] text-[#FFFFFF] dark:text-[#141413]'
                  : 'text-[#5C5A54] dark:text-[#B1ADA1] hover:text-[#191918] dark:hover:text-[#F4F3EE]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              aria-pressed={billing === 'annual'}
              className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                billing === 'annual'
                  ? 'bg-[#C15F3C] text-[#FFFFFF]'
                  : 'text-[#5C5A54] dark:text-[#B1ADA1] hover:text-[#191918] dark:hover:text-[#F4F3EE]'
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isAnnual = billing === 'annual';
            const displayPrice = isAnnual ? tier.annualMonthlyPrice : tier.monthlyPrice;

            return (
              <article
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1E1D1B] transition-colors duration-200 ${
                  tier.highlighted
                    ? 'border-2 border-[#C15F3C] shadow-lg shadow-[#C15F3C]/10'
                    : 'border border-[#B1ADA1]/40 dark:border-[#3A3834]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold text-[#191918] dark:text-[#F4F3EE]">
                      {tier.name}
                    </h3>
                    {tier.highlighted && (
                      <span className="rounded-md bg-[#C15F3C] px-2.5 py-1 text-[11px] font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-[#5C5A54] dark:text-[#B1ADA1]">
                    {tier.audience}
                  </p>

                  <div className="mt-6 pb-6 border-b border-[#B1ADA1]/25 dark:border-[#3A3834]">
                    {displayPrice !== null ? (
                      <div className="flex items-baseline gap-1.5">
                        <span
                          key={`${tier.id}-${billing}`}
                          className="text-4xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE] tabular-nums"
                        >
                          ${displayPrice}
                        </span>
                        <span className="text-sm text-[#5C5A54] dark:text-[#B1ADA1]">
                          / month
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
                          {tier.customLabel ?? 'Custom'}
                        </span>
                        <span className="text-sm text-[#5C5A54] dark:text-[#B1ADA1]">
                          annual volume
                        </span>
                      </div>
                    )}
                    <p className="mt-1.5 text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
                      {displayPrice !== null
                        ? isAnnual
                          ? `Billed annually ($${displayPrice * 12}/yr)`
                          : 'Billed monthly · switch anytime'
                        : 'Tailored SLA & volume pricing for multi-entity orgs'}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-[#191918] dark:text-[#F4F3EE]">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="h-4 w-4 text-[#C15F3C] dark:text-[#D97757] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-[#5C5A54] dark:text-[#B1ADA1]">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenTrial(tier.name)}
                  className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C] ${
                    tier.highlighted
                      ? 'bg-[#C15F3C] hover:bg-[#D97757] text-[#FFFFFF]'
                      : 'border border-[#B1ADA1]/60 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] text-[#191918] dark:text-[#F4F3EE] hover:border-[#C15F3C]'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
