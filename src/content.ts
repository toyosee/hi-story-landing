import {
  BellRing,
  BookOpen,
  Brain,
  CalendarDays,
  Clapperboard,
  CloudDownload,
  Crown,
  FilePenLine,
  Gauge,
  GraduationCap,
  Headphones,
  History,
  Languages,
  KeyRound,
  LifeBuoy,
  ListChecks,
  MapPinned,
  MessageCircle,
  Mic,
  Quote,
  School,
  Search,
  ShieldCheck,
  Smartphone,
  Sprout,
  Store,
  Users,
  type LucideIcon,
} from 'lucide-react';
import legend from './assets/legend.webp';
import quest from './assets/quest.webp';
import quiz from './assets/quiz.webp';
import visit from './assets/visit.webp';

/**
 * Every word and figure that is easy to get wrong, in one place.
 * Rules carried over from the app: no invented numbers, quotes or reviews, and nothing
 * here may say that a feature is live. The app opens later in 2027.
 */

export const JOIN_URL = '/coming-soon';
export const PRIVACY_URL = '/privacy';
export const LAUNCH = 'later in 2027';
export const GUIDE_PDF = '/guides/Hi-Story-Introduction.pdf';
export const CONTACT_EMAIL = 'thebarterverse@gmail.com';
export const OWNER = {
  name: 'Barterverse Technologies Limited',
  url: 'https://thebarterverse.com',
};

export const GREETINGS = [
  { word: 'Sannu', lang: 'Hausa', code: 'ha' },
  { word: 'Báwo ni', lang: 'Yoruba', code: 'yo' },
  { word: 'Ndewo', lang: 'Igbo', code: 'ig' },
  { word: 'Kóyo', lang: 'Edo', code: 'bin' },
] as const;

/** Counted in the hi-story repository: packages/shared/src/facts.ts, content/stories, lib/i18n.ts. */
export const NUMBERS = [
  {
    n: '19',
    label: 'public-domain books',
    detail: 'on the starter reading list, from Johnson to Equiano',
  },
  {
    n: '25',
    label: 'first stories drafted',
    detail: 'from Oyo, Benin, Borno, Sokoto and Zazzau, now awaiting expert review',
  },
  {
    n: '62',
    label: 'heritage places listed',
    detail: 'museums, monuments and sites for the Visit map',
  },
  {
    n: '5',
    label: 'languages in the app',
    detail: 'English and Nigerian Pidgin, with Hausa, Yoruba and Igbo in beta',
  },
];

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const MAIN_FEATURES: (Feature & { tone: string })[] = [
  {
    icon: BookOpen,
    tone: 'forest',
    title: 'Stories and quests',
    text: 'Walk through kingdoms and turning points one short chapter at a time. Toyse asks what you would have done, then shows you what really happened and why.',
  },
  {
    icon: MessageCircle,
    tone: 'indigo',
    title: 'Chat with Toyse',
    text: 'Ask the way you would ask a friend, in English or Pidgin. Toyse answers only from reviewed sources, shows each one, and says so when they run out.',
  },
  {
    icon: Crown,
    tone: 'laterite',
    title: 'Talk to legends',
    text: 'Hear figures like Queen Amina introduce themselves. Each is an AI voice, clearly labelled, built only from what reviewed sources say.',
  },
  {
    icon: Brain,
    tone: 'bronze',
    title: 'Quizzes and streaks',
    text: 'A daily quiz, points and streaks that turn five spare minutes into something you remember.',
  },
  {
    icon: MapPinned,
    tone: 'teal',
    title: 'Visit Nigeria',
    text: 'Heritage sites, museums and monuments on a map, with opening hours, fees, how to behave at sacred places and the official travel advice.',
  },
  {
    icon: CalendarDays,
    tone: 'plum',
    title: 'Festivals and culture',
    text: 'A calendar that shows dates only when custodians announce them, and a hub for food, dress, music, crafts, masquerade and architecture.',
  },
];

