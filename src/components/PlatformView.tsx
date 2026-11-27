import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, Globe, SlidersHorizontal } from 'lucide-react';
import { JURISDICTION_RULES, OCR_SAMPLE_DOCUMENTS } from '../data/aquivonsData';

interface PlatformViewProps {
  onOpenTrial: (plan?: string) => void;
}

const currencyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const currencyExactFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function PlatformView({ onOpenTrial }: PlatformViewProps) {
  // 1. OCR Workbench state
  const [selectedDocId, setSelectedDocId] = useState(OCR_SAMPLE_DOCUMENTS[0].id);
  const activeDoc = useMemo(
    () => OCR_SAMPLE_DOCUMENTS.find((d) => d.id === selectedDocId) ?? OCR_SAMPLE_DOCUMENTS[0],
    [selectedDocId]
  );

  // 2. Multi-Jurisdiction filter state
  const [regionFilter, setRegionFilter] = useState<'All' | 'North America' | 'Europe & UK' | 'Asia-Pacific'>('All');
  const filteredJurisdictions = useMemo(() => {
    if (regionFilter === 'All') return JURISDICTION_RULES;
    return JURISDICTION_RULES.filter((j) => j.region === regionFilter);
  }, [regionFilter]);

  // 3. Interactive Tax Savings Simulator state
  const [annualRevenue, setAnnualRevenue] = useState(650000);
  const [entityType, setEntityType] = useState<'c-corp' | 's-corp' | 'sole-prop'>('c-corp');
  const [operatingExpenses, setOperatingExpenses] = useState(185000);
  const [contractorSpend, setContractorSpend] = useState(64000);
  const [rdRatioPct, setRdRatioPct] = useState(18);

  const simResults = useMemo(() => {
    const baseTaxRate =
      entityType === 'c-corp' ? 0.21 : entityType === 's-corp' ? 0.24 : 0.295;
    const stateCompositeRate = 0.055;

    // Standard manual filing often misses ~11% of eligible OpEx & R&D credits
    const manualCapturedOpex = operatingExpenses * 0.88 + contractorSpend * 0.92;
    const manualTaxableIncome = Math.max(0, annualRevenue - manualCapturedOpex);
    const baselineLiability = manualTaxableIncome * (baseTaxRate + stateCompositeRate);

    // aquivons continuous discovery captures full eligible OpEx, contractor W-8/1099 deductions, and R&D credit
    const fullCapturedOpex = operatingExpenses + contractorSpend;
    const aquivonsTaxableIncome = Math.max(0, annualRevenue - fullCapturedOpex);
    const rdCredit = annualRevenue * (rdRatioPct / 100) * 0.065;
    const aquivonsLiability = Math.max(
      0,
      aquivonsTaxableIncome * (baseTaxRate + stateCompositeRate) - rdCredit
    );

    const annualSavings = Math.max(0, baselineLiability - aquivonsLiability);
    const baselineEffectiveRate = annualRevenue > 0 ? (baselineLiability / annualRevenue) * 100 : 0;
    const aquivonsEffectiveRate = annualRevenue > 0 ? (aquivonsLiability / annualRevenue) * 100 : 0;

    return {
      baselineLiability,
      aquivonsLiability,
      annualSavings,
      rdCredit,
      baselineEffectiveRate,
      aquivonsEffectiveRate,
    };
  }, [annualRevenue, entityType, operatingExpenses, contractorSpend, rdRatioPct]);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-20">
        {/* Page Header */}
        <section className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
            aquivons Platform
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
            OCR intelligence, multi-jurisdiction rules, and live tax simulation.
          </h1>
          <p className="text-base leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
            Inspect how aquivons parses raw financial documents into deterministic statutory entries and test your own annual tax savings below.
          </p>
        </section>

        {/* Section 1: Interactive OCR Document Extraction Workbench */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Automated OCR &amp; GL Categorization</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#191918] dark:text-[#F4F3EE]">
                Inspect live line-item extraction
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-1">
              {OCR_SAMPLE_DOCUMENTS.map((doc) => {
                const active = doc.id === activeDoc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setSelectedDocId(doc.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#C15F3C] text-[#FFFFFF]'
                        : 'text-[#5C5A54] dark:text-[#B1ADA1] hover:text-[#191918] dark:hover:text-[#F4F3EE]'
                    }`}
                  >
                    {doc.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Simulated Source Invoice */}
            <div className="lg:col-span-5 rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 space-y-5">
              <div className="flex items-start justify-between border-b border-[#B1ADA1]/25 dark:border-[#3A3834] pb-4">
                <div>
                  <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">Source Document</p>
                  <p className="mt-0.5 text-base font-semibold text-[#191918] dark:text-[#F4F3EE]">
                    {activeDoc.vendor}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
                  {activeDoc.invoiceNumber}
                </span>
              </div>

              <div className="space-y-3">
                {activeDoc.lineItems.map((line) => (
                  <div
                    key={line.description}
                    className="flex items-start justify-between gap-4 text-sm border-b border-[#B1ADA1]/15 dark:border-[#3A3834]/60 pb-2.5"
                  >
                    <div>
                      <p className="font-medium text-[#191918] dark:text-[#F4F3EE]">
                        {line.description}
                      </p>
                      <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
                        Deductibility: {line.deductiblePct}%
                      </p>
                    </div>
                    <span className="font-mono text-sm font-medium text-[#191918] dark:text-[#F4F3EE] tabular-nums shrink-0">
                      {currencyExactFmt.format(line.amount)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 text-sm font-semibold">
                <span className="text-[#5C5A54] dark:text-[#B1ADA1]">Invoice Total ({activeDoc.date})</span>
                <span className="font-mono text-lg text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                  {currencyExactFmt.format(activeDoc.totalAmount)}
                </span>
              </div>
            </div>

            {/* Right: Deterministic Tax Classification Output */}
            <div className="lg:col-span-7 rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B1ADA1]/25 dark:border-[#3A3834] pb-4">
                  <div>
                    <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
                      aquivons Deterministic Mapping
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-[#191918] dark:text-[#F4F3EE]">
                      {activeDoc.taxCategory}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{activeDoc.confidence}% OCR Confidence</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#F4F3EE] dark:bg-[#141413] p-4 border border-[#B1ADA1]/25 dark:border-[#3A3834]">
                    <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">Assigned GL Account</p>
                    <p className="mt-1 font-mono text-sm font-medium text-[#191918] dark:text-[#F4F3EE]">
                      {activeDoc.glCode}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F4F3EE] dark:bg-[#141413] p-4 border border-[#B1ADA1]/25 dark:border-[#3A3834]">
                    <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">Eligible Tax Deduction</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#C15F3C] dark:text-[#D97757] tabular-nums">
                      {currencyExactFmt.format(activeDoc.deductibleAmount)}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F4F3EE] dark:bg-[#141413] p-4 border border-[#B1ADA1]/25 dark:border-[#3A3834]">
                  <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">Statutory Citation Applied</p>
                  <p className="mt-1 text-sm font-medium text-[#191918] dark:text-[#F4F3EE]">
                    {activeDoc.ruleApplied}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
                <span>Audit hash anchored to general ledger journal</span>
                <span className="font-mono">SHA-256 Verified</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Tax Savings Simulator */}
        <section
          id="tax-simulator"
          className="rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 sm:p-8 lg:p-10 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#B1ADA1]/25 dark:border-[#3A3834] pb-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive Tax Savings Simulator</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#191918] dark:text-[#F4F3EE]">
                Model your 2026 deduction recovery &amp; effective rate
              </h2>
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-[#F4F3EE] dark:bg-[#141413] p-1 border border-[#B1ADA1]/30 dark:border-[#3A3834]">
              {(
                [
                  { id: 'c-corp', label: 'C-Corp' },
                  { id: 's-corp', label: 'LLC / S-Corp' },
                  { id: 'sole-prop', label: 'Sole Prop' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEntityType(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    entityType === item.id
                      ? 'bg-[#FFFFFF] dark:bg-[#1E1D1B] text-[#191918] dark:text-[#F4F3EE] shadow-xs'
                      : 'text-[#5C5A54] dark:text-[#B1ADA1] hover:text-[#191918] dark:hover:text-[#F4F3EE]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="sim-revenue" className="font-medium text-[#191918] dark:text-[#F4F3EE]">
                    Annual Gross Revenue
                  </label>
                  <span className="font-mono font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                    {currencyFmt.format(annualRevenue)}
                  </span>
                </div>
                <input
                  id="sim-revenue"
                  type="range"
                  min={100000}
                  max={3000000}
                  step={25000}
                  value={annualRevenue}
                  onChange={(e) => setAnnualRevenue(Number(e.target.value))}
                  className="w-full accent-[#C15F3C] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="sim-opex" className="font-medium text-[#191918] dark:text-[#F4F3EE]">
                    Operating &amp; SaaS Expenses
                  </label>
                  <span className="font-mono font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                    {currencyFmt.format(operatingExpenses)}
                  </span>
                </div>
                <input
                  id="sim-opex"
                  type="range"
                  min={20000}
                  max={1000000}
                  step={5000}
                  value={operatingExpenses}
                  onChange={(e) => setOperatingExpenses(Number(e.target.value))}
                  className="w-full accent-[#C15F3C] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="sim-contractors" className="font-medium text-[#191918] dark:text-[#F4F3EE]">
                    1099 &amp; International Contractor Spend
                  </label>
                  <span className="font-mono font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                    {currencyFmt.format(contractorSpend)}
                  </span>
                </div>
                <input
                  id="sim-contractors"
                  type="range"
                  min={0}
                  max={400000}
                  step={4000}
                  value={contractorSpend}
                  onChange={(e) => setContractorSpend(Number(e.target.value))}
                  className="w-full accent-[#C15F3C] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="sim-rd" className="font-medium text-[#191918] dark:text-[#F4F3EE]">
                    Qualifying R&amp;D Payroll Share
                  </label>
                  <span className="font-mono font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                    {rdRatioPct}%
                  </span>
                </div>
                <input
                  id="sim-rd"
                  type="range"
                  min={0}
                  max={50}
                  step={2}
                  value={rdRatioPct}
                  onChange={(e) => setRdRatioPct(Number(e.target.value))}
                  className="w-full accent-[#C15F3C] cursor-pointer"
                />
              </div>
            </div>

            {/* Live Simulated Outputs */}
            <div className="lg:col-span-6 rounded-2xl border border-[#B1ADA1]/35 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#B1ADA1]/30 dark:border-[#3A3834] pb-5">
                <div>
                  <p className="text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1]">
                    Projected Annual Tax Savings
                  </p>
                  <p className="mt-1 font-mono text-4xl font-semibold text-[#C15F3C] dark:text-[#D97757] tabular-nums">
                    {currencyFmt.format(simResults.annualSavings)}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">Effective Rate Delta</p>
                  <p className="font-mono text-sm font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                    {simResults.baselineEffectiveRate.toFixed(1)}% →{' '}
                    <span className="text-[#C15F3C] dark:text-[#D97757]">
                      {simResults.aquivonsEffectiveRate.toFixed(1)}%
                    </span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#1E1D1B] p-4 border border-[#B1ADA1]/30 dark:border-[#3A3834]">
                  <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">Manual Filing Estimate</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                    {currencyFmt.format(simResults.baselineLiability)}
                  </p>
                </div>

                <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#1E1D1B] p-4 border border-[#C15F3C]/50">
                  <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">With aquivons Engine</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-[#191918] dark:text-[#F4F3EE] tabular-nums">
                    {currencyFmt.format(simResults.aquivonsLiability)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
                  Includes {currencyFmt.format(simResults.rdCredit)} estimated R&amp;D credit capture
                </p>
                <button
                  type="button"
                  onClick={() => onOpenTrial('Pro')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2.5 text-xs font-medium text-[#FFFFFF] whitespace-nowrap transition-colors"
                >
                  <span>Lock This Workspace</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Multi-Jurisdiction Tax Rules Explorer */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Multi-Jurisdiction Rules Engine</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#191918] dark:text-[#F4F3EE]">
                Supported statutory regimes &amp; filing forms
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-1">
              {(['All', 'North America', 'Europe & UK', 'Asia-Pacific'] as const).map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    regionFilter === reg
                      ? 'bg-[#191918] dark:bg-[#F4F3EE] text-[#FFFFFF] dark:text-[#141413]'
                      : 'text-[#5C5A54] dark:text-[#B1ADA1] hover:text-[#191918] dark:hover:text-[#F4F3EE]'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJurisdictions.map((rule) => (
              <article
                key={rule.id}
                className="rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#C15F3C] dark:text-[#D97757]">
                    {rule.region} · {rule.cadence}
                  </p>
                  <h3 className="text-lg font-semibold text-[#191918] dark:text-[#F4F3EE]">
                    {rule.jurisdiction}
                  </h3>
                  <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">{rule.authority}</p>
                </div>

                <div className="space-y-2 border-t border-[#B1ADA1]/25 dark:border-[#3A3834] pt-4 text-xs">
                  <div>
                    <span className="font-medium text-[#191918] dark:text-[#F4F3EE]">Forms: </span>
                    <span className="text-[#5C5A54] dark:text-[#B1ADA1]">{rule.forms}</span>
                  </div>
                  <div>
                    <span className="font-medium text-[#191918] dark:text-[#F4F3EE]">Coverage: </span>
                    <span className="text-[#5C5A54] dark:text-[#B1ADA1]">{rule.automationCoverage}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
