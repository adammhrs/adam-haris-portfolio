// All the text on the site lives here. Edit this file to update your portfolio.

export const profile = {
  name: 'Adam Haris',
  fullName: 'Adam Haris Hairulrizal',
  role: 'IT Graduate',
  tagline: 'IT graduate with experience leading student committees and community programmes.',
  intro:
    'Information Technology at Universiti Teknologi PETRONAS, majoring in Big Data Analytics with a minor in Corporate Management. Looking for full-time roles in IT, cybersecurity or management from January 2027.',
  email: 'adammmharis23@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adam-haris-hairulrizal-082b20318/',
  github: 'https://github.com/adammhrs',
  location: 'Shah Alam, Selangor',
  certsFolder: 'https://drive.google.com/drive/folders/1z0bvk2KS_ZUPIoug_gGZTiJeNfGWr3Ny',
};

// Hero banner: three photos that blend into each other.
// Swap a file name to change a photo; pos is the CSS background-position (which part of the photo stays in view).
export const hero = {
  left: { src: '/images/authguard-poster.webp', pos: '60% 40%' },
  center: { src: '/images/hero-portrait.webp', pos: '50% 15%' },
  right: { src: '/images/thailand-yala.webp', pos: '72% 55%' },
};

export const focus = [
  { n: '#01', t: 'IT & Cybersecurity' },
  { n: '#02', t: 'Leadership' },
  { n: '#03', t: 'Event Management' },
  { n: '#04', t: 'Data Analytics' },
];

export const marquee = [
  { org: 'CelcomDigi', role: 'Network Engineering Intern' },
  { org: 'Universiti Teknologi PETRONAS', role: 'BIT (Hons), Big Data Analytics' },
  { org: 'Baker Hughes Bootcamp', role: 'Group 2 Lead' },
  { org: 'UTP Student Parliament', role: 'Head of HOSS' },
  { org: 'Yala Rajabhat University, Thailand', role: 'Sit Tight Speak Right 5.0' },
  { org: 'KPMSI', role: 'Diploma in Business IT' },
];

export const stats = [
  { v: '3.50', l: 'CGPA at UTP' },
  { v: '8 months', l: 'Industry internship' },
  { v: '2×', l: "Dean's List awards" },
  { v: '10', l: 'Leadership and activity roles' },
];

export const projects = [
  {
    title: 'AuthGuard',
    kind: 'Final Year Project · 2026',
    summary:
      'A lightweight risk-based authentication security monitoring and early warning system for resource-constrained organisations.',
    points: [
      'Rule-based detection engine that flags brute force attacks, password spraying and suspicious privileged logins.',
      'Hybrid risk-based alert prioritisation that ranks threats by severity and authentication context.',
      'Live web dashboard for security monitoring, deployed and tested in a user acceptance test with 10 participants.',
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'Neon', 'Render', 'Vercel'],
    image: '/images/authguard-poster.webp',
    // AuthGuard screenshots, shown in a browser frame (add more to make a slideshow)
    screens: [{ src: '/images/authguard-overview.webp', alt: 'AuthGuard dashboard overview with alerts, risk levels and alerts by rule' }],
    links: [
      { label: 'Live dashboard', href: 'https://authguard-dashboard.vercel.app/' },
      { label: 'Demo app', href: 'https://authguard-demo.onrender.com/' },
      { label: 'Source code', href: 'https://github.com/adammhrs/AuthGuard' },
    ],
  },
  {
    title: 'UFuturePath',
    screen: '/images/ufuturepath.webp',
    kind: 'UI/UX Design · 2025',
    summary:
      'An internship and job application platform for UTP students, designed in Figma around usability, accessibility and application tracking.',
    stack: ['Figma', 'UX research', 'Prototyping'],
  },
  {
    title: 'Personal Portfolio',
    laptop: '/images/portfolio-screen.webp',
    kind: 'Personal · 2026',
    summary:
      'My personal website, which I planned, wrote and curated myself, built with Astro, Tailwind CSS and GSAP with the help of AI tools.',
    stack: ['Astro', 'Tailwind CSS', 'GSAP', 'AI-assisted'],
  },
];

