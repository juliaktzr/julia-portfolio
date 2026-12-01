/**
 * All site copy lives here. Edit this file to change text without touching
 * components.
 *
 * Writing rules: plain, specific, first person. Use contractions. Say each
 * fact once, in the place it fits best. No slogans, no buzzwords, no em dashes.
 */

export const site = {
  name: 'Julia Kantzer',
  location: 'Nashville, TN',
  email: 'juliakantzer@gmail.com',
  linkedin: 'https://www.linkedin.com/in/julia-kantzer/',
  github: 'https://github.com/juliaktzr',
  resumeUrl: '/JuliaKantzerResume.pdf',
  resumeFilename: 'JuliaKantzerResume.pdf', // name the browser saves the download as
  headshot: '/headshot.jpg',
  headshotAlt: 'Julia Kantzer smiling, wearing a dark blazer',
  domain: 'juliakantzer.com',
}

export const hero = {
  greeting: 'Hi, I’m',
  /** Shown on one line, or one part per line on phones. */
  credential: ['Vanderbilt B.S. CS + B.A. Applied Math ’27', 'M.S. Business & Tech ’28'],
  intro: 'Building AI tools at Pegasystems.',
  looking: 'Looking for summer 2027 internships and 2028 full-time roles.',
  /** Words on the ring that circles the headshot. Nothing here repeats the credential line. */
  ring: ['AI Solutions', 'Strategy', 'Product', 'Consulting'],
  buttons: [
    { label: 'See my work', href: '#work', kind: 'primary' as const },
    { label: 'Let’s talk', href: '#contact', kind: 'secondary' as const },
  ],
}

