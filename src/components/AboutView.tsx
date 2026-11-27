import { useState } from 'react';
import { ArrowRight, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../data/aquivonsData';
import { LeaderProfile } from '../types';

interface AboutViewProps {
  onOpenTrial: (plan?: string) => void;
}

function LeaderCard({ leader }: { leader: LeaderProfile }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] overflow-hidden flex flex-col sm:flex-row items-stretch">
      <div className="sm:w-56 md:w-64 shrink-0 bg-[#E7E4DB] dark:bg-[#272522] relative aspect-square sm:aspect-auto">
        {imgError ? (
          <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F3EE] to-[#E3DFD3] dark:from-[#1E1D1B] dark:to-[#141413] p-6 text-center">
            <span className="font-editorial text-4xl font-semibold text-[#C15F3C]">
              {leader.initials}
            </span>
            <span className="mt-2 text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1]">
              {leader.name}
            </span>
          </div>
        ) : (
          <img
            src={leader.imagePath}
            alt={`${leader.name}, ${leader.role} at aquivons`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
              {leader.role}
            </p>
            <h3 className="mt-1 text-2xl font-semibold text-[#191918] dark:text-[#F4F3EE]">
              {leader.name}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
            {leader.bio}
          </p>
        </div>

        <div className="border-t border-[#B1ADA1]/25 dark:border-[#3A3834] pt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
          {leader.focusAreas.map((area, idx) => (
            <span key={area} className="inline-flex items-center gap-3">
              <span>{area}</span>
              {idx < leader.focusAreas.length - 1 && (
                <span aria-hidden="true" className="text-[#B1ADA1]">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: 'AES-256 & TLS 1.3 Vaults',
    description:
      'Every general ledger token, receipt PDF, and tax return schedule is encrypted with AES-256 at rest and TLS 1.3 in transit inside isolated per-entity keyrings.',
  },
  {
    icon: ShieldCheck,
    title: 'SOC 2 Type II Controls',
    description:
      'Continuous automated access auditing, least-privilege IAM boundaries, and immutable SHA-256 ledger logs keep every filing verifiable for external CPAs.',
  },
  {
    icon: KeyRound,
    title: 'Read-Only Bank & ERP Sync',
    description:
      'aquivons connects via scoped OAuth tokens with strict read-only ledger permissions—never storing raw banking credentials or initiating unauthorized transfers.',
  },
];

export function AboutView({ onOpenTrial }: AboutViewProps) {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-20">
        {/* Mission & Philosophy */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
              About aquivons
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
              Replacing seasonal tax chaos with deterministic financial architecture.
            </h1>
            <p className="text-base leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
              aquivons was founded on a straightforward engineering premise: corporate and freelance tax compliance is a continuous data-pipeline problem, not an annual spreadsheet crisis. By unifying receipt OCR, multi-jurisdiction statutory rules, and general ledger reconciliation into a single deterministic engine, we give founders and finance teams real-time clarity over every dollar owed or saved.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-semibold text-[#191918] dark:text-[#F4F3EE]">
              Engineering Philosophy
            </h2>
            <ul className="space-y-4 text-sm text-[#5C5A54] dark:text-[#B1ADA1]">
              <li>
                <strong className="block font-medium text-[#191918] dark:text-[#F4F3EE]">
                  01. Traceability Before Speed
                </strong>
                Every automated deduction links directly to the source invoice, bank line, and tax code citation.
              </li>
              <li>
                <strong className="block font-medium text-[#191918] dark:text-[#F4F3EE]">
                  02. Real-Time Accrual Over Year-End Surprises
                </strong>
                Estimated liabilities update continuously as transactions clear—eliminating Q4 cash-flow shocks.
              </li>
              <li>
                <strong className="block font-medium text-[#191918] dark:text-[#F4F3EE]">
                  03. Calm, High-Contrast Craft
                </strong>
                Financial software should read like a precision instrument, free from visual clutter and ambiguity.
              </li>
            </ul>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="space-y-8 border-t border-[#B1ADA1]/25 dark:border-[#3A3834] pt-16">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
              Leadership
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
              The leadership team behind aquivons.
            </h2>
            <p className="text-sm sm:text-base text-[#5C5A54] dark:text-[#B1ADA1]">
              Combining regulatory tax-automation strategy with high-reliability distributed systems engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {LEADERSHIP_TEAM.map((leader) => (
              <LeaderCard key={leader.id} leader={leader} />
            ))}
          </div>
        </section>

        {/* Security & Compliance Architecture */}
        <section className="space-y-8 border-t border-[#B1ADA1]/25 dark:border-[#3A3834] pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C15F3C] dark:text-[#D97757]">
                Security Architecture
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#191918] dark:text-[#F4F3EE]">
                Cryptographic isolation built for regulated financial data.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenTrial('Enterprise')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap self-start md:self-auto transition-colors"
            >
              <span>Schedule Architecture Review</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 space-y-3"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F4F3EE] dark:bg-[#141413] text-[#C15F3C] dark:text-[#D97757] border border-[#B1ADA1]/30 dark:border-[#3A3834]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#191918] dark:text-[#F4F3EE]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5C5A54] dark:text-[#B1ADA1]">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
