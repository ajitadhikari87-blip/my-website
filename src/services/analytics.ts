import { PageId, PersonaId } from '../types';

export interface PageRouteMeta {
  id: PageId;
  slug: string;
  label: string;
  urlHint: string;
  title: string;
  description: string;
}

export const PAGE_ROUTES: Record<PageId, PageRouteMeta> = {
  home: {
    id: 'home',
    slug: 'home',
    label: 'Home',
    urlHint: '#/home',
    title: 'How To Avoid Getting Scammed Online | Cybersafe Community',
    description:
      'Know how to avoid scams; develop safe online practices. An Australian community awareness initiative helping youth, parents, and seniors spot scams, secure accounts, and report cyber threats.',
  },
  'spot-a-scam': {
    id: 'spot-a-scam',
    slug: 'spot-a-scam',
    label: 'Spot a Scam',
    urlHint: '#/spot-a-scam',
    title: 'How To Spot a Scam in Australia | Cybersafe Community',
    description:
      'Read plain-English guides on social engineering, inspect fictional email/SMS/gaming scam examples, and use the Pause. Check. Protect. decision guide.',
  },
  'secure-accounts': {
    id: 'secure-accounts',
    slug: 'secure-accounts',
    label: 'Secure Accounts',
    urlHint: '#/secure-accounts',
    title: 'How To Turn On MFA & Secure Accounts | Cybersafe Community',
    description:
      'Understand digital double-locks, 4-word passphrases, and use our printable Family Cyber Safety Checklist.',
  },
  'learn-practice': {
    id: 'learn-practice',
    slug: 'learn-practice',
    label: 'Learn & Practice',
    urlHint: '#/learn-practice',
    title: 'Learn & Practice Scam Radar | Cybersafe Community',
    description:
      'Read family cyber-safety guides, take our 5-question scenario quiz, explore dinner conversation cards, and browse the plain-English glossary.',
  },
  'get-help': {
    id: 'get-help',
    slug: 'get-help-and-report',
    label: 'Get Help & Report',
    urlHint: '#/get-help-and-report',
    title: 'What To Do If You Have Been Scammed in Australia | Cybersafe Community',
    description:
      'Urgent bank advice, Scamwatch vs ReportCyber explained, and official Australian support hotlines (IDCARE, ReportCyber, Lifeline).',
  },
  'about-privacy': {
    id: 'about-privacy',
    slug: 'about-and-privacy',
    label: 'About & Privacy',
    urlHint: '#/about-and-privacy',
    title: 'About, Impact & Privacy Commitment | Cybersafe Community',
    description:
      'Learn about our community awareness purpose, audience pathways, community impact metrics, and zero-sensitive-data privacy guarantee.',
  },
};

export function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const rawHash = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  const matched = Object.values(PAGE_ROUTES).find(
    (route) => route.slug === rawHash || route.id === rawHash
  );
  return matched ? matched.id : 'home';
}

export function buildHashUrl(page: PageId, persona?: PersonaId): string {
  const route = PAGE_ROUTES[page];
  if (persona && persona !== 'all') {
    return `#/${route.slug}?age=${persona}`;
  }
  return `#/${route.slug}`;
}

export function getPersonaFromHash(): PersonaId | null {
  if (typeof window === 'undefined') return null;
  const parts = window.location.hash.split('?');
  if (parts.length < 2) return null;
  const params = new URLSearchParams(parts[1]);
  const age = params.get('age');
  if (age === 'alex' || age === 'priya' || age === 'margaret' || age === 'all') {
    return age;
  }
  return null;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
    timestamp: new Date().toISOString(),
  });
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export interface LeadSubmission {
  id: string;
  name: string;
  email: string;
  ageGroup: string;
  interest: string;
  pageSource: PageId;
  createdAt: string;
}

export interface ImpactResponse {
  id: string;
  pageId: PageId;
  confidenceLevel: 'Much more confident' | 'Somewhat more confident' | 'Still need help';
  plannedAction: string;
  helpfulRating: number;
  createdAt: string;
}

const LEADS_STORAGE_KEY = 'cybersafe_community_leads_v1';
const IMPACT_STORAGE_KEY = 'cybersafe_community_impact_v1';
const PAGEVIEWS_STORAGE_KEY = 'cybersafe_community_pageviews_v1';

export function saveLead(lead: Omit<LeadSubmission, 'id' | 'createdAt'>): LeadSubmission {
  const entry: LeadSubmission = {
    ...lead,
    id: `lead_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  try {
    const existing = getLeads();
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify([entry, ...existing]));
  } catch {
    // ignore storage quota errors
  }
  trackEvent('generate_lead', {
    lead_interest: lead.interest,
    age_group: lead.ageGroup,
    page_source: lead.pageSource,
  });
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('cybersafe:metrics-updated'));
  }
  return entry;
}

export function getLeads(): LeadSubmission[] {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LeadSubmission[]) : [];
  } catch {
    return [];
  }
}

export function saveImpactResponse(response: Omit<ImpactResponse, 'id' | 'createdAt'>): ImpactResponse {
  const entry: ImpactResponse = {
    ...response,
    id: `impact_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  try {
    const existing = getImpactResponses();
    localStorage.setItem(IMPACT_STORAGE_KEY, JSON.stringify([entry, ...existing]));
  } catch {
    // ignore storage errors
  }
  trackEvent('impact_feedback_submitted', {
    page_id: response.pageId,
    confidence_level: response.confidenceLevel,
    planned_action: response.plannedAction,
    helpful_rating: response.helpfulRating,
  });
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('cybersafe:metrics-updated'));
  }
  return entry;
}

export function getImpactResponses(): ImpactResponse[] {
  try {
    const raw = localStorage.getItem(IMPACT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ImpactResponse[]) : [];
  } catch {
    return [];
  }
}

export function recordPageView(pageId: PageId, ageGroup: PersonaId): void {
  const route = PAGE_ROUTES[pageId];
  trackEvent('page_view', {
    page_id: pageId,
    page_path: `/${route.slug}`,
    page_title: route.title,
    age_group: ageGroup,
  });
  try {
    const raw = localStorage.getItem(PAGEVIEWS_STORAGE_KEY);
    const counts: Record<string, number> = raw ? JSON.parse(raw) : {};
    counts[pageId] = (counts[pageId] || 0) + 1;
    localStorage.setItem(PAGEVIEWS_STORAGE_KEY, JSON.stringify(counts));
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('cybersafe:metrics-updated'));
  }
}

export function getPageViewCounts(): Record<string, number> {
  try {
    const raw = localStorage.getItem(PAGEVIEWS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
