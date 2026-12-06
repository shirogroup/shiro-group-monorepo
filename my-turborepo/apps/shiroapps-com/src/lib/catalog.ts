export type AppStatus = 'Live' | 'Launching' | 'In Development'

export type CatalogApp = {
  name: string
  desc: string
  tag: string
  status: AppStatus
  href: string
  external?: boolean
}

export const CATALOG_APPS: CatalogApp[] = [
  { name: 'InstantResumeAI', desc: 'AI-powered resume generation in minutes', tag: 'HR / Recruiting', status: 'Live', href: '/instantresumeai' },
  { name: 'ResumeBlast', desc: 'Bulk resume distribution to recruiters', tag: 'HR / Recruiting', status: 'Live', href: '/resumeblast' },
  { name: 'CloudSourceHRM', desc: 'Cloud-based human resource management', tag: 'HR / Recruiting', status: 'Live', href: '/cloudsourcehrm' },
  { name: 'Career Accel Platform', desc: 'AI career tools and recruiter services for tech professionals', tag: 'HR / Recruiting', status: 'Live', href: '/apps/career-accel-platform' },
  { name: 'Rebuix', desc: 'AI/ML job board with a relevance score on every listing', tag: 'HR / Recruiting', status: 'Live', href: '/apps/rebuix' },
  { name: 'Revalidate.ai', desc: 'Real-time email verification for sender reputation', tag: 'HR / Recruiting', status: 'Live', href: '/apps/revalidate' },
  { name: 'Shijo.ai', desc: 'AI-powered marketing tools for content, SEO, and social', tag: 'Marketing', status: 'Live', href: '/apps/shijo-ai' },
  { name: 'AICourseHubPro', desc: 'AI skills courses for non-technical professionals', tag: 'Learning', status: 'Live', href: '/apps/aicoursehubpro' },
  { name: 'GenAICourse', desc: 'AI and tech education platform', tag: 'Learning', status: 'Live', href: '/apps/genaicourse' },
  { name: 'Mukha.ai', desc: 'AI professional headshots from 6–20 selfies, in as fast as 15 minutes', tag: 'Creative AI', status: 'Live', href: '/apps/mukha-ai' },
  { name: 'Sangra.ai', desc: 'Shared infrastructure platform for launching AI SaaS apps', tag: 'Developer Tools', status: 'Live', href: '/apps/sangra-ai' },
  { name: 'QRFeedback.ai', desc: 'QR code feedback capture and AI review management', tag: 'Business Tools', status: 'Live', href: '/apps/qrfeedback-ai' },
  { name: 'StarLegalAI', desc: 'AI-powered contract review and clause-level analysis', tag: 'Legal', status: 'Live', href: '/apps/star-legal-ai' },
]
