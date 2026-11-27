import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Clock, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import { ENTITY_PROFILES } from '../data/aquivonsData';
import { FilingRow, FilingStatus } from '../types';

function useAnimatedNumber(target: number, duration = 420): number {
  const [value, setValue] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const start = currentRef.current;
    const diff = target - start;
    if (diff === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      currentRef.current = target;
      setValue(target);
      return;
    }

    let raf = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(start + diff * eased);
      currentRef.current = next;
      setValue(next);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

const currencyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function LiveTaxDashboard() {
  const [selectedEntityId, setSelectedEntityId] = useState<string>(ENTITY_PROFILES[0].id);
  const [statusFilter, setStatusFilter] = useState<'All' | FilingStatus>('All');
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number | null>(null);
  const [reconciling, setReconciling] = useState(false);
  const [reconcileStep, setReconcileStep] = useState(0);
  const [reconciledEntities, setReconciledEntities] = useState<Record<string, boolean>>({});

  const profile = useMemo(
    () => ENTITY_PROFILES.find((e) => e.id === selectedEntityId) ?? ENTITY_PROFILES[0],
    [selectedEntityId]
  );

  const isReconciled = Boolean(reconciledEntities[profile.id]);

  const targetReadiness = isReconciled ? Math.min(100, profile.readinessPct + 5) : profile.readinessPct;
  const targetDeductions = isReconciled
    ? profile.autoMatchedDeductions + 1420
    : profile.autoMatchedDeductions;
  const targetLiability = isReconciled
    ? Math.max(0, profile.estimatedLiability - 640)
    : profile.estimatedLiability;

  const animLiability = useAnimatedNumber(targetLiability);
  const animDeductions = useAnimatedNumber(targetDeductions);
  const animReadiness = useAnimatedNumber(targetReadiness);

  const displayedFilings: FilingRow[] = useMemo(() => {
    const rows = profile.filings.map((row) => {
      if (!isReconciled) return row;
      if (row.status === 'Auto-Verified') {
        return { ...row, status: 'Ready to Submit' as FilingStatus, confidence: '99.9%' };
      }
      if (row.status === 'Ready to Submit') {
        return { ...row, status: 'Filed & Accepted' as FilingStatus, confidence: '100%' };
      }
      return row;
    });
    if (statusFilter === 'All') return rows;
    return rows.filter((r) => r.status === statusFilter);
  }, [profile.filings, isReconciled, statusFilter]);

  // SVG chart dimensions
  const chartWidth = 540;
  const chartHeight = 165;
  const maxSeriesValue = useMemo(
    () => Math.max(...profile.monthlySeries.map((d) => d.revenue), 1),
    [profile.monthlySeries]
  );

  const handleRunReconcile = () => {
    if (reconciling) return;
    if (isReconciled) {
      setReconciledEntities((prev) => ({ ...prev, [profile.id]: false }));
      setReconcileStep(0);
      return;
    }

    setReconciling(true);
    setReconcileStep(1);
    window.setTimeout(() => setReconcileStep(2), 380);
    window.setTimeout(() => setReconcileStep(3), 760);
    window.setTimeout(() => {
      setReconciledEntities((prev) => ({ ...prev, [profile.id]: true }));
      setReconciling(false);
      setReconcileStep(0);
    }, 1150);
  };

  // Readiness circular ring geometry
  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - animReadiness / 100);

  return (
    <div
      aria-label="Interactive aquivons live tax compliance workspace"
      className="rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] shadow-xl shadow-[#191918]/[0.06] dark:shadow-black/40 overflow-hidden"
    >
      {/* Top Entity Switcher & Action Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#B1ADA1]/30 dark:border-[#3A3834] px-4 sm:px-6 py-4 bg-[#F4F3EE]/60 dark:bg-[#141413]/70">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select business entity">
          {ENTITY_PROFILES.map((entity) => {
            const active = entity.id === profile.id;
            return (
              <button
                key={entity.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedEntityId(entity.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C] ${
                  active
                    ? 'bg-[#FFFFFF] dark:bg-[#1E1D1B] text-[#191918] dark:text-[#F4F3EE] border border-[#B1ADA1]/45 dark:border-[#3A3834] shadow-xs'
                    : 'text-[#5C5A54] dark:text-[#B1ADA1] hover:text-[#191918] dark:hover:text-[#F4F3EE] border border-transparent'
                }`}
              >
                {entity.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
          <span className="font-mono text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
            {profile.taxId} · {profile.regime}
          </span>
          <button
            type="button"
            onClick={handleRunReconcile}
            disabled={reconciling}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#C15F3C] hover:bg-[#D97757] disabled:opacity-75 px-3.5 py-2 text-xs font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15F3C]"
          >
            {reconciling ? (
              <>
                <span className="h-3.5 w-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" aria-hidden="true" />
                <span>
                  {reconcileStep === 1
                    ? 'Scanning ledgers...'
                    : reconcileStep === 2
                    ? 'Matching deductions...'
                    : 'Verifying returns...'}
                </span>
              </>
            ) : isReconciled ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Reconcile Demo</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Run Auto-Reconcile</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 4 KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#B1ADA1]/25 dark:divide-[#3A3834] border-b border-[#B1ADA1]/30 dark:border-[#3A3834]">
        <div className="p-5 space-y-1">
          <p className="text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1]">
            Estimated Tax Liability
          </p>
          <p className="text-2xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE] tabular-nums">
            {currencyFmt.format(animLiability)}
          </p>
          <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
            {isReconciled ? '-$640 adjusted after reconcile' : 'Updated continuously from ledger'}
          </p>
        </div>

        <div className="p-5 space-y-1">
          <p className="text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1]">
            Auto-Matched Deductions
          </p>
          <p className="text-2xl font-semibold tracking-tight text-[#C15F3C] dark:text-[#D97757] tabular-nums">
            {currencyFmt.format(animDeductions)}
          </p>
          <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
            {isReconciled ? '+$1,420 newly matched' : '142 receipts OCR-verified'}
          </p>
        </div>

        <div className="p-5 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1]">
              Filing Readiness
            </p>
            <p className="text-2xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE] tabular-nums">
              {animReadiness}%
            </p>
            <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
              {isReconciled ? 'Audit bundle verified' : 'Pre-flight checks active'}
            </p>
          </div>
          <svg width="56" height="56" viewBox="0 0 56 56" className="shrink-0" aria-hidden="true">
            <circle
              cx="28"
              cy="28"
              r={ringRadius}
              fill="none"
              stroke="currentColor"
              strokeWidth="4.5"
              className="text-[#B1ADA1]/30 dark:text-[#3A3834]"
            />
            <circle
              cx="28"
              cy="28"
              r={ringRadius}
              fill="none"
              stroke="#C15F3C"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringDashOffset}
              transform="rotate(-90 28 28)"
              style={{ transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            />
          </svg>
        </div>

        <div className="p-5 space-y-1">
          <p className="text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1]">
            Next Deadline
          </p>
          <p className="text-2xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE] tabular-nums">
            {profile.nextDeadline}
          </p>
          <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
            {profile.daysRemaining} days remaining · Auto-queue armed
          </p>
        </div>
      </div>

      {/* Main Split: Animated Chart + Return Status Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#B1ADA1]/25 dark:divide-[#3A3834]">
        {/* Monthly Cash-Flow & Tax Liability Chart */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-[#191918] dark:text-[#F4F3EE]">
                Monthly Cash-Flow &amp; Tax Reserve
              </h3>
              <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
                Revenue vs. auto-matched deductions &amp; liability
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#5C5A54] dark:text-[#B1ADA1] shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-xs bg-[#B1ADA1]" aria-hidden="true" />
                <span>Revenue</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-xs bg-[#C15F3C]" aria-hidden="true" />
                <span>Tax Reserve</span>
              </span>
            </div>
          </div>

          <div className="relative">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label={`Monthly cash-flow and tax liability chart for ${profile.shortLabel}`}
            >
              {/* Grid lines */}
              {[0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = chartHeight - 24 - ratio * (chartHeight - 40);
                return (
                  <line
                    key={ratio}
                    x1={0}
                    y1={y}
                    x2={chartWidth}
                    y2={y}
                    stroke="currentColor"
                    strokeDasharray="3 4"
                    className="text-[#B1ADA1]/30 dark:text-[#3A3834]"
                  />
                );
              })}

              {profile.monthlySeries.map((point, idx) => {
                const slotW = chartWidth / profile.monthlySeries.length;
                const centerX = idx * slotW + slotW / 2;
                const availH = chartHeight - 40;
                const revH = (point.revenue / maxSeriesValue) * availH;
                const taxH = (point.taxLiability / maxSeriesValue) * availH;
                const isHovered = hoveredMonthIdx === idx;

                return (
                  <g
                    key={point.month}
                    onMouseEnter={() => setHoveredMonthIdx(idx)}
                    onMouseLeave={() => setHoveredMonthIdx(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={idx * slotW + 6}
                      y={8}
                      width={slotW - 12}
                      height={chartHeight - 30}
                      rx="6"
                      fill="transparent"
                    />
                    {/* Revenue bar */}
                    <rect
                      x={centerX - 18}
                      y={chartHeight - 24 - revH}
                      width={16}
                      height={Math.max(4, revH)}
                      rx="3"
                      className={`transition-opacity duration-150 ${
                        isHovered ? 'fill-[#8D897E] dark:fill-[#B1ADA1]' : 'fill-[#B1ADA1]/65 dark:fill-[#B1ADA1]/45'
                      }`}
                    />
                    {/* Tax Liability bar */}
                    <rect
                      x={centerX + 2}
                      y={chartHeight - 24 - taxH}
                      width={16}
                      height={Math.max(4, taxH)}
                      rx="3"
                      fill={isHovered ? '#D97757' : '#C15F3C'}
                    />
                    <text
                      x={centerX}
                      y={chartHeight - 6}
                      textAnchor="middle"
                      className="fill-[#5C5A54] dark:fill-[#B1ADA1] text-[11px] font-medium"
                    >
                      {point.month}
                    </text>
                  </g>
                );
              })}

              {/* Deduction trend polyline */}
              <polyline
                fill="none"
                stroke="#C15F3C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={profile.monthlySeries
                  .map((p, idx) => {
                    const slotW = chartWidth / profile.monthlySeries.length;
                    const x = idx * slotW + slotW / 2;
                    const y = chartHeight - 24 - (p.deductions / maxSeriesValue) * (chartHeight - 40);
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
            </svg>

            {/* Hover Tooltip */}
            {hoveredMonthIdx !== null && profile.monthlySeries[hoveredMonthIdx] && (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] px-3 py-2 text-xs tabular-nums">
                <span className="font-semibold text-[#191918] dark:text-[#F4F3EE]">
                  {profile.monthlySeries[hoveredMonthIdx].month} 2026
                </span>
                <span className="text-[#5C5A54] dark:text-[#B1ADA1]">
                  Rev: {currencyFmt.format(profile.monthlySeries[hoveredMonthIdx].revenue)}
                </span>
                <span className="text-[#5C5A54] dark:text-[#B1ADA1]">
                  Ded: {currencyFmt.format(profile.monthlySeries[hoveredMonthIdx].deductions)}
                </span>
                <span className="font-medium text-[#C15F3C] dark:text-[#D97757]">
                  Tax: {currencyFmt.format(profile.monthlySeries[hoveredMonthIdx].taxLiability)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Live Automation Feed & Return Status Table */}
        <div className="lg:col-span-7 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-[#191918] dark:text-[#F4F3EE]">
                Automated Return &amp; Filing Queue
              </h3>
              <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
                Filter statutory filings and inspect verification confidence
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F4F3EE] dark:bg-[#141413] p-1 border border-[#B1ADA1]/30 dark:border-[#3A3834]">
              {(['All', 'Ready to Submit', 'Auto-Verified', 'Filed & Accepted'] as const).map(
                (status) => {
                  const active = statusFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'bg-[#FFFFFF] dark:bg-[#1E1D1B] text-[#191918] dark:text-[#F4F3EE] shadow-xs'
                          : 'text-[#5C5A54] dark:text-[#B1ADA1] hover:text-[#191918] dark:hover:text-[#F4F3EE]'
                      }`}
                    >
                      {status === 'All' ? 'All' : status.split(' ')[0]}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#B1ADA1]/30 dark:border-[#3A3834] text-[#5C5A54] dark:text-[#B1ADA1]">
                  <th className="py-2.5 pr-3 font-medium">Filing</th>
                  <th className="py-2.5 px-3 font-medium">Jurisdiction</th>
                  <th className="py-2.5 px-3 font-medium text-right">Amount</th>
                  <th className="py-2.5 pl-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B1ADA1]/20 dark:divide-[#3A3834]">
                {displayedFilings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-6 text-center text-[#5C5A54] dark:text-[#B1ADA1]"
                    >
                      No filings match the selected status filter.
                    </td>
                  </tr>
                ) : (
                  displayedFilings.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-[#F4F3EE]/60 dark:hover:bg-[#141413]/50 transition-colors"
                    >
                      <td className="py-3 pr-3 font-medium text-[#191918] dark:text-[#F4F3EE] whitespace-nowrap">
                        <div>{row.form}</div>
                        <div className="text-[11px] font-normal text-[#5C5A54] dark:text-[#B1ADA1] tabular-nums">
                          {row.period} · {row.confidence} match
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[#5C5A54] dark:text-[#B1ADA1] whitespace-nowrap">
                        {row.jurisdiction}
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-medium text-[#191918] dark:text-[#F4F3EE] tabular-nums whitespace-nowrap">
                        {currencyFmt.format(row.amount)}
                      </td>
                      <td className="py-3 pl-3 text-right whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 font-medium ${
                            row.status === 'Filed & Accepted'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : row.status === 'Auto-Verified'
                              ? 'text-[#191918] dark:text-[#F4F3EE]'
                              : 'text-[#C15F3C] dark:text-[#D97757]'
                          }`}
                        >
                          {row.status === 'Filed & Accepted' ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          ) : row.status === 'Auto-Verified' ? (
                            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )}
                          <span>{row.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
