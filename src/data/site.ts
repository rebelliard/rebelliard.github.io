/**
 * All homepage, /work and footer copy lives here.
 * Write in ASD-STE100 style: short sentences, active voice, one word for one meaning.
 */

export const site = {
  name: 'Rafael Belliard',
  title: 'Rafael Belliard',
  description:
    'Staff Engineer in Stockholm. I help engineering teams build with AI, after many years of shipping software.',
  role: 'Staff Engineer at Mentimeter',
  location: 'Stockholm, Sweden',
  origin: 'From the Dominican\u00A0Republic',
  /** Career start. The "years of shipping software" number is calculated from this date. */
  careerStart: '2009-01-01',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rebelliard' },
    { label: 'GitHub', href: 'https://github.com/rebelliard' },
    { label: 'X', href: 'https://x.com/rebelliard' },
  ],
}

export const intro =
  'I build agentic workflows and internal tools, and I teach engineering teams how to use them well.'

/** "What I believe" lines under the drawing. */
export const beliefs = [
  'AI changes how teams work, not only how fast they write code.',
  'Teams learn by doing real work, with support.',
  'Make the safe way the easy way.',
  'Trust comes from evidence, not confidence.',
]

/** Plates in the exploded view. Oldest first. The item with `current: true` is drawn in red. */
export const skills = [
  {
    name: 'Back end and data',
    year: 2009,
    text: 'PL/SQL, ASP.NET and Django. I learned how data and systems fit together.',
  },
  {
    name: 'Front end',
    year: 2012,
    text: 'AngularJS, then React and TypeScript. My core craft since 2012.',
  },
  {
    name: 'Product',
    year: 2016,
    text: 'Purq, Vivial and &frankly. I built products for real customers, end to end.',
  },
  {
    name: 'Developer experience',
    year: 2021,
    text: 'Storybook, NX, TypeScript migrations and fast CI. I make other engineers faster.',
  },
  {
    name: 'Architecture',
    year: 2023,
    text: 'A new domain model for a whole product. I design systems that last.',
  },
  {
    name: 'Teams + AI',
    year: 2026,
    text: 'I help engineering teams build with AI: agentic workflows, internal tools and training.',
    current: true,
  },
] as const

/** Roles for /work. Newest first. */
export const jobs = [
  {
    start: 'Mar 2026',
    end: 'now',
    company: 'Mentimeter',
    role: 'Staff Engineer',
    place: 'Stockholm',
    text: 'I help engineering teams adopt AI. I build agentic workflows and internal tools, and I teach teams how to use them.',
  },
  {
    start: 'Feb 2023',
    end: 'Mar 2026',
    company: 'Mentimeter',
    role: 'Senior Frontend Engineer',
    place: 'Stockholm',
    text: 'I owned the editor that presenters use to make presentations. I helped build a new domain model for the whole product. This made new features faster to build.',
  },
  {
    start: 'Oct 2021',
    end: 'Feb 2023',
    company: 'Epidemic Sound',
    role: 'Senior Full Stack Engineer',
    place: 'Stockholm',
    text: 'I built business-critical features. I made other engineers faster with Storybook, NX workspaces, TypeScript migrations and faster CI pipelines.',
  },
  {
    start: 'Oct 2018',
    end: 'Sep 2021',
    company: '&frankly',
    role: 'Senior Frontend Engineer',
    place: 'Dominican\u00A0Republic, then Stockholm',
    text: 'I built the front end of an employee engagement product with React and D3. I started as a contractor and moved to Stockholm in 2019.',
  },
  {
    start: 'Sep 2017',
    end: 'Oct 2018',
    company: 'Vivial',
    role: 'Senior Full Stack Engineer',
    place: 'Dominican\u00A0Republic',
    text: 'I built Vivial Site Manager, a site builder for small businesses. In-house designers across the USA used it.',
  },
  {
    start: 'Nov 2016',
    end: 'Dec 2017',
    company: 'Purq',
    role: 'Lead Developer, part-time',
    place: 'Remote, for a US company',
    text: 'I led development of Purq.com. It helped customers find fresh items and specials from local businesses.',
  },
  {
    start: 'Jun 2012',
    end: 'Sep 2017',
    company: 'Codemera',
    role: 'Full Stack Developer, then Frontend Developer',
    place: 'Dominican\u00A0Republic',
    text: 'I was the lead AngularJS developer for web apps with Python back ends. I also helped build REST APIs.',
  },
  {
    start: 'May 2010',
    end: 'Jul 2012',
    company: 'INFOTEP',
    role: 'Full Stack Developer',
    place: 'Dominican\u00A0Republic',
    text: 'I gathered requirements, then designed and built internal web apps for the Dominican education system.',
  },
  {
    start: 'Jan 2009',
    end: 'Apr 2010',
    company: 'Simetrica Consulting',
    role: 'Oracle PL/SQL Developer',
    place: 'Dominican\u00A0Republic',
    text: 'I built ASP.NET and PL/SQL apps for SaludCore, an information system for health and life insurance companies.',
  },
]

/** Whole calendar years since `careerStart`, as of `now` (UTC). */
export function yearsSince(start = site.careerStart, now = new Date()) {
  const s = new Date(start + 'T00:00:00Z')
  let y = now.getUTCFullYear() - s.getUTCFullYear()
  const beforeAnniversary =
    now.getUTCMonth() < s.getUTCMonth() ||
    (now.getUTCMonth() === s.getUTCMonth() && now.getUTCDate() < s.getUTCDate())
  if (beforeAnniversary) y--
  return y
}