export const MORE_FEATURES: Feature[] = [
  {
    icon: Quote,
    title: 'Proverbs',
    text: 'In their own languages, with the meaning and how they are used.',
  },
  {
    icon: Clapperboard,
    title: 'Story cards',
    text: 'Turn a chat into a short narrated video to share with friends.',
  },
  {
    icon: Headphones,
    title: 'Listen along',
    text: 'Stories read aloud by a natural storyteller voice.',
  },
  { icon: Mic, title: 'Voice messages', text: 'Ask Toyse out loud when typing is too slow.' },
  {
    icon: CloudDownload,
    title: 'Read offline',
    text: 'Save a story and its quiz, and open them without internet.',
  },
  { icon: Gauge, title: 'Data saver', text: 'Switches itself on when the connection is slow.' },
  {
    icon: Languages,
    title: 'Your language',
    text: 'English and Nigerian Pidgin, with more on the way.',
  },
  {
    icon: Users,
    title: 'Groups',
    text: 'Private groups and a weekly leaderboard for friends, family or a class.',
  },
  {
    icon: BellRing,
    title: 'Reminders',
    text: 'A gentle daily nudge, and what happened on this day.',
  },
  {
    icon: Search,
    title: 'Search everything',
    text: 'Find stories by name, place, region, era or any word.',
  },
  {
    icon: FilePenLine,
    title: 'Suggest a correction',
    text: 'Spot a mistake, tell us, and see the note when it is fixed.',
  },
  {
    icon: History,
    title: 'Chats you control',
    text: 'Keep, view or delete your saved chats. Personal suggestions are opt-in.',
  },
  {
    icon: KeyRound,
    title: 'A safe account',
    text: 'Two-step sign-in, and an email when a new device signs in.',
  },
  {
    icon: ShieldCheck,
    title: 'Your data, your call',
    text: 'Download everything held about you, or delete your account.',
  },
  {
    icon: Smartphone,
    title: 'Install it like an app',
    text: 'Add it to your phone or computer, with no app store needed. Or just use your browser.',
  },
];

export const SCREENS = [
  {
    src: quest,
    title: 'Story quests',
    alt: 'A quest chapter about the Alaafin and the Oyo Mesi, with its source and a choice to make',
  },
  {
    src: legend,
    title: 'Talk to legends',
    alt: 'A chat with an AI voice of Queen Amina of Zazzau, clearly labelled as AI',
  },
  {
    src: quiz,
    title: 'Daily quizzes',
    alt: 'A quiz question about the 1897 raid on Benin City, with four answers',
  },
  { src: visit, title: 'Visit map', alt: 'A map of Nigeria with heritage places counted by state' },
];

/**
 * Lines from public-domain books. Each quotation was checked on 1 Jan 2027 against the full
 * text of the scan it links to. Anything that is tradition is labelled as tradition.
 */
export const RECORD = [
  {
    place: 'Oyo',
    when: '1826',
    basis: 'Written record',
    motif: 'adire',
    quote: 'as beautiful a view as I ever saw.',
    text: 'Hugh Clapperton looks down on Oyo from a ridge, minutes before riding in through its north gate.',
    source: 'Clapperton, Journal of a Second Expedition (1829), p. 35',
    url: 'https://archive.org/details/journalofsecond00clap',
  },
  {
    place: 'Lake Chad',
    when: '1823',
    basis: 'Written record',
    motif: 'uli',
    quote: 'glowing with the golden rays of the sun',
    text: 'After weeks in the Sahara, Dixon Denham sees the great lake for the first time.',
    source: 'Denham, Narrative of Travels (1828), p. 182',
    url: 'https://archive.org/details/narrativetravel00clapgoog',
  },
  {
    place: 'Old Oyo',
    when: 'Time of Oranyan',
    basis: 'Tradition, not proven',
    motif: 'weave',
    quote: 'wherever it remained for 7 days and then disappeared, there he was to build a town.',
    text: 'Prince Oranyan is told to follow a charmed boa. It stops at the foot of a hill called Ajaka.',
    source: 'Johnson, The History of the Yorubas (1921), p. 11',
    url: 'https://archive.org/details/historyofyorubas00john',
  },
  {
    place: 'Sokoto',
    when: 'Early 1800s',
    basis: 'Written record',
    motif: 'arewa',
    quote: 'knowledge can be maintained only by instruction.',
    text: 'Sultan Muhammad Bello tells his own family that nobody is born wise, as Lady Lugard reports it.',
    source: 'Lugard, A Tropical Dependency (1905), p. 397',
    url: 'https://archive.org/details/tropicaldependen00luga',
  },
  {
    place: 'Benin City',
    when: 'Around 1600',
    basis: 'Written record',
    motif: 'benin',
    quote: 'he still does not see the end of the street',
    text: 'A Dutch visitor known only as D.R. walks for a quarter of an hour along one broad street.',
    source: 'Quoted in Roth, Great Benin (1903), p. 157',
    url: 'https://archive.org/details/greatbeninitscus00roth',
  },
] as const;

export const TRUST = [
  {
    title: 'Cited, sentence by sentence',
    text: 'Tap a number to see the book, record or tradition behind a claim.',
  },
  {
    title: 'Record or tradition, always labelled',
    text: 'You can tell what is documented from what is handed down but not proven. Where historians disagree, you see each account.',
  },
  {
    title: 'Checked by qualified people',
    text: 'Nothing reaches learners until a reviewer with the right qualification approves it.',
  },
  { title: 'No guessing', text: 'When the sources do not cover a question, Toyse says so.' },
];

/** From packages/shared/src/review.ts and the reviewer manual. Highest level first. */
export const LEVELS = [
  {
    level: 4,
    who: 'Professors',
    text: 'Approve and publish anything, settle disputed claims and add new sources.',
  },
  {
    level: 3,
    who: 'Doctors (PhD)',
    text: 'Publish in their specialism and co-sign work outside it.',
  },
  {
    level: 2,
    who: "Lecturers and Master's holders",
    text: 'Publish quiz questions in their specialism and review stories with a senior co-sign.',
  },
  {
    level: 1,
    who: 'Secondary school teachers',
    text: 'Publish checked visiting facts and festival dates, and suggest edits to everything else.',
  },
];

