import type { ProfileData } from '../types/portfolio';

export const profile: ProfileData = {
  fullName: 'Suraj M Rajeev',
  displayName: 'SURAJ M RAJEEV',
  headline: 'Front-End Developer · React · Web Design',
  subHeadline: 'Project Engineer at Bless Web Designs · Building responsive, fast & search-ready web experiences.',
  location: 'Kochi, Kerala, India',
  availabilityLabel: 'OPEN TO COLLABORATIONS & FRONT-END ROLES',
  email: 'surajachu2001@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/suraj-rajeev-782b541a3',
  githubUrl: 'https://github.com/Craftman01',
  githubHandle: 'Craftman01',
  previousPortfolioUrl: 'https://craftman01.github.io/its_my-portfolio/',
  cvUrl: `${import.meta.env.BASE_URL}cv/Suraj_M_Rajeev_CV.pdf`,
  bio: [
    "I'm Suraj M Rajeev, a Front-End Developer and Project Engineer based in Kochi, Kerala with a strong foundation in React, HTML, CSS, Tailwind CSS, and modern web design.",
    'I thrive on transforming design concepts into clean, responsive, and intuitive digital experiences—combining front-end engineering craft with performance optimization, WordPress management, and SEO visibility.',
    'With hands-on foundations in Git, Node.js basics, Docker, and manual testing, I collaborate smoothly across design and engineering teams to ship reliable, user-friendly products.',
  ],
  contactPrompt:
    "Have a front-end role, client website, or ambitious web project in mind? I'm always open to thoughtful collaborations and new opportunities.",
  capabilities: [
    {
      id: 'about',
      code: '01',
      title: 'ABOUT ME',
      description:
        "Front-End Developer & Project Engineer crafting responsive web interfaces with React, clean architecture, and a strong eye for visual clarity and search visibility.",
      skills: ['React JS', 'TypeScript', 'UI Engineering', 'Responsive Craft'],
    },
    {
      id: 'frontend',
      code: '02',
      title: 'FRONT-END DEVELOPMENT',
      description:
        'Building fast, accessible, and mobile-first web applications using React, semantic HTML/CSS, Tailwind CSS, and Bootstrap—focused on smooth interactions and maintainable code.',
      skills: ['React JS', 'HTML5 / CSS3', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      id: 'web-ops',
      code: '03',
      title: 'WEB MANAGEMENT & SEO',
      description:
        'Leading end-to-end WordPress client updates, technical SEO optimization, blog publishing, and Google Business Profile visibility to drive measurable online presence.',
      skills: ['WordPress', 'Technical SEO', 'GMB Optimization', 'Performance Tuning'],
    },
    {
      id: 'workflow',
      code: '04',
      title: 'ENGINEERING WORKFLOW',
      description:
        'Working across Agile sprints with version control, foundational Docker containerization, Node.js basics, and structured manual testing to keep releases reliable.',
      skills: ['Git & GitHub', 'Docker Basics', 'Node.js Basics', 'Manual Testing'],
    },
  ],
  skillGroups: [
    {
      label: 'FRONTEND & UI',
      items: ['React JS', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Design'],
    },
    {
      label: 'WEB PLATFORMS & GROWTH',
      items: ['WordPress', 'Search Engine Optimization (SEO)', 'Google Business Profile (GMB)', 'Content Management'],
    },
    {
      label: 'WORKFLOW & FOUNDATIONS',
      items: ['Git / GitHub', 'Docker Basics', 'Node.js Basics', 'Manual Testing', 'Agile / Scrum'],
    },
  ],
  experience: [
    {
      id: 'bless-web-designs',
      role: 'Project Engineer',
      company: 'Bless Web Designs',
      location: 'Dallas, Texas, United States (Remote)',
      period: 'OCT 2024 — PRESENT',
      current: true,
      summary:
        'Managing and maintaining client WordPress websites with a focus on responsive design quality, website performance, search visibility, and ongoing client delivery.',
      highlights: [
        'Manage end-to-end WordPress site updates, blog publishing, content workflows, and client-requested design edits.',
        'Create SEO-optimized content leveraging AI tools to strengthen organic search rankings and client visibility.',
        'Operate Google Business Profiles—publishing timely updates, managing customer reviews, and maintaining local presence.',
        'Improve site speed, mobile responsiveness, and user experience across live client properties.',
      ],
      tags: ['WordPress', 'SEO', 'GMB', 'Performance', 'Client Delivery'],
    },
    {
      id: 'claranet',
      role: 'Front-end Developer Intern',
      company: 'Claranet',
      organizationNote: 'NotSoSecure (Part of Claranet Cyber Security)',
      location: 'United Kingdom',
      period: 'AUG 2023 — MAY 2024',
      current: false,
      summary:
        'Collaborated in a 5-person team to design, build, and optimize responsive front-end interfaces for a high-traffic cybersecurity web platform.',
      highlights: [
        'Implemented user-friendly UI/UX designs in a collaborative Agile team with daily stand-ups and sprint planning.',
        'Built responsive cross-device interfaces using modern front-end libraries including Bootstrap and Tailwind CSS.',
        'Assisted in website performance optimization, contributing to faster load times and improved user engagement.',
        'Gained hands-on exposure to Docker containerization basics and structured software testing methodologies.',
      ],
      tags: ['React JS', 'Tailwind CSS', 'Bootstrap', 'Docker', 'Agile'],
    },
  ],
  education: [
    {
      id: 'btech',
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Adi Shankara Institute of Engineering & Technology',
      period: '2019 — 2023',
      detail: 'Mattoor, Kalady, Kerala · Built event platforms and AI-assisted React web applications.',
    },
    {
      id: 'plus-two',
      degree: 'Higher Secondary (+2) — Computer Science',
      institution: 'Little Hearts School',
      period: '2017 — 2019',
      detail: 'North Paravoor, Kerala · CBSE curriculum with Computer Science specialization.',
    },
  ],
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/suraj-rajeev-782b541a3',
      handle: 'suraj-rajeev',
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Craftman01',
      handle: '@Craftman01',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:surajachu2001@gmail.com',
      handle: 'surajachu2001@gmail.com',
      external: false,
    },
    {
      id: 'legacy-portfolio',
      label: 'React Portfolio v1',
      href: 'https://craftman01.github.io/its_my-portfolio/',
      handle: 'its_my-portfolio',
      external: true,
    },
  ],
};