export const nav = [
  // Rooted at / so they also work from the case study pages.
  { label: 'Work', href: '/#work' },
  { label: 'Education', href: '/#education' },
  { label: 'Experience', href: '/#experience' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

/* -------------------------------------------------------------------------
   Selected work. Pega client and system details stay generalized for
   confidentiality.
------------------------------------------------------------------------- */

/** Pega title, shared by the case study and the experience list. Matches the resume. */
const PEGA_TITLE = 'Technology Architect Consulting Intern'

/** One step of a pipeline diagram. `highlight` marks the step the diagram is about. */
export type PipelineStep = { name: string; desc: string; highlight?: boolean }

export const work = {
  id: 'work',
  title: 'Selected work',
}

/** The two large cards at the top of Selected work. Each links to its case study page. */
export type FeaturedWork = {
  name: string
  href: string
  image: { src: string; alt: string; width: number; height: number; position?: string }
  meta: string
  title: string
  proof: string
  tools: string[]
  /** Extra outside link shown beside "Read case study". */
  external?: { label: string; href: string }
}

export const featuredWork: FeaturedWork[] = [
  {
    name: 'Pegasystems',
    href: '/work/pega',
    image: {
      src: '/work/pega-presentation.webp',
      alt: 'Julia smiling beside a Pega podium in front of a screen showing her slide, My Summer at Pega',
      width: 1200,
      height: 1086,
      // Crop toward the podium and slide, not the TV and webcam at the top.
      position: 'center 70%',
    },
    meta: 'Pegasystems · Tech Architect Intern · 2026',
    title: 'An AI-guided infrastructure sizing tool',
    proof: '~40 hrs → under 40 min · within 5% of legacy',
    tools: ['Python', 'React', 'Claude Code', 'MCP'],
  },
  {
    name: 'Witness to History',
    href: '/work/witness-to-history',
    image: {
      src: '/work/witness-conversation.webp',
      alt: 'A conversation with Mr. Hale, a 1775 shopkeeper, who explains his dilemma over the boycott, with a cited source and three questions the student can ask',
      width: 1200,
      height: 953,
    },
    meta: 'Witness to History · Lead engineer · 2026',
    title: 'A history game where students make the decisions',
    proof: 'Team of 6 · 4 non-technical authors · every fact sourced',
    tools: ['React', 'Vite', 'Google Sheets', 'Vercel'],
    external: { label: 'Play', href: 'https://witness-to-history.vercel.app/' },
  },
]

/**
 * Compact cards under the featured work. One image shows on its own; two show
 * overlapping, the first in front.
 */
export type SideProject = {
  label?: string
  name: string
  line: string
  decision: string
  links: { label: string; href: string }[]
  images: { src: string; alt: string; width: number; height: number }[]
}

export const sideProjects = {
  title: 'Smaller projects',
  items: [
    {
      name: 'Networking Dashboard',
      line: 'A personal CRM that tells you who to reach out to today.',
      decision: 'Each contact’s stage comes from the activity log, so it never goes stale.',
      links: [{ label: 'Try the demo', href: 'https://networking-dashboard-tan.vercel.app/?demo' }],
      images: [
        {
          src: '/work/networking-dashboard.webp',
          alt: 'The Networking Dashboard on a phone in demo mode, showing 17 actions due and an action queue of overdue thank-yous and calls to log, with made-up contacts',
          width: 780,
          height: 1200,
        },
      ],
    },
    {
      name: 'Applied',
      line: 'A job tracker that fills itself in.',
      decision: 'No account and no server, so job data never leaves the browser.',
      links: [{ label: 'Source', href: 'https://github.com/juliaktzr/applied-tracker' }],
      images: [
        {
          src: '/work/applied-popup.webp',
          alt: 'The Applied popup showing counts for applied, interviews, offers, and rejections above a list of tracked jobs, with job details blurred',
          width: 782,
          height: 1200,
        },
      ],
    },
    {
      label: 'Client work · 2026',
      name: 'Portfolio sites for two clients',
      line: 'Personal websites for two Vanderbilt students recruiting in finance and HR.',
      decision:
        'I met with each client to learn the roles they’re targeting, then designed each site around what those recruiters look for.',
      links: [
        { label: 'averyzenz.com', href: 'https://www.averyzenz.com' },
        { label: 'jordynacambeiro.com', href: 'https://www.jordynacambeiro.com' },
      ],
      images: [
        { src: '/work/client-avery.webp', alt: 'Homepage of Avery Zenz’s portfolio site', width: 1200, height: 750 },
        { src: '/work/client-jordyn.webp', alt: 'Homepage of Jordyn Cambeiro’s portfolio site', width: 1200, height: 750 },
      ],
    },
  ] as SideProject[],
}

export type ChatLine = { from: 'bot' | 'user' | 'status'; text: string }

export const pegaFlow = {
  before: {
    label: 'Before',
    steps: [
      'Gather inputs by hand',
      'Fill in legacy Excel workbooks',
      'Reconcile and rerun',
      'Hand off results',
    ],
    time: '~40 hours',
  },
  /** A made-up session in the guided chat. The real one is confidential, so the numbers are invented. */
  after: {
    label: 'After',
    tag: 'Illustrative example',
    chat: [
      { from: 'bot', text: 'How many users?' },
      { from: 'user', text: 'About 5,000' },
      { from: 'status', text: 'Running the model…' },
      { from: 'bot', text: 'Estimate ready: 6 servers, 2 environments.' },
    ] as ChatLine[],
    time: 'Under 40 minutes, within 5% of legacy',
  },
}

/* -------------------------------------------------------------------------
   Case study pages. Each has its own URL; vercel.json rewrites both to index.html.
------------------------------------------------------------------------- */
export type CaseStudyImage = { src: string; alt: string; caption?: string; width: number; height: number }

export const pegaPage = {
  path: '/work/pega',
  docTitle: 'Pegasystems case study | Julia Kantzer',
  name: 'Pegasystems',
  title: 'An AI-guided infrastructure sizing tool',
  role: PEGA_TITLE,
  period: 'June 2026 to Present',
  team: 'Government Consulting',
  stack: ['Python', 'React', 'Claude Code', 'MCP'],
  intro:
    'Pega’s Government Consulting team sized infrastructure for each deployment in a set of legacy Excel workbooks. I rebuilt the calculations in Python and put an AI-guided interface on top.',
  problem:
    'Every run meant gathering inputs by hand, filling in the workbooks, then reconciling and rerunning until the numbers lined up. Only a few people knew the workbooks well enough to do it.',
  built:
    'First, a Python engine that reproduces the spreadsheet logic. On top of that, a guided experience that asks for the inputs in plain conversation and returns a finished model.',
  decided: [
    'I came up with four ways to deliver it: a Claude conversational skill, Claude Code with MCP tools calling the engine, a Python and React web app, and a native Pega build. I’ve worked through the first three and am building the native Pega version now.',
    'Pega asked me to explore all of them before choosing, so the recommendation isn’t final yet. I’m comparing them on product fit, user experience, and implementation effort.',
  ],
  /** One-line results, shown right under the header. */
  proof: '~40 hours → under 40 minutes · within 5% across 12 test cases · used by 3 people on the team',
  /** Shown beside the Results section. */
  presentation: {
    src: '/work/pega-presentation.webp',
    alt: 'Julia presenting My Summer at Pega at the Pega podium',
    width: 1200,
    height: 1086,
  },
  results:
    'I tested the engine against 12 cases, and every result came within 5% of the original workbooks. Three people on my team use it today. I presented the work to the Government Consulting team and the full intern cohort in August. Pega asked me to keep working on it remotely through the school year.',
  teamPhoto: {
    src: '/work/pega-team.webp',
    alt: 'Julia standing with seven members of Pega’s Government Americas consulting team in the office',
    caption: 'The Government Consulting team',
    width: 968,
    height: 1000,
  } as CaseStudyImage,
  banner: {
    src: '/work/pega-product-team.webp',
    alt: 'A large group photo of Pega’s Massachusetts-based product team outdoors by the water',
    caption: 'With Pega’s Massachusetts-based product team.',
    width: 1600,
    height: 832,
  } as CaseStudyImage,
  boston: {
    title: 'Summer in Boston',
    photos: [
      {
        src: '/photos/boston-2.webp',
        alt: 'Benches by the river with sailboats and the city skyline',
        width: 750,
        height: 1000,
      },
      {
        src: '/photos/boston-1.webp',
        alt: 'A ball field at golden hour with the city in the distance',
        width: 750,
        height: 1000,
      },
    ] as CaseStudyImage[],
  },
}

/** One tradeoff: what was chosen, what it was chosen over, and why. */
export type CaseStudyDecision = { chose: string; over: string; why: string }

export const witnessPage = {
  path: '/work/witness-to-history',
  docTitle: 'Witness to History case study | Julia Kantzer',
  name: 'Witness to History',
  title: 'A history game where students make the decisions',
  role: 'Lead engineer',
  team: '6 (4 education students, 2 engineers)',
  stack: ['React', 'Vite', 'Web Speech API', 'Google Sheets', 'Vercel'],
  links: [
    { label: 'Play', href: 'https://witness-to-history.vercel.app/' },
    { label: 'Source', href: 'https://github.com/juliaktzr/witness-to-history' },
  ],
  intro:
    'A browser game for middle and high school history classes. Students step into a historical moment, talk with the people living through it, make a decision with only what they knew, then compare it with what actually happened.',
  problem:
    'Students usually learn how history turned out before they learn what people were deciding, so every choice looks obvious. Our team of four education students and two engineers wanted students to feel how uncertain those choices were at the time.',
  built:
    'I led engineering and built the game engine, the content pipeline, and the interface. Each scenario moves through six steps: a briefing built on primary sources, conversations with townspeople, the decision, its outcome, the real history, and a reflection. Writers fill in a Google Sheet, and my pipeline turns it into game content and flags mistakes in plain English, so they never touch code. The game runs in any browser with no install or login, and includes read-aloud, a glossary for hard terms, a journal, and full keyboard navigation. I also ran our weekly check-ins and set the build order.',
  decisions: [
    {
      chose: 'Get one decision working in one scenario first',
      over: 'Building a second scenario or character customization early',
      why: 'If the format didn’t work, every extra piece would have to be redone. Character creation came after the core loop worked.',
    },
    {
      chose: 'An engine that loads any scenario from a single file',
      over: 'Hardcoding the first scenario, which is faster once but slow to change',
      why: 'Writers can add and edit scenarios without waiting on an engineer.',
    },
    {
      chose: 'Composite characters, with a source for every fact',
      over: 'Made-up quotes from real historical figures',
      why: 'Accuracy mattered as much as gameplay. We set this rule together with the education team.',
    },
  ] as CaseStudyDecision[],
  pipeline: {
    title: 'How four non-technical authors add scenarios',
    steps: [
      { name: 'Google Sheet', desc: 'Writers fill in a scenario' },
      { name: 'Validator', desc: 'Flags mistakes in plain English', highlight: true },
      { name: 'Game content', desc: 'The pipeline turns the sheet into game files' },
      { name: 'Live site', desc: 'Static site on Vercel' },
    ] as PipelineStep[],
  },
  briefing: {
    src: '/work/witness-briefing.webp',
    alt: 'A briefing screen titled A Port Closed, beside a 1774 Boston broadside, with linked sources and underlined glossary terms',
    caption: 'A briefing built on a 1774 primary source.',
    width: 1600,
    height: 1000,
  } as CaseStudyImage,
}

/* -------------------------------------------------------------------------
   Experience
------------------------------------------------------------------------- */
export type Role = {
  org: string
  title: string
  location?: string
  period: string
  summary: string
  /** Case study page for this role. */
  href?: string
}

/** Shown in this order: current roles first. */
export const experience: Role[] = [
  {
    org: 'Pegasystems',
    title: PEGA_TITLE,
    location: 'Waltham, MA (now remote)',
    href: '/work/pega',
    period: 'June 2026 to Present',
    summary: 'Built an AI-guided sizing tool for the Government Consulting team.',
  },
  {
    org: 'Language and Education Analytics Research Lab',
    title: 'Research Assistant, Strategy and Product Manager',
    location: 'Nashville, TN',
    period: 'September 2024 to Present',
    summary: 'Product and strategy work on iTELL, an AI textbook platform in 25+ deployments.',
  },
  {
    org: 'Handshake AI',
    title: 'MOVE Fellow',
    location: 'Remote',
    period: 'August 2025 to October 2025',
    summary: 'Evaluated AI outputs for a confidential training project with a leading AI lab.',
  },
  {
    org: 'Transmodal Corporation',
    title: 'Software QA Intern',
    location: 'Ramsey, NJ',
    period: 'May 2025 to August 2025',
    summary: 'Tested invoice-validation software used by global importers.',
  },
  {
    org: 'Vanderbilt School of Engineering',
    title: 'Teaching Assistant, CS1101',
    location: 'Nashville, TN',
    period: 'January 2025 to December 2025',
    summary: 'Helped 150+ intro CS students and flagged common sticking points to faculty.',
  },
]

/* -------------------------------------------------------------------------
   Education
------------------------------------------------------------------------- */
export const education = {
  id: 'education',
  title: 'Education',
  intro: 'I study technology from both sides: how to build it, and why.',
  /** Shown left to right as a path, undergrad first. */
  degrees: [
    {
      degree: 'B.S. Computer Science + B.A. Applied Mathematics',
      school: 'Vanderbilt',
      period: '2023 to 2027',
      location: 'Nashville, TN',
      detail: 'Minors: Human and Organizational Development, Scientific Computing.',
    },
    {
      degree: 'M.S. Business and Technology',
      school: 'Vanderbilt',
      period: '2027 to 2028',
      location: 'New York, NY',
      highlight: 'Inaugural cohort · Innovator Scholar',
    },
  ],
  coursework: [
    { group: 'Build', courses: ['Algorithms', 'Operating Systems', 'Intermediate Software Design'] },
    { group: 'Design', courses: ['User Interface Design', 'User Experience', 'How to Make Anything'] },
    { group: 'Lead', courses: ['Group Work Leadership', 'Leadership Theory and Practice'] },
  ],
  abroad: {
    label: 'Study abroad',
    school: 'Universidad Carlos III de Madrid',
    period: 'Spring 2026',
    location: 'Madrid, Spain',
    coursesLabel: 'Coursework',
    courses: ['Logic', 'Applied Machine Learning', 'Databases'],
  },
}

/* -------------------------------------------------------------------------
   About: languages, leadership, interests, and the travel map with photos.
------------------------------------------------------------------------- */
export const about = {
  id: 'about',
  title: 'About',
  interests: {
    label: 'Outside of work',
    items: ['Reading', 'Cooking', 'Traveling', 'Photography'],
  },
  languages: {
    title: 'Languages',
    items: [
      { name: 'English', level: 'Native' },
      { name: 'Spanish', level: 'Professional' },
      { name: 'Polish', level: 'Conversational' },
    ],
  },
}

export type Photo = { src: string; place: string; alt: string; width: number; height: number }

/** Photos shown on the travel map when someone hovers or taps a city. `place` must match a city in `travel`. */
export const photos: Photo[] = [
  {
    src: '/photos/madrid-3.webp',
    place: 'Madrid',
    alt: 'The Royal Palace of Madrid across a wide plaza at sunset',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/madrid-4.webp',
    place: 'Madrid',
    alt: 'The Royal Palace courtyard under a deep blue sky with white clouds',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/madrid-2.webp',
    place: 'Madrid',
    alt: 'A narrow street of colorful apartment buildings with iron balconies',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/madrid-5.webp',
    place: 'Madrid',
    alt: 'Pink blossom trees lining a quiet street',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/madrid-1.webp',
    place: 'Madrid',
    alt: 'Spanish flag above pine trees against a clear blue sky',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/segovia-4.webp',
    place: 'Segovia',
    alt: 'The Roman aqueduct of Segovia, its stone arches running above the street',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/segovia-1.webp',
    place: 'Segovia',
    alt: 'A gilded altarpiece beneath an ornate ribbed cathedral ceiling',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/segovia-2.webp',
    place: 'Segovia',
    alt: 'Gothic cloister arches framing a sunlit courtyard',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/segovia-3.webp',
    place: 'Segovia',
    alt: 'A narrow lane between old stone walls leading to an arched gate',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/rome-1.webp',
    place: 'Rome',
    alt: 'Crowds gathered around the Trevi Fountain on a sunny day',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/rome-2.webp',
    place: 'Rome',
    alt: 'A long table set for dinner in a vaulted cellar restaurant lit by a chandelier',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/capri-1.webp',
    place: 'Capri',
    alt: 'The Faraglioni rock stacks rising out of the sea off Capri',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/capri-2.webp',
    place: 'Capri',
    alt: 'A pebble cove with turquoise water below limestone cliffs',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/positano-1.webp',
    place: 'Positano',
    alt: 'A cliffside town stepping down to a blue bay under a clear sky',
    width: 562,
    height: 1000,
  },
  {
    src: '/photos/venice-1.webp',
    place: 'Venice',
    alt: 'A quiet canal lined with boats and faded yellow and red buildings, with a brick bridge ahead',
    width: 562,
    height: 1000,
  },
  {
    src: '/photos/burano-1.webp',
    place: 'Burano',
    alt: 'Brightly painted houses reflected in a canal',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/burano-2.webp',
    place: 'Burano',
    alt: 'A row of colorful houses along a canal with small boats moored',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/paris-1.webp',
    place: 'Paris',
    alt: 'A sidewalk café with wicker chairs and a chalkboard menu',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/paris-2.webp',
    place: 'Paris',
    alt: 'The Eiffel Tower above a bridge on a sunny day',
    width: 1000,
    height: 699,
  },
  {
    src: '/photos/crete-1.webp',
    place: 'Crete',
    alt: 'Three friends waving from ATVs above a green mountain valley',
    width: 1000,
    height: 750,
  },
  {
    src: '/photos/budapest-1.webp',
    place: 'Budapest',
    alt: 'The Hungarian Parliament lit up gold at night across the Danube',
    width: 563,
    height: 1000,
  },
  {
    src: '/photos/interlaken-2.webp',
    place: 'Interlaken',
    alt: 'Paragliders on a snowy slope above Alpine peaks and a valley of clouds',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/interlaken-1.webp',
    place: 'Interlaken',
    alt: 'Footprints across fresh snow with the sun low over the Alps',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/interlaken-3.webp',
    place: 'Interlaken',
    alt: 'A paraglider drifting under storm clouds over a snowy ridge',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/copenhagen-1.webp',
    place: 'Copenhagen',
    alt: 'Colorful canal houses and boats reflected in the water',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/copenhagen-2.webp',
    place: 'Copenhagen',
    alt: 'A yellow arched walkway with a hanging lantern',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/dublin-1.webp',
    place: 'Dublin',
    alt: 'A Gothic stone cathedral with daffodils lining the path to its door',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/edinburgh-1.webp',
    place: 'Edinburgh',
    alt: 'Colorful shopfronts along a curving cobblestone street',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/vienna-1.webp',
    place: 'Vienna',
    alt: 'A quiet Vienna street lined with ornate cream buildings',
    width: 750,
    height: 1000,
  },
  {
    src: '/photos/vienna-2.webp',
    place: 'Vienna',
    alt: 'An ornate stone building under a deep blue sky',
    width: 750,
    height: 1000,
  },
]

/* Travel map. Arcs fly out from `home` in list order, or from `from` when a place was part of a longer trip. */
/** Looks up a photo above by file name, so each photo's alt text lives in one place. */
const photo = (name: string): Photo => {
  const found = photos.find((ph) => ph.src === `/photos/${name}.webp`)
  if (!found) throw new Error(`Missing photo: ${name}`)
  return found
}

/** A full-width photo band between sections, cropped 3:1, in two sizes. */
export type WidePhoto = { src: string; srcSmall: string; alt: string; width: number; height: number }

export const dividers = {
  education: {
    src: '/photos/vanderbilt-wide.webp',
    srcSmall: '/photos/vanderbilt-wide-sm.webp',
    alt: 'White blossoming trees in front of Rothschild College on Vanderbilt’s campus',
    width: 2400,
    height: 800,
  },
} satisfies Record<string, WidePhoto>

/** About's right column: one larger photo, then a row of three. */
export const aboutPhotos = {
  lead: photo('crete-1'),
  strip: [photo('capri-1'), photo('copenhagen-2'), photo('segovia-4')],
}

/** Contact's background, under a burgundy overlay. Cropped 2:1, in two sizes. */
export const contactPhoto: WidePhoto = {
  src: '/photos/segovia-2-wide.webp',
  srcSmall: '/photos/segovia-2-wide-sm.webp',
  alt: '',
  width: 2400,
  height: 1200,
}

type Place = { city: string; country: string; lat: number; lon: number; from?: string }

export const travel = {
  label: 'Semester abroad',
  title: 'Five months based in Madrid',
  caption: '18 places in 10 countries.',
  home: 'Madrid',
  places: [
    { city: 'Madrid', country: 'Spain', lat: 40.4168, lon: -3.7038 },
    { city: 'Edinburgh', country: 'United Kingdom', lat: 55.9533, lon: -3.1883 },
    { city: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522 },
    { city: 'Interlaken', country: 'Switzerland', lat: 46.6863, lon: 7.8632 },
    { city: 'Barcelona', country: 'Spain', lat: 41.3874, lon: 2.1686 },
    { city: 'Copenhagen', country: 'Denmark', lat: 55.6761, lon: 12.5683 },
    { city: 'Dublin', country: 'Ireland', lat: 53.3498, lon: -6.2603 },
    { city: 'Budapest', country: 'Hungary', lat: 47.4979, lon: 19.0402 },
    { city: 'Rome', country: 'Italy', lat: 41.9028, lon: 12.4964 },
    { city: 'Crete', country: 'Greece', lat: 35.3, lon: 24.9 },
    { city: 'Positano', country: 'Italy', lat: 40.6281, lon: 14.485 },
    { city: 'Capri', country: 'Italy', lat: 40.5532, lon: 14.2222, from: 'Positano' },
    { city: 'Mallorca', country: 'Spain', lat: 39.5696, lon: 2.6502 },
    { city: 'Venice', country: 'Italy', lat: 45.4408, lon: 12.3155 },
    { city: 'Burano', country: 'Italy', lat: 45.4853, lon: 12.417, from: 'Venice' },
    { city: 'Murano', country: 'Italy', lat: 45.458, lon: 12.353, from: 'Burano' },
    { city: 'Vienna', country: 'Austria', lat: 48.2082, lon: 16.3738 },
    { city: 'Segovia', country: 'Spain', lat: 40.9429, lon: -4.1088 },
  ] as Place[],
}

/* -------------------------------------------------------------------------
   Leadership, shown in About
------------------------------------------------------------------------- */
export const leadership = {
  title: 'Leadership',
  items: [
    {
      org: 'Read for Those in Need',
      role: 'Founder and CEO',
      period: '2019 to 2023',
      highlight: '3,000+ books · 5 public schools · 25 volunteers',
    },
    {
      org: 'Zeta Tau Alpha',
      role: 'Director of Fundraising',
      period: '2025 to present',
      highlight: '$12,000 raised in one semester',
    },
    {
      org: 'Incentive Spirometer for Tracheostomy Patients',
      role: 'Project Lead',
      period: '2025',
      detail: 'Led a multidisciplinary team from clinician interviews to a tested prototype',
    },
  ],
}

/* -------------------------------------------------------------------------
   Contact
------------------------------------------------------------------------- */
export const contact = {
  id: 'contact',
  title: 'Let’s talk.',
  body: 'I’m looking for a summer 2027 internship and full-time roles starting in 2028, in AI solutions, technology consulting and strategy, or product management. If you’re hiring, or just want to chat, email me.',
  links: [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', value: 'linkedin.com/in/julia-kantzer', href: site.linkedin },
    { label: 'GitHub', value: 'github.com/juliaktzr', href: site.github },
  ],
  resumeLabel: 'Download resume',
}

export const footer = {
  line: `\u00A9 ${new Date().getFullYear()} ${site.name}`,
}

export const notFound = {
  title: 'This page doesn’t exist.',
  label: '404',
  body: 'Try one of these instead.',
  home: 'Back home',
  links: [
    { label: 'Pegasystems case study', href: '/work/pega' },
    { label: 'Witness to History', href: '/work/witness-to-history' },
    { label: 'Resume', href: site.resumeUrl },
    { label: 'Email me', href: `mailto:${site.email}` },
  ],
}

/** Printed to the browser console on load. */
export const consoleGreeting = {
  banner: `
      _       _ _         _  __           _
     | |_   _| (_) __ _  | |/ /__ _ _ __ | |_ _______ _ __
  _  | | | | | | |/ _\` | | ' // _\` | '_ \\| __|_  / _ \\ '__|
 | |_| | |_| | | | (_| | | . \\ (_| | | | | |_ / /  __/ |
  \\___/ \\__,_|_|_|\\__,_| |_|\\_\\__,_|_| |_|\\__/___\\___|_|
`,
  /** The same goals as the Contact section, kept short for the console. */
  line: `Hi, I’m Julia. I’m looking for a summer 2027 internship before my M.S., and full-time roles starting in 2028. Say hi: ${site.email}`,
}