export const EARN_STEPS = [
  {
    title: 'Apply and get verified',
    text: 'Tell us your role. We check your qualification before giving you access.',
  },
  {
    title: 'Contribute or review',
    text: 'Add stories, sources and proverbs, or check what others add. Nobody approves their own work.',
  },
  {
    title: 'Get paid',
    text: 'Approved work is paid to your Nigerian bank account through Paystack, weekly or every two weeks.',
  },
];

export const ROLES: (Feature & { role: string })[] = [
  {
    icon: Sprout,
    role: 'Learner',
    title: 'Curious about our past',
    text: 'Play quests, ask Toyse, keep a streak and learn with friends.',
  },
  {
    icon: GraduationCap,
    role: 'Reviewer',
    title: 'Professor, doctor, lecturer or teacher',
    text: 'Check content against its sources before learners see it. Paid work.',
  },
  {
    icon: ListChecks,
    role: 'Content editor',
    title: 'Good with sources and archives',
    text: 'Write stories and add figures, places, festivals and proverbs. Paid when approved.',
  },
  {
    icon: Store,
    role: 'Listing partner',
    title: 'Festival, resort or craft business',
    text: 'Pay for a clearly marked Sponsored listing in front of people planning a visit.',
  },
  {
    icon: LifeBuoy,
    role: 'Support',
    title: 'Patient and good with people',
    text: 'Help learners with their accounts and keep the community safe.',
  },
  {
    icon: School,
    role: 'Schools',
    title: 'Teaching history',
    text: 'Use sourced stories and quizzes in lessons. A classroom mode is planned after the pilot.',
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is Hi-Story?',
    a: 'An app for learning Nigerian history, people, culture and heritage places through short stories, quests, quizzes and Toyse, an AI guide that answers from reviewed sources. Use it in your browser, or install it on your phone or computer.',
  },
  {
    q: 'Can I install it on my phone?',
    a: 'Yes. Hi-Story is a progressive web app (PWA). You open it in your browser and add it to your home screen, with no app store needed. It then opens from its own icon like any other app, and stories you save can be read without internet. You can install it on a computer too.',
  },
  {
    q: 'When does it open?',
    a: 'Later in 2027. We are not giving a date until we are sure of it. Select Join Hi-Story to leave your email address, and we will write to you when the doors open.',
  },
  {
    q: 'Will it be free?',
    a: 'You will be able to start free, without an account, and read stories, take the daily quiz and ask Toyse a few questions. A free account adds saved progress, streaks and more questions.',
  },
  {
    q: 'Where does the information come from?',
    a: 'From books, archive and museum records, and recorded oral traditions that qualified reviewers check. Every fact links to its source, and every source is labelled as a written record or as tradition that is not proven.',
  },
  {
    q: 'Can Toyse make mistakes?',
    a: 'Yes, any AI can. Toyse answers only from reviewed sources and says so when they do not cover a question, but you should still check the cited source. Every answer has a button to report it to a reviewer.',
  },
  {
    q: 'Are the historical figures really talking?',
    a: 'No. Each is an AI voice built only from what reviewed sources say about that person, and is always labelled that way. Their words are not real quotes.',
  },
  {
    q: 'Who reviews the content, and are they paid?',
    a: 'Professors, PhD holders, lecturers and secondary school history teachers. What each can approve depends on their verified qualification. Approved contributors and reviewers are to be paid through Paystack once payouts open. Rates are still being set.',
  },
  {
    q: 'How do I become a reviewer or contributor?',
    a: `Applications open with the app. Until then, write to ${CONTACT_EMAIL} with your field and qualification to register your interest.`,
  },
  {
    q: 'Can I advertise my festival, resort or craft?',
    a: 'Yes, through paid listings when they open. Staff check every listing first, it is always marked Sponsored, and it never changes what Toyse teaches.',
  },
  {
    q: 'Which languages will it support?',
    a: 'English and Nigerian Pidgin first, with Hausa, Yoruba and Igbo in beta. More Nigerian languages are planned.',
  },
  {
    q: 'Will it use a lot of data?',
    a: 'It is built to be light. Data saver switches itself on for slow connections, and stories you save can be read without internet.',
  },
  {
    q: 'Can children use it?',
    a: 'Yes, as guests. During the pilot, accounts are for people aged 18 and over. A teacher-led classroom mode, with parental consent, is planned after the pilot.',
  },
  {
    q: 'Does this website track me?',
    a: 'No. This site sets no cookies and uses no analytics. The only thing we ask for is your email address, and only if you join the launch list. The privacy notice at the foot of the page explains how it is handled.',
  },
];
