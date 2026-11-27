import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface TrialModalProps {
  isOpen: boolean;
  defaultPlan: string;
  onClose: () => void;
}

export function TrialModal({ isOpen, defaultPlan, onClose }: TrialModalProps) {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(defaultPlan || 'Pro');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedPlan(defaultPlan || 'Pro');
    setSubmitted(false);
    setErrorMsg('');
  }, [defaultPlan, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#B1ADA1]/40 dark:border-[#3A3834] bg-[#FFFFFF] dark:bg-[#1E1D1B] p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#C15F3C] dark:text-[#D97757]">
              14-Day Compliance Workspace
            </p>
            <h2
              id="trial-modal-title"
              className="mt-1 text-2xl font-semibold text-[#191918] dark:text-[#F4F3EE]"
            >
              {submitted ? 'Workspace Provisioned' : 'Start your aquivons trial'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#B1ADA1]/35 dark:border-[#3A3834] text-[#5C5A54] dark:text-[#B1ADA1] hover:text-[#191918] dark:hover:text-[#F4F3EE]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-xl border border-emerald-600/30 bg-emerald-50 dark:bg-emerald-950/30 p-4 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-[#191918] dark:text-[#F4F3EE] space-y-1">
                <p className="font-medium">
                  Welcome, {fullName}. Your {selectedPlan} environment is ready.
                </p>
                <p className="text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
                  Onboarding credentials and read-only ledger setup instructions have been prepared for{' '}
                  <span className="font-medium text-[#191918] dark:text-[#F4F3EE]">{workEmail}</span>.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-lg bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors"
            >
              Return to aquivons
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="trial-name"
                className="block text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1] mb-1.5"
              >
                Full Name
              </label>
              <input
                id="trial-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jordan Ellis"
                className="w-full rounded-lg border border-[#B1ADA1]/50 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] px-3.5 py-2.5 text-sm text-[#191918] dark:text-[#F4F3EE] focus:border-[#C15F3C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="trial-email"
                className="block text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1] mb-1.5"
              >
                Work Email
              </label>
              <input
                id="trial-email"
                type="email"
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="jordan@company.com"
                className="w-full rounded-lg border border-[#B1ADA1]/50 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] px-3.5 py-2.5 text-sm text-[#191918] dark:text-[#F4F3EE] focus:border-[#C15F3C] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="trial-company"
                  className="block text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1] mb-1.5"
                >
                  Entity / Company
                </label>
                <input
                  id="trial-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Acme Labs Inc."
                  className="w-full rounded-lg border border-[#B1ADA1]/50 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] px-3.5 py-2.5 text-sm text-[#191918] dark:text-[#F4F3EE] focus:border-[#C15F3C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="trial-plan"
                  className="block text-xs font-medium text-[#5C5A54] dark:text-[#B1ADA1] mb-1.5"
                >
                  Selected Plan
                </label>
                <select
                  id="trial-plan"
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  className="w-full rounded-lg border border-[#B1ADA1]/50 dark:border-[#3A3834] bg-[#F4F3EE] dark:bg-[#141413] px-3.5 py-2.5 text-sm text-[#191918] dark:text-[#F4F3EE] focus:border-[#C15F3C] focus:outline-none"
                >
                  <option value="Starter">Starter ($19/mo)</option>
                  <option value="Pro">Pro ($49/mo)</option>
                  <option value="Enterprise">Enterprise ($149/mo / Custom)</option>
                </select>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors"
            >
              Launch 14-Day Free Trial
            </button>

            <p className="text-center text-xs text-[#5C5A54] dark:text-[#B1ADA1]">
              AES-256 encrypted ledger sync · Cancel anytime before day 14
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
