import { PageId, PersonaId } from '../types';

export interface Article {
  id: string;
  pageId: PageId;
  category: string;
  readTime: string;
  targetAudience: string;
  personaIds: PersonaId[];
  title: string;
  subtitle: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export const EDUCATIONAL_ARTICLES: Article[] = [
  {
    id: 'why-smart-people-get-scammed',
    pageId: 'home',
    category: 'Understanding Scams',
    readTime: '3 min read',
    targetAudience: 'All Ages',
    personaIds: ['alex', 'priya', 'margaret'],
    title: 'Why Smart, Careful Australians Still Get Caught by Scams',
    subtitle: 'Scams rarely rely on clever computer hacking. Most succeed by creating a realistic moment of rush, worry, or goodwill.',
    paragraphs: [
      'A common myth about online scams is that only careless or inexperienced internet users fall for them. In reality, Australian Scamwatch data shows that university students, busy professionals, tradespeople, and retirees are all targeted—and fooled—every single week.',
      'Modern scammers study everyday Australian routines. They know commuters worry about missed road tolls, parents respond fast when a child messages from a broken phone, gamers want rare skins, and older Australians take pride in paying bills on time.',
      'By combining a familiar brand name (like Linkt, Australia Post, myGov, or a major bank) with an artificial deadline, the message pushes your brain into "fast-react mode". The secret to staying safe is not memorising thousands of scam scripts—it is building one calm habit: whenever a message rushes you, pause and check through an independent channel.',
    ],
    keyTakeaways: [
      'Scams target human emotions—urgency, fear, generosity, or excitement—not intelligence.',
      'Taking 30 seconds to verify independently breaks almost every scammer’s script.',
      'Developing safe daily habits protects the whole household automatically.',
    ],
  },
  {
    id: 'thirty-second-family-rule',
    pageId: 'home',
    category: 'Family Habits',
    readTime: '2 min read',
    targetAudience: 'Parents & Grandparents (18–59 & 60+)',
    personaIds: ['priya', 'margaret'],
    title: 'The 30-Second Rule That Protects Your Household Savings',
    subtitle: 'How one simple phone-call habit stops impersonation and fake bank alerts before money leaves your account.',
    paragraphs: [
      'Imagine you are preparing dinner after work when a text pops up: "Hi Mum, dropped my phone in the sink. Using a friend’s number—urgent rent due at 5pm." Or imagine a polite caller warning that suspicious activity just hit your bank account.',
      'In both moments, the person contacting you has one goal: keep you reacting on their channel so you do not check with anyone else. Once you transfer funds via bank transfer or PayID, recovering that money can be difficult.',
      'The 30-Second Family Rule is simple: never confirm an urgent money request or security alert using the phone number, link, or chat thread that contacted you. Put the phone down, walk into another room or call your family member on their saved number, or dial the number printed on the back of your physical bank card.',
    ],
    keyTakeaways: [
      'Agree on a simple family safe-word for unexpected money requests.',
      'Real banks and family members will never mind you hanging up to call back safely.',
      'Always check PayID payments inside your own banking app—never trust a buyer’s screenshot.',
    ],
  },
  {
    id: 'reading-web-links-safely',
    pageId: 'spot-a-scam',
    category: 'Practical Reading Guide',
    readTime: '3 min read',
    targetAudience: 'All Ages',
    personaIds: ['alex', 'priya', 'margaret'],
    title: 'How to Read a Web Link Like a Detective (Before You Tap)',
    subtitle: 'Learn the single rule for spotting fake government, bank, and gaming websites in under five seconds.',
    paragraphs: [
      'Scammers love creating web addresses that look almost right at a glance. For example, they might send a link reading "https://linkt-toll-au-notice.com/pay" or "https://mygov-tax-refund-au.net". When you read fast on a small phone screen, you notice the words "linkt" or "mygov" and assume it is genuine.',
      'Here is the golden rule of web addresses: look strictly at the word right before the first single slash ("/") and the ending (such as ".com.au" or ".gov.au"). In "linkt-toll-au-notice.com/pay", the real domain owner is "linkt-toll-au-notice.com"—not Linkt ("linkt.com.au"). Anyone in the world can register a ".com" or ".net" domain with "gov" or "au" inside the name.',
      'Authentic Australian federal government services always end cleanly in ".gov.au" (for example, my.gov.au or ato.gov.au). Even safer: instead of decoding tricky links in emails or texts, close the message, open your browser or official app yourself, and log in from your own bookmark.',
    ],
    keyTakeaways: [
      'Genuine Australian government websites end in ".gov.au"—never ".gov-au.net" or ".com".',
      'Watch out for extra hyphens and words tacked onto real brand names.',
      'When in doubt, type the official website address yourself instead of tapping links.',
    ],
  },
  {
    id: 'psychology-of-gaming-scams',
    pageId: 'spot-a-scam',
    category: 'Youth & Gaming',
    readTime: '3 min read',
    targetAudience: 'Teens & Youth (12–17 yrs)',
    personaIds: ['alex'],
    title: 'Inside Discord & Gaming Scams: Why "Free Skins" Cost Your Whole Account',
    subtitle: 'Why scammers target teen gamers—and how compromised friends’ accounts spread fake tournament links.',
    paragraphs: [
      'For many Australian secondary students, gaming accounts represent years of unlocked items, friend lists, and purchased skins. Scammers know these accounts have real resale value, so they spend hours on Discord, Roblox, Fortnite, and Steam looking for players eager for a bonus.',
      'A classic tactic starts with a direct message from someone on your friend list—sometimes even a classmate whose account was already hijacked yesterday. They invite you to vote for their esports team or claim spare tournament skins via a special login link.',
      'Once you type your username, password, and two-factor code into the fake login screen, an automated bot steals your session in seconds, changes your recovery email, and sends the same trap link to all of your friends. Remember: real game giveaways happen inside official game stores, never through third-party login websites.',
    ],
    keyTakeaways: [
      'A strange link from a friend often means their account was already hacked—check with them at school or by text.',
      'Never enter your Steam, Epic, or Discord password on an outside "tournament" or "giveaway" page.',
      'Turn on app-based 2FA on your email and gaming accounts.',
    ],
  },
  {
    id: 'house-key-and-deadbolt-mfa',
    pageId: 'secure-accounts',
    category: 'Account Protection',
    readTime: '3 min read',
    targetAudience: 'Adults, Parents & Seniors',
    personaIds: ['priya', 'margaret'],
    title: 'Understanding MFA & Passphrases: The Front Door Deadbolt Analogy',
    subtitle: 'Why one strong habit stops 95% of account break-ins—explained without any confusing tech jargon.',
    paragraphs: [
      'Think of your online accounts like the front door of your home. Your password is the standard doorknob lock. For years, people tried to make that single lock stronger by using tricky combinations like "P@ssw0rd26!". Unfortunately, if a data breach leaks your password from another shopping site, criminals already have a copy of your key.',
      'Multi-Factor Authentication (MFA) is like adding a separate deadbolt that only opens when you tap a confirmation on your mobile phone. Even if a thief steals your password key, they are stopped cold at the door because they do not physically hold your phone.',
      'Pair MFA with a 4-word passphrase—four unrelated everyday words strung together, such as "kangaroo-solar-teapot-ocean". It is easy to picture in your mind, easy to type on a tablet or phone, and mathematically far harder for automated tools to guess than a short jumble of symbols.',
    ],
    keyTakeaways: [
      'Protect your main email account with MFA first—it controls password resets for your other accounts.',
      'Choose 4 random words for important logins so you do not have to rely on sticky notes.',
      'Avoid reusing the exact same password across online shopping sites and your bank.',
    ],
  },
  {
    id: 'no-shame-family-culture',
    pageId: 'learn-practice',
    category: 'Family Wellbeing',
    readTime: '3 min read',
    targetAudience: 'All Ages & Families',
    personaIds: ['alex', 'priya', 'margaret'],
    title: 'Building a No-Shame Cyber Safety Culture at Home',
    subtitle: 'Why open conversation beats blame—helping teens and older parents speak up the moment something feels off.',
    paragraphs: [
      'When someone clicks a suspicious link or loses money to a scam, the biggest barrier to fast recovery is embarrassment. Teenagers often stay silent because they worry parents will confiscate their phone or laptop. Older adults often worry about feeling foolish or losing independence.',
      'Yet silence gives scammers extra hours or days to drain accounts, change recovery emails, or message contacts. In cyber safety, speaking up within the first ten minutes is far more valuable than trying to fix things alone.',
      'Families who talk calmly about scams over dinner—using short scenarios before an emergency ever happens—respond faster and feel less anxious. Establish one household rule today: if anyone accidentally clicks something strange, nobody gets lectured. You pause, unplug or close the page, and solve it together.',
    ],
    keyTakeaways: [
      'Make a household promise: no scolding or taking away devices when someone reports a mistake.',
      'Practice "what would you do?" scenarios casually using our Family Discussion Cards.',
      'Reassure older relatives that professional scam syndicates trick experts every day.',
    ],
  },
  {
    id: 'what-happens-after-reporting',
    pageId: 'get-help',
    category: 'Australian Support Guide',
    readTime: '3 min read',
    targetAudience: 'Anyone Seeking Help',
    personaIds: ['alex', 'priya', 'margaret'],
    title: 'What Actually Happens After You Report a Scam in Australia?',
    subtitle: 'A calm walkthrough of what your bank, IDCARE, ReportCyber, and Scamwatch each do to help you.',
    paragraphs: [
      'If you have never had to report a cyber incident before, the number of different Australian organisations can feel overwhelming. Knowing who does what helps you take the right step first without wasting precious time.',
      'Your bank’s fraud team is always step one when money or card details are involved, because they are the only ones able to pause transfers, freeze cards, and request fund recalls. Next, IDCARE acts as your free personal recovery coach—their counselors help you check whether your driver licence or Medicare details are exposed and place credit bans so nobody can open loans in your name.',
      'ReportCyber sends your formal statement to Australian police and generates an official reference number that banks and insurers ask for. Finally, Scamwatch gathers anonymous scam patterns across Australia so telecommunications providers can block fake numbers and warn the community before others are affected.',
    ],
    keyTakeaways: [
      'Contact your bank first for money/cards; IDCARE for stolen ID documents; ReportCyber for police reference numbers.',
      'Every report to Scamwatch helps telcos block scam SMS campaigns across Australia.',
      'Take one step at a time—friendly support teams will guide you through each call.',
    ],
  },
];
