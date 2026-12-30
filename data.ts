// Edit this file only. Empty values stay hidden on the site.
export const me = {
  email: 'karnatibhavya1107@gmail.com',
  resume: 'resume.pdf',
  linkedin: 'https://www.linkedin.com/in/karnati-bhavya-sri-lakshmi',
  codechef: 'https://www.codechef.com/users/vvit24bq1a5478',
  github: 'https://github.com/BhavyaKarnati02',
}
export const certs: { title: string; issuer: string; date: string; url: string }[] = ['Java Programming', 'Python Programming', 'SQL Learning'].map(title => ({ title, issuer: '', date: '', url: '' }))

export type Project = { title: string; tag: string; problem: string; solution: string; mine?: string; tech: string[]; live?: string; repo?: string; visual: string[] }
export const projects: Project[] = [
  { title: 'LifePilot AI', tag: 'Amazon Developer Hackathon',
    problem: 'Personal goals are easy to set but hard to break into steps and follow through.',
    solution: 'An AI-powered app that turns a goal into a structured plan and tracks progress against it.',
    mine: 'Developed the app to turn goals into tasks and milestones, added progress tracking and adaptive replanning, and integrated Gemini AI, Supabase authentication and database, and a Next.js interface.',
    repo: 'https://github.com/BhavyaKarnati02/LifePilot-AI',
    tech: ['Next.js', 'Gemini AI', 'Supabase'], live: 'https://life-pilot-ai-beige.vercel.app/',
    visual: ['Your goal', 'Structured plan', 'Progress tracking'] },
  { title: 'OpsDesk', tag: 'VOYAGEHACK 4.0, Team Wavebreakers',
    problem: 'Related customer issues across travel agencies can become duplicate support tickets.',
    solution: 'A travel-operations support app that connects related issues, with a dashboard, case and agency management, smart routing, SLA monitoring, communications and insights.',
    tech: ['Web technologies', 'Firebase Authentication'], live: 'https://opsdesk-travel-operations.vercel.app/',
    repo: 'https://github.com/BhavyaKarnati02/opsdesk-travel-operations',
    visual: ['Agency issues', 'Linked case', 'Smart routing', 'SLA monitoring'] },
]
export const smaller = [
  { title: 'ATM Interface', text: 'A basic ATM simulation covering essential banking operations and applying object-oriented programming.', repo: 'https://github.com/BhavyaKarnati02/OIBSIP/tree/main/T3-ATM%20Interface' },
  { title: 'Online Reservation System', text: 'A railway reservation application that models basic ticket-booking operations.', repo: 'https://github.com/BhavyaKarnati02/OIBSIP/tree/main/T1-Online%20Railway%20Reservation%20System' },
]
export const skills = {
  Programming: ['Python', 'Java'], 'Web technologies': ['HTML', 'CSS', 'JavaScript', 'Django'], Database: ['SQL'],
  'Core concepts': ['Object-oriented programming', 'Data structures', 'Machine learning'],
  Tools: ['Git', 'GitHub', 'VS Code'],
}
export const experience = [
  { role: 'Web Development Intern', org: 'SkillCraft Technology', points: ['Landing page', 'Stopwatch application', 'Quiz application'] },
  { role: 'Front-End Development Intern', org: 'Thiranex', points: [] as string[] },
  { role: 'Member', org: 'NSS', points: [] },
  { role: 'Student council and content activities', org: 'VVISC / IUCEE', points: [] },
]
export const education = [
  ['B.Tech, Artificial Intelligence and Data Science', 'Vasireddy Venkatadri Institute of Technology', '2024–2028', 'CGPA 8.4/10'],
  ['Intermediate, MPC', 'NRI Sai Junior College', '2022–2024', '95%'],
  ['SSC', 'Oxford Public School', '2021–2022', '95%'],
]
