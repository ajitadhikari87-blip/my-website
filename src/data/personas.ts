import { Persona, PersonaId } from '../types';

export const PERSONAS: Persona[] = [
  {
    id: 'alex',
    name: 'Alex',
    age: 15,
    ageGroupLabel: 'Teens & Youth',
    ageRange: '12–17 yrs',
    tagline: 'Secondary student & gamer',
    avatarIcon: 'Gamepad2',
    description: 'Active on Discord, Steam, TikTok and mobile games. Often encounters skin trading scams, suspicious links from classmates, and account takeovers.',
    keyNeeds: [
      'Visual, short scenario breakdowns',
      'Gaming-specific scam examples (skins, free currency)',
      'Guidance on talking with parents without fear of losing phone privileges',
    ],
    recommendedPages: ['spot-a-scam', 'learn-practice', 'get-help'],
    recommendedTabs: [
      {
        pageId: 'spot-a-scam',
        label: 'Spot a Scam',
        reason: 'Gaming & Discord link traps',
      },
      {
        pageId: 'learn-practice',
        label: 'Learn & Practice',
        reason: 'Quick 5-question scam quiz',
      },
      {
        pageId: 'get-help',
        label: 'Get Help & Report',
        reason: 'Recovering a lost gaming account',
      },
    ],
  },
  {
    id: 'priya',
    name: 'Priya',
    age: 38,
    ageGroupLabel: 'Adults & Parents',
    ageRange: '18–59 yrs',
    tagline: 'Employed parent & carer',
    avatarIcon: 'Briefcase',
    description: 'Juggles family schedules, online grocery shopping, and work emails. Needs quick, high-impact safety habits for the whole household.',
    keyNeeds: [
      '5-minute actionable Family Cyber Checklist',
      'Step-by-step Multi-Factor Authentication (MFA) setup',
      'Safe online shopping and marketplace rules',
    ],
    recommendedPages: ['secure-accounts', 'spot-a-scam', 'learn-practice'],
    recommendedTabs: [
      {
        pageId: 'secure-accounts',
        label: 'Secure Your Accounts',
        reason: 'Family Checklist & MFA setup',
      },
      {
        pageId: 'spot-a-scam',
        label: 'Spot a Scam',
        reason: 'Toll SMS & Marketplace PayID scams',
      },
      {
        pageId: 'learn-practice',
        label: 'Learn & Practice',
        reason: 'Family dinner discussion cards',
      },
    ],
  },
  {
    id: 'margaret',
    name: 'Margaret',
    age: 68,
    ageGroupLabel: 'Seniors',
    ageRange: '60+ yrs',
    tagline: 'Retired adult & grandparent',
    avatarIcon: 'HeartHandshake',
    description: 'Enjoys keeping in touch with grandchildren on iPad and managing banking online. Seeks calm reassurance and plain English without tech jargon.',
    keyNeeds: [
      'Large readable text and printable guides',
      'Clear differences between real bank notices and imposters',
      'No-shame reassurance if an accidental click happens',
    ],
    recommendedPages: ['spot-a-scam', 'secure-accounts', 'get-help'],
    recommendedTabs: [
      {
        pageId: 'spot-a-scam',
        label: 'Spot a Scam',
        reason: 'Fake calls, myGov & "Hi Mum" texts',
      },
      {
        pageId: 'secure-accounts',
        label: 'Secure Your Accounts',
        reason: 'Printable checklist & simple guides',
      },
      {
        pageId: 'get-help',
        label: 'Get Help & Report',
        reason: 'Urgent bank & IDCARE phone support',
      },
    ],
  },
];

export const getPersonaById = (id: PersonaId): Persona | undefined =>
  PERSONAS.find((p) => p.id === id);