export const experience = {
  company: 'CelcomDigi Berhad',
  role: 'Network Engineering Operation Intern, Quality Data Tools',
  period: 'Sep 2025 – Apr 2026',
  place: 'Shah Alam, Selangor',
  points: [
    'Supported the development and maintenance of internal web applications (Node.js, Express.js, PostgreSQL).',
    'Assisted with authentication features and backend services.',
    'Worked with Docker-based environments for deployment and testing.',
    'Processed and visualised network data using TerriaJS, QGIS and WebODM.',
    'Troubleshot issues across frontend and backend with the engineering team.',
    'Collaborated with team members across technical tasks, documentation and project activities.',
  ],
  images: ['/images/intern-5.webp', '/images/celcomdigi-team.webp'],
  takeaway:
    "Working inside a large engineering team showed me how projects run in a big organisation, and that I'm most motivated in roles where I work closely with people.",
};

// Skills, each backed by where it was used. href jumps to that part of the page.
// Tools and technologies (kept the same as the resume)
export const tools = ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL', 'PostgreSQL', 'MySQL', 'Node.js', 'Express.js', 'Docker', 'Power BI', 'Figma', 'Microsoft Excel', 'Microsoft PowerPoint'];

export const skills = [
  { t: 'Event & project management', d: 'Planning programmes and seeing them through.', proof: [
    { l: 'Project Director, Pesta Merdeka', href: '#leadership' },
    { l: 'Assistant Project Director, MPU community programme', href: '#leadership' },
    { l: 'Treasurer, Sentuhan Ramadhan', href: '#leadership' },
  ] },
  { t: 'Leadership & people', d: 'Leading teams and working with different people.', proof: [
    { l: 'Head of HOSS, Student Parliament Election Council', href: '#leadership' },
    { l: 'Group 2 Lead, Baker Hughes Bootcamp', href: '#leadership' },
    { l: 'Facilitator, UTP Orientation Week', href: '#leadership' },
  ] },
  { t: 'Technical', d: 'The IT foundation from my degree and internship.', proof: [
    { l: 'AuthGuard, final year project', href: '#projects' },
    { l: 'CelcomDigi internship: web apps and geospatial data', href: '#experience' },
  ] },
  { t: 'Cybersecurity', d: 'The area I am building my knowledge in.', proof: [
    { l: 'AuthGuard: login monitoring system', href: '#projects' },
    { l: 'Security+ and Google Cybersecurity (in progress)', href: '#certificates' },
  ] },
];

// What's next
export const next: { when: string; t: string; d: string; icon: 'briefcase' | 'code' | 'shield' | 'users' }[] = [
  { icon: 'briefcase', when: 'January 2027 onwards', t: 'Build a strong professional foundation', d: 'Start my first full-time role in IT, cybersecurity or management, and learn how professional teams work.' },
  { icon: 'code', when: 'Ongoing', t: 'Keep building side projects', d: 'Build personal projects and hands-on cybersecurity labs, and turn ideas into working solutions.' },
  { icon: 'shield', when: 'By end of 2027', t: 'Earn more certifications', d: 'Complete CompTIA Security+ and the Google Cybersecurity Certificate, and deepen my understanding of networking and security operations.' },
  { icon: 'users', when: 'Ongoing', t: 'Grow beyond technical skills', d: 'Keep improving my communication, leadership and business understanding, and my ability to work with people from different backgrounds.' },
];

