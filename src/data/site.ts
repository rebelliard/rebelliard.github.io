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
  /** Short role for the footer. */
  shortRole: 'Staff Engineer',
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

/** "What I believe" lines under the drawing. */
export const beliefs = [
  'A small team can now build what once needed a large one. The hard part is choosing what is worth building.',
  'A team that learns together goes further than a few AI stars working alone. When one person finds a better way, it becomes everyone’s way.',
  'The best agent workflows teach themselves. Each mistake becomes a lesson the system remembers, with no one writing it down.',
  'Human review is limited. Spend it on the changes that could hurt customers.',
  'A shipped feature is not a solved problem. I want to see it work for real users before I call it done.',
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
    name: 'Technical leadership',
    year: 2016,
    text: 'I took the technical lead on a nascent product. Since then, I have set technical direction for teams and the products they build.',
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
    text: 'Shared agent workflows, internal tools and hands-on training, so whole teams get better together.',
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
    text: 'I help engineering teams adopt AI. I build agentic workflows and internal tools, and I teach teams how to use them.',
  },
  {
    start: 'Feb 2023',
    end: 'Mar 2026',
    company: 'Mentimeter',
    role: 'Senior Frontend Engineer',
    place: 'Sweden',
    text: 'I owned the editor that presenters use to make presentations. I helped build a new domain model for the whole product. This made new features faster to build.',
  },
  {
    start: 'Oct 2021',
    end: 'Feb 2023',
    company: 'Epidemic Sound',
    role: 'Senior Full Stack Engineer',
    place: 'Sweden',
    text: 'I built business-critical features. I made other engineers faster with Storybook, NX workspaces, TypeScript migrations and faster CI pipelines.',
  },
  {
    start: 'Jan 2019',
    end: 'Sep 2021',
    company: '&frankly',
    role: 'Senior Frontend Engineer',
    place: 'Sweden',
    text: 'I worked on the front end of an employee engagement product, with React and D3.',
  },
  {
    start: 'Sep 2017',
    end: 'Dec 2018',
    company: 'Vivial',
    role: 'Senior Full Stack Engineer',
    place: 'Dominican\u00A0Republic',
    text: 'I built Vivial Site Manager, a site builder for small businesses. In-house designers across the USA used it.',
  },
  {
    start: 'Nov 2016',
    end: 'Dec 2017',
    company: 'Purq',
    role: 'Lead Developer',
    place: 'USA (remote)',
    text: 'I led development of Purq.com. It helped customers find fresh items and specials from local businesses.',
  },
  {
    start: 'Jun 2012',
    end: 'Sep 2017',
    company: 'Codemera',
    role: 'Full Stack Developer',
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
    text: 'I built ASP.NET and PL/SQL apps for health and life insurance companies.',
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
