import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { PRICING_TIERS } from '../data/aquivonsData';
import { PricingSection } from './PricingSection';

interface PricingViewProps {
  onOpenTrial: (plan?: string) => void;
}

const currencyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function PricingView({ onOpenTrial }: PricingViewProps) {
  const [entitiesCount, setEntitiesCount] = useState(3);
  const [monthlyTxCount, setMonthlyTxCount] = useState(850);
  const [manualHoursPerMonth, setManualHoursPerMonth] = useState(24);

  const roiMetrics = useMemo(() => {
    const annualManualHours = manualHoursPerMonth * 12;
    const hoursReclaimed = Math.round(annualManualHours * 0.84);
    const internalHourlyRate = 85;
    const laborSavings = hoursReclaimed * internalHourlyRate;
    const cpaPrepSavings = entitiesCount * 1650;
    const recommendedPlan =
      entitiesCount <= 1 && monthlyTxCount <= 150
        ? { name: 'Starter', annualCost: 15 * 12 }
        : entitiesCount <= 5 && monthlyTxCount <= 2500
        ? { name: 'Pro', annualCost: 39 * 12 }
        : { name: 'Enterprise', annualCost: 149 * 12 };

    const netSavings = Math.max(0, laborSavings + cpaPrepSavings - recommendedPlan.annualCost);
    const roiMultiple = Math.max(1, Math.round(netSavings / recommendedPlan.annualCost));

    return {
      hoursReclaimed,
      laborSavings,
      cpaPrepSavings,
      recommendedPlan,
      netSavings,
      roiMultiple,
    };
  }, [entitiesCount, monthlyTxCount, manualHoursPerMonth]);

  const comparisonRows: { label: string; key: keyof (typeof PRICING_TIERS)[number]['limits'] }[] = [
    { label: 'Active Tax Entities', key: 'entities' },
    { label: 'Monthly OCR Documents', key: 'monthlyDocs' },
    { label: 'Ledger & ERP Integrations', key: 'erpSync' },
    { label: 'Supported Tax Jurisdictions', key: 'jurisdictions' },
    { label: 'API & Webhook Access', key: 'apiAccess' },
    { label: 'Support & Compliance SLA', key: 'sla' },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
          Pricing &amp; Return on Compliance
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
          Plans built for founders, finance teams, and accounting firms.
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
          Start with a 14-day full workspace trial. Compare exact plan limits and calculate your annual compliance ROI below.
        </p>
      </div>

      {/* 3-Tier Plan Cards */}
      <PricingSection onOpenTrial={onOpenTrial} />

      {/* Interactive ROI Calculator */}
      <section className="py-12 sm:py-16 border-t border-[#B1ADA1]/25 dark:border-[#3A3834]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 sm:p-8 lg:p-10 space-y-8">
            <div className="space-y-1.5 border-b border-[#B1ADA1]/25 dark:border-[#3A3834] pb-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compliance ROI Calculator</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#191918] dark:text-[#F4F3EE]">
                Quantify hours reclaimed and CPA fee reduction
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="roi-entities" className="font-medium text-[#191918] dark:text-[#F4F3EE]">
                      Active Legal Entities
                    </label>
                    <span className="font-mono font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                      {entitiesCount} {entitiesCount === 1 ? 'entity' : 'entities'}
                    </span>
                  </div>
                  <input
                    id="roi-entities"
                    type="range"
                    min={1}
                    max={15}
                    step={1}
                    value={entitiesCount}
                    onChange={(e) => setEntitiesCount(Number(e.target.value))}
                    className="w-full accent-[#C15F3C] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="roi-tx" className="font-medium text-[#191918] dark:text-[#F4F3EE]">
                      Monthly Receipts &amp; Ledger Entries
                    </label>
                    <span className="font-mono font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                      {monthlyTxCount.toLocaleString()} / mo
                    </span>
                  </div>
                  <input
                    id="roi-tx"
                    type="range"
                    min={50}
                    max={5000}
                    step={50}
                    value={monthlyTxCount}
                    onChange={(e) => setMonthlyTxCount(Number(e.target.value))}
                    className="w-full accent-[#C15F3C] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="roi-hours" className="font-medium text-[#191918] dark:text-[#F4F3EE]">
                      Current Manual Tax Prep Hours / Month
                    </label>
                    <span className="font-mono font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                      {manualHoursPerMonth} hrs / mo
                    </span>
                  </div>
                  <input
                    id="roi-hours"
                    type="range"
                    min={4}
                    max={80}
                    step={2}
                    value={manualHoursPerMonth}
                    onChange={(e) => setManualHoursPerMonth(Number(e.target.value))}
                    className="w-full accent-[#C15F3C] cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#B1ADA1]/30 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] p-5">
                  <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">Net Annual Value</p>
                  <p className="mt-1 font-mono text-3xl font-semibold text-[#C15F3C] dark:text-[#D97757] tabular-nums">
                    {currencyFmt.format(roiMetrics.netSavings)}
                  </p>
                  <p className="mt-1 text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
                    {roiMetrics.roiMultiple}x return on {roiMetrics.recommendedPlan.name} plan
                  </p>
                </div>

                <div className="rounded-xl border border-[#B1ADA1]/30 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] p-5">
                  <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">Annual Hours Reclaimed</p>
                  <p className="mt-1 font-mono text-3xl font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                    {roiMetrics.hoursReclaimed} hrs
                  </p>
                  <p className="mt-1 text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
                    84% reduction in manual close
                  </p>
                </div>

                <div className="sm:col-span-2 rounded-xl border border-[#B1ADA1]/30 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
                      Recommended Tier: <strong className="text-[#191918] dark:text-[#F4F3EE]">{roiMetrics.recommendedPlan.name}</strong>
                    </p>
                    <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
                      Est. CPA reconciliation fee reduction: {currencyFmt.format(roiMetrics.cpaPrepSavings)}/yr
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenTrial(roiMetrics.recommendedPlan.name)}
                    className="rounded-lg bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2 text-xs font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors"
                  >
                    Start {roiMetrics.recommendedPlan.name} Trial
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plan Comparison Matrix */}
      <section className="py-12 sm:py-16 border-t border-[#B1ADA1]/25 dark:border-[#3A3834]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#191918] dark:text-[#F4F3EE]">
              Detailed Plan Comparison Matrix
            </h2>
            <p className="text-sm text-[#5C5A54] dark:text-[#B1ADA1]">
              Exact capacity limits, integrations, and compliance SLAs across every tier.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#B1ADA1]/30 dark:border-[#3A3834] bg-[#F4F3EE]/60 dark:bg-[#141413]/70">
                  <th className="py-4 px-5 font-semibold text-[#191918] dark:text-[#F4F3EE]">
                    Capability &amp; Limit
                  </th>
                  {PRICING_TIERS.map((tier) => (
                    <th
                      key={tier.id}
                      className={`py-4 px-5 font-semibold whitespace-nowrap ${
                        tier.highlighted
                          ? 'text-[#C15F3C] dark:text-[#D97757]'
                          : 'text-[#191918] dark:text-[#F4F3EE]'
                      }`}
                    >
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B1ADA1]/20 dark:divide-[#3A3834]">
                {comparisonRows.map((row) => (
                  <tr key={row.key}>
                    <td className="py-3.5 px-5 font-medium text-[#191918] dark:text-[#F4F3EE]">
                      {row.label}
                    </td>
                    {PRICING_TIERS.map((tier) => (
                      <td
                        key={`${tier.id}-${row.key}`}
                        className="py-3.5 px-5 text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums"
                      >
                        {tier.limits[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
