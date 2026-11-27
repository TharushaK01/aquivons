export type RouteId = 'home' | 'platform' | 'pricing' | 'about';

export type FilingStatus = 'Filed & Accepted' | 'Auto-Verified' | 'Ready to Submit';

export interface MonthlyCashflowPoint {
  month: string;
  revenue: number;
  deductions: number;
  taxLiability: number;
}

export interface FilingRow {
  id: string;
  form: string;
  jurisdiction: string;
  period: string;
  amount: number;
  status: FilingStatus;
  confidence: string;
}

export interface EntityDashboardProfile {
  id: string;
  label: string;
  shortLabel: string;
  taxId: string;
  regime: string;
  estimatedLiability: number;
  autoMatchedDeductions: number;
  readinessPct: number;
  nextDeadline: string;
  daysRemaining: number;
  monthlySeries: MonthlyCashflowPoint[];
  filings: FilingRow[];
}

export interface CapabilityCard {
  id: string;
  index: string;
  title: string;
  summary: string;
  metric: string;
  metricContext: string;
  span: 'wide' | 'standard';
  details: string[];
}

export interface PricingTier {
  id: 'starter' | 'pro' | 'enterprise';
  name: string;
  audience: string;
  monthlyPrice: number | null;
  annualMonthlyPrice: number | null;
  customLabel?: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
  limits: {
    entities: string;
    monthlyDocs: string;
    erpSync: string;
    jurisdictions: string;
    apiAccess: string;
    sla: string;
  };
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface OcrSampleDocument {
  id: string;
  label: string;
  vendor: string;
  invoiceNumber: string;
  date: string;
  currency: string;
  totalAmount: number;
  deductibleAmount: number;
  taxCategory: string;
  glCode: string;
  ruleApplied: string;
  confidence: number;
  lineItems: {
    description: string;
    amount: number;
    deductiblePct: number;
  }[];
}

export interface JurisdictionRule {
  id: string;
  region: 'North America' | 'Europe & UK' | 'Asia-Pacific';
  jurisdiction: string;
  authority: string;
  forms: string;
  cadence: string;
  automationCoverage: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  imagePath: string;
  initials: string;
  bio: string;
  focusAreas: string[];
}
