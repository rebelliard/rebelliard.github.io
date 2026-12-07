/**
 * All homepage, /work and footer copy lives here.
 * Write in ASD-STE100 style: short sentences, active voice, one word for one meaning.
 */

export const site = {
  name: 'Rafael Belliard',
  title: 'Rafael Belliard',
  description:
    'Staff Engineer in Stockholm, helping engineering teams build with AI after many years of shipping software.',
  role: 'Staff Engineer at Mentimeter',
  location: 'Stockholm, Sweden',
  origin: 'From the Dominican\u00A0Republic',
  /**
   * Umami Cloud website ID (Settings → Websites). Empty means no analytics script.
   * Umami sets no cookies and stores no personal data, so no consent banner is needed.
   */
  umamiWebsiteId: '04fbc85a-d6d3-4deb-8e09-5bc373ebdec8',
  /** Career start. The "years of shipping software" number is calculated from this date. */
  careerStart: '2009-01-01',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rebelliard' },
    { label: 'GitHub', href: 'https://github.com/rebelliard' },
    // Hidden: no recent posts there. Set hidden to false to show it again.
    { label: 'X', href: 'https://x.com/rebelliard', hidden: true },
  ],
}

/** "What I believe" lines under the drawing. */
export const beliefs = [
  'A small team can now build what once needed a large one. The hard part is choosing what is worth building.',
  'AI skills should spread across the whole team, not stay with a few experts. When one person finds a better way, everyone gets it.',
  'A good agentic workflow learns from its own mistakes. Each run makes the next one better.',
  'Human review is limited. Spend it on the changes that could hurt customers.',
  'A feature is done when it works for real users, not when it ships.',
]

/** Plates in the exploded view. Oldest first. The item with `current: true` is drawn in red. */
export const skills = [
  {
    name: 'Back end and data',
    year: 2009,
    text: 'Started with PL/SQL and ASP.NET apps for insurance companies, then Python back ends and REST APIs.',
  },
  {
    name: 'Front end',
    year: 2012,
    text: 'Led AngularJS work, then moved to React and TypeScript.',
  },
  {
    name: 'Technical leadership',
    year: 2016,
    text: 'Led the technical direction of a new product. Since then, shaping how teams build.',
  },
  {
    name: 'Developer experience',
    year: 2021,
    text: 'Tools for other engineers: Storybook, NX, TypeScript migrations and faster CI.',
  },
  {
    name: 'Architecture',
    year: 2023,
    text: 'Helped build a new domain model for a whole product, so new features ship faster.',
  },
  {
    name: 'Teams + AI',
    year: 2026,
    text: 'Building agentic workflows and internal tools, and helping teams adopt them.',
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
    place: 'Sweden',
    text: 'Helping engineering teams adopt AI: building agentic workflows and internal tools, and supporting teams as they use them.',
  },
  {
    start: 'Feb 2023',
    end: 'Mar 2026',
    company: 'Mentimeter',
    role: 'Senior Frontend Engineer',
    place: 'Sweden',
    text: 'Built features for the editor where people create presentations their audience can interact with. Then helped build a new domain model for the whole product, which made new features faster to build.',
  },
  {
    start: 'Oct 2021',
    end: 'Feb 2023',
    company: 'Epidemic Sound',
    role: 'Senior Full Stack Engineer',
    place: 'Sweden',
    text: 'Made other engineers faster with Storybook, NX workspaces, TypeScript migrations and faster CI pipelines.',
  },
  {
    start: 'Jan 2019',
    end: 'Sep 2021',
    company: '&frankly',
    role: 'Senior Frontend Engineer',
    place: 'Sweden',
    text: 'Worked on the front end of an employee engagement product, with React and D3.',
  },
  {
    start: 'Sep 2017',
    end: 'Dec 2018',
    company: 'Vivial',
    role: 'Senior Full Stack Engineer',
    place: 'Dominican\u00A0Republic',
    text: 'Built Vivial Site Manager, a site builder for small businesses, used by in-house designers across the USA.',
  },
  {
    start: 'Nov 2016',
    end: 'Dec 2017',
    company: 'Purq',
    role: 'Lead Developer',
    place: 'USA (remote)',
    text: 'Led development of Purq.com, which helped customers find fresh items and specials from local businesses.',
  },
  {
    start: 'Jun 2012',
    end: 'Sep 2017',
    company: 'Codemera',
    role: 'Full Stack Developer',
    place: 'Dominican\u00A0Republic',
    text: 'Lead AngularJS developer for web apps with Python back ends. Also helped build REST APIs.',
  },
  {
    start: 'May 2010',
    end: 'Jul 2012',
    company: 'INFOTEP',
    role: 'Full Stack Developer',
    place: 'Dominican\u00A0Republic',
    text: 'Gathered requirements, then designed and built internal web apps for the Dominican education system.',
  },
  {
    start: 'Jan 2009',
    end: 'Apr 2010',
    company: 'Simetrica Consulting',
    role: 'Oracle PL/SQL Developer',
    place: 'Dominican\u00A0Republic',
    text: 'Built ASP.NET and PL/SQL apps for health and life insurance companies.',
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
