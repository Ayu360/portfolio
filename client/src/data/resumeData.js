export const profile = {
  name: 'Ayush Singh',
  title: 'Product Engineer & Full-Stack Developer',
  tagline: 'Building highly optimized web/mobile architectures and resilient full-stack systems.',
  location: 'Indore, Madhya Pradesh, India',
  email: 'ayushandsingh987654321@gmail.com', 
  phone: '+91-XXXXXXXXXX',          
  linkedin: "https://www.linkedin.com/in/ayushsinghsde",
  github: 'https://github.com/Ayu360',
}

export const heroStats = [
  { label: 'LeetCode Solved', value: '350+' },
  { label: 'Server Stability', value: '99.9% Uptime' },
  { label: 'shuru.co.in', value: 'Developing', type: 'link', href: 'https://shuru.co.in' },

]

export const about = `Product Engineer (Full Stack) with over a year of professional experience designing, building, and optimizing modern web/mobile applications and infrastructure. Specialized in frontend and mobile system design (Next.js & React Native), scalable backend architectures (Node.js), and advanced state management. Experienced in managing cloud infrastructure on AWS, building robust growth features, and developing highly interactive, state-driven user interfaces that scale under production load.`

export const experience = [
  {
    company: 'Close App PVT LTD',
    role: 'Product Engineer',
    period: 'Aug 2024 – Present',
    location: 'Remote / India',
    items: [
      {
        title: 'Shuru Web Platform',
        tags: ['Frontend', 'Next.js'],
        points: [
          'Developed and optimized core features for the Shuru web platform (shuru.co.in), focusing on high-performance rendering and SEO-driven architecture.',
          'Enhanced user engagement through optimized client-side interactions and streamlined content delivery workflows.',
        ],
      },
      {
        title: 'Kabila E-commerce Platform Engineering',
        tags: ['Mobile', 'Backend', 'Full-Stack'],
        points: [
          'Engineered the core Kabila e-commerce mobile application using React Native, delivering a fluid and highly performant cross-platform user experience.',
          'Architected and scaled the distributed Node.js backend infrastructure supporting the Kabila application ecosystem, minimizing API latency.',
          'Implemented high-impact mobile growth features including robust deep linking frameworks and dynamic A/B testing rollouts to drive user acquisition.',
        ],
      },
      {
        title: 'Cloud Infrastructure & Server Reliability',
        tags: ['AWS', 'DevOps'],
        points: [
          'Successfully orchestrated a critical zero-downtime migration of production EC2 instances from 4GB to 8GB to eliminate high-traffic out-of-memory bottlenecks.',
          'Configured and fine-tuned Auto Scaling Groups (ASG) and AWS Load Balancers to absorb unexpected traffic surges seamlessly.',
        ],
      },
    ],
  },
  {
    company: 'Ninjacart',
    role: 'Software Engineer Intern',
    period: 'May 2024 – Jul 2024',
    location: 'Bengaluru, India',
    items: [
      {
        title: 'Software Engineering Intern',
        tags: ['Backend', 'Optimization', 'Mobile'],
        points: [
          'Integrated Firebase push notifications, deep linking, and automated text-moderation services into the ONDC Seller application.',
          'Contributed to a unified mono-repo architecture, migrating a Next.js web application to React Native to streamline cross-platform development.',
          'Optimized application performance and streamlined backend-to-mobile communication contracts.',
        ],
      },
    ],
  },
]

export const caseStudies = [
  {
    slug: 'kabila-platform',
    tag: 'Full-Stack & Mobile Growth',
    title: 'Kabila E-commerce App & Backend Engine',
    summary: 'Engineered a high-performance React Native mobile app and scalable Node.js backend, incorporating core growth features like A/B testing and deep linking.',
    details: [
      'Built a highly responsive cross-platform checkout and discovery workflow using React Native.',
      'Designed and optimized stateful REST endpoints using Node.js to scale data delivery to thousands of active client sessions.',
      'Deployed target-driven A/B testing experiments and advanced deep-linking configurations.',
    ],
  },
  {
    slug: 'ec2-migration',
    tag: 'AWS & Reliability',
    title: 'Zero-Downtime EC2 Scale-Up Migration',
    summary: 'Migrated active application infrastructure from 4GB to 8GB EC2 instances to eliminate production crashes during high-traffic bottlenecks.',
    details: [
      'Identified repetitive out-of-memory errors on production instances via active server log monitoring.',
      'Updated AWS Auto Scaling Group launch configurations without introducing user-facing downtime.',
      'Result: Successfully stabilized production server infrastructure, achieving a 99.9% application uptime metric.',
    ],
  },
]

export const skills = [
  { category: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL', 'HTML/CSS', 'Bash'] },
  { category: 'Frontend & Mobile Frameworks', items: ['React Native', 'React.js (v17.2)', 'Next.js (App Router & v12)'] },
  { category: 'State & Data Management', items: ['Redux', 'Zustand', 'TanStack Query (React Query)'] },
  { category: 'Cloud & Infrastructure', items: ['AWS (EC2, S3, CodeDeploy, ASG)', 'Vercel'] },
  { category: 'APIs & Tools', items: ['OMDB API', 'Firebase', 'Yarn', 'Git', 'Linux'] },
]

export const projects = [
  {
    title: 'MovieMania | React Native Expo, Zustand, TanStack Query, OMDB API',
    description: 'Developed a cross-platform mobile application utilizing React Native Expo and file-based routing to dynamically fetch and display data from the OMDB API. Implemented Zustand for lightweight global state management and TanStack Query for API caching. Engineered unit tests and leveraged Expo Application Services (EAS) for production distribution.',
    tags: ['React Native', 'Expo', 'Zustand', 'TanStack Query', 'EAS'],
  },
  {
    title: 'Full-Stack Kanban Board Platform',
    description: 'A collaborative project tracking board utilizing Redux and TanStack Query for advanced state management, asynchronous data mutation, and optimized optimistic UI updates.',
    tags: ['Next.js', 'Redux', 'TanStack Query', 'Yarn'],
  },
]

export const education = [
  {
    school: 'Lovely Professional University',
    degree: 'B.Sc. in Computer Science',
    period: '2020 – 2024',
    detail: 'Focus on Software Engineering, Data Structures, and Core Computing.',
  },
]

export const resumes = [
  { label: 'Product Engineer / Full Stack Resume', file: '/resumes/Ayush_fullStack.pdf' },
]