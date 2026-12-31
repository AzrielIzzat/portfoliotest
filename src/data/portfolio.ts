export type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  number: string
  color: string
  objective: string
  process: string
  challenge: string
  solution: string
  sourceUrl: string
  liveUrl: string
}

export const profile = {
  name: 'Your Name',
  role: 'Software Engineer',
  email: 'hello@example.com',
  location: 'Your City, Country',
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/',
  introduction:
    'I build thoughtful digital experiences, turning complex problems into clear, useful software.',
  about:
    'I’m an aspiring software engineer interested in the craft behind useful, accessible products. My work brings together frontend engineering, thoughtful interface design, and a curiosity for how systems fit together. I enjoy learning in the open, collaborating with kind people, and making each iteration a little better.',
  education: 'Add your software engineering education',
  experience: 'Add your experience',
  resumePath: '/resume-starter.txt',
}

export const roles = [
  'Software Engineer',
  'Frontend Developer',
  'Problem Solver',
]

export const skills = [
  {
    title: 'Languages',
    icon: '⌘',
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'PHP', 'C++', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend',
    icon: '◈',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Responsive design'],
  },
  {
    title: 'Backend',
    icon: '⌁',
    items: ['Node.js', 'Express', 'PHP', 'REST APIs'],
  },
  {
    title: 'Data',
    icon: '▦',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase'],
  },
  {
    title: 'Tools',
    icon: '⟡',
    items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Docker'],
  },
  {
    title: 'Practices',
    icon: '✳',
    items: ['UI/UX design', 'Testing', 'Debugging', 'Database design', 'Agile'],
  },
]

export const projects: Project[] = [
  {
    title: 'Learning platform',
    category: 'Education',
    description:
      'A sample concept for a calmer way to organize lessons, learning resources, and student progress.',
    tags: ['React', 'TypeScript', 'UI design'],
    number: '01',
    color: 'lilac',
    objective: 'Explore how a focused learning dashboard could help students find their next step.',
    process: 'Mapped a simple course-to-lesson flow, then shaped it into a responsive dashboard concept.',
    challenge: 'Keep useful course context available without making the interface feel dense.',
    solution: 'Grouped content by course and used clear progress cues with a compact navigation rail.',
    sourceUrl: 'https://github.com/',
    liveUrl: '',
  },
  {
    title: 'Personal finance tracker',
    category: 'Web app',
    description:
      'A sample budgeting interface that makes everyday spending patterns easier to scan and understand.',
    tags: ['React', 'Charts', 'Responsive UI'],
    number: '02',
    color: 'mint',
    objective: 'Design a small dashboard for reviewing spending and setting monthly goals.',
    process: 'Started with the core overview, then organized transactions and category summaries.',
    challenge: 'Present financial information clearly across a wide desktop and a narrow mobile screen.',
    solution: 'Used a flexible card grid and kept the most important totals visible first.',
    sourceUrl: 'https://github.com/',
    liveUrl: '',
  },
  {
    title: 'Community directory',
    category: 'Database',
    description:
      'A sample searchable directory concept, designed to make browsing local groups feel approachable.',
    tags: ['Node.js', 'REST API', 'Database'],
    number: '03',
    color: 'peach',
    objective: 'Bring community listings and useful discovery filters into one place.',
    process: 'Outlined a simple data model and API flow before designing listing and detail views.',
    challenge: 'Make filtering straightforward while keeping listing data structured.',
    solution: 'Separated directory records from UI presentation and made filter states easy to understand.',
    sourceUrl: 'https://github.com/',
    liveUrl: '',
  },
]

export const experience = [
  {
    period: 'Add dates',
    title: 'Add a role or internship',
    organization: 'Organization name',
    description: 'Replace this sample entry with a real role, contribution, and tools used.',
  },
  {
    period: 'Add dates',
    title: 'Add a project or teaching experience',
    organization: 'Organization name',
    description: 'Describe what you worked on and the impact you made. Avoid unverified claims.',
  },
]

export const education = [
  {
    period: 'Add graduation year',
    title: 'Add your qualification',
    organization: 'Institution name',
    detail: 'Add your field of study and relevant coursework.',
  },
]

export const certifications = [
  {
    title: 'Add a certification',
    organization: 'Issuing organization',
    date: 'Date obtained',
    credential: 'Credential ID (optional)',
    url: '',
  },
]

export const achievements = [
  {
    title: 'Add an achievement',
    detail: 'Competition, academic milestone, or professional recognition',
    date: 'Add date',
  },
]

export const services = [
  {
    title: 'Web development',
    description: 'Responsive, accessible websites shaped around real user needs.',
    icon: '↗',
  },
  {
    title: 'Full-stack applications',
    description: 'Thoughtful product experiences connected to reliable APIs and data.',
    icon: '⌘',
  },
  {
    title: 'Database design',
    description: 'Clear data models and practical approaches to keeping information useful.',
    icon: '▦',
  },
  {
    title: 'UI / UX design',
    description: 'Friendly flows and consistent interfaces, from first sketch to shipped UI.',
    icon: '◈',
  },
  {
    title: 'Software maintenance',
    description: 'Careful improvements, debugging, and testing for software that keeps evolving.',
    icon: '⟲',
  },
  {
    title: 'Learning technology',
    description: 'Digital tools and experiences that support teaching and lifelong learning.',
    icon: '✳',
  },
]