// Leadership cards. image = main photo; more = extra photos (dots appear, click/hover to cycle).
export const leadership: { role: string; org: string; year: string; image: string; pos?: string; more?: string[] }[] = [
  { role: 'Head of House of Secretary and Speaker', org: 'UTP Student Parliament Election Council', year: '2025', image: '/images/student-parliament.webp', more: ['/images/spec-1.webp', '/images/spec-3.webp'] },
  { role: 'Assistant Project Director', org: 'Luminative Unity Service Mission, MPU (CSR) programme', year: '2025', image: '/images/mpu-1.webp', pos: '22% 30%',
    more: ['/images/mpu-2.webp', '/images/mpu-4.webp'] },
  { role: 'Project Director', org: 'UTP Pesta Merdeka', year: '2024', image: '/images/hero-speaking.webp', more: ['/images/pesta-merdeka-group.webp'] },
  { role: 'Vice President 1', org: 'UTP Residential College Support Unit', year: '2025', image: '/images/rcsu.webp', more: ['/images/rcsu-group.webp'] },
  { role: 'Facilitator', org: 'UTP Orientation Week', year: '2025', image: '/images/oweek-1.webp', more: ['/images/oweek-2.webp'] },
  { role: 'Selected Participant & Group 2 Lead', org: 'Baker Hughes Bootcamp', year: '2026', image: '/images/baker-hughes-present.webp', more: ['/images/baker-hughes-1.webp', '/images/baker-hughes-3.webp'] },
  { role: 'Secretary', org: 'Sit Tight Speak Right 5.0, Yala Rajabhat University, Thailand', year: '2024', image: '/images/stsr-group.webp', more: ['/images/thailand-yala-2.webp'] },
  { role: 'Treasurer', org: 'Sentuhan Ramadhan 6.0', year: '2025', image: '/images/sentuhan-ramadhan.webp' },
  { role: 'Naib Presiden', org: 'Majlis Perwakilan Pelajar KPMSI', year: '2022', image: '/images/mpp-1.webp', more: ['/images/mpp-5.webp', '/images/mpp-3.webp'] },
  { role: 'Head of Campaign and Promotion', org: 'Residential College Outstanding Achievement and Recognition (ROAR)', year: '2024', image: '/images/roar-1.webp' },
];

export const moreRoles: { role: string; org: string; year: string }[] = [];

export const awards: { t: string; d: string; image?: string; more?: string[] }[] = [
  { t: "Dean's List Award", d: 'Universiti Teknologi PETRONAS · Semester 1 and 4', image: '/images/deans-list-2024.webp', more: ['/images/deans-list.webp'] },
  { t: 'Academic Excellence Award', d: 'Majlis Apresiasi Kecemerlangan Akademik KPMSI · Semesters 1–6', image: '/images/academic-4.webp', more: ['/images/academic-3.webp', '/images/academic-1.webp'] },
];

export const education = [
  { school: 'Universiti Teknologi PETRONAS', logo: '/images/logo-utp.webp', degree: 'Bachelor of Information Technology (Hons)', detail: 'Major in Big Data Analytics · Minor in Corporate Management', score: 'CGPA 3.50', period: '2024 – 2026' },
  { school: 'Kolej Profesional MARA Seri Iskandar', logo: '/images/logo-kpmsi.webp', degree: 'Diploma in Business Information Technology', detail: '', score: 'CGPA 3.86', period: '2021 – 2023' },
];

// Certificates. status: 'Completed' or 'In progress'. date and link are optional.
export const certs: { t: string; issuer: string; status: string; date?: string; link?: string }[] = [
  { t: 'CompTIA Security+ (SY0-701)', issuer: 'CompTIA', status: 'In progress' },
  { t: 'Google Cybersecurity Professional Certificate', issuer: 'Google', status: 'In progress' },
];



// "Life outside academics": curved photo wall with captions
export const ring = [
  { src: '/images/utpss-champion.webp', cap: 'Football Champion, UTPSS 2026' },
  { src: '/images/best-goalkeeper-2025.webp', cap: 'UTP Spartan Best Goalkeeper Award 2025' },
  { src: '/images/football-keeper.webp', cap: 'Goalkeeper for the UTP team' },
  { src: '/images/festival.webp', cap: 'Running ConvoRun 26' },
  { src: '/images/hero-group.webp', cap: 'International Sports & Culture Exchange, Indonesia' },
  { src: '/images/celcomdigi-event.webp', cap: 'My last day at CelcomDigi' },
  { src: '/images/best-goalkeeper.webp', cap: 'UTP Spartan Best Goalkeeper Award 2026' },
  { src: '/images/football-podium.webp', cap: '3rd Place in Perak Football Varsity Challenge 2026' },
  { src: '/images/thailand-yala.webp', cap: 'Yala Rajabhat University, Thailand' },
  { src: '/images/spartan-indo.webp', cap: 'With the UTP team in Indonesia' },
  { src: '/images/ring-cimb-1.webp', cap: 'At a CIMB event' },
];
