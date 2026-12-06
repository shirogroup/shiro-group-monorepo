import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'Career Accel Platform - AI Career Tools & Recruiter Services'
const description = 'AI-powered career tools, managed recruiter services, and real-time job board intelligence for consulting and contract tech professionals.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/apps/career-accel-platform',
  keywords: 'career accel platform, AI career tools, recruiter services, job board intelligence, STAR Workforce Solutions',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={appPageJsonLd({
          title,
          description,
          path: '/apps/career-accel-platform',
          name: 'Career Accel Platform',
          applicationCategory: 'HR / Recruiting',
          applicationUrl: 'https://www.starworkforcesolutions.com',
        })}
      />
      <AppDetailTemplate
        name="Career Accel Platform"
        tagline="AI career tools, managed recruiter services, and job board intelligence — under one platform."
        category="HR / Recruiting"
        status="Live"
        description="Career Accel Platform unifies AI-powered career tools, managed recruiter services, and real-time job board intelligence under the STAR Workforce Solutions brand. It's built for consulting and contract professionals in Software, AI/ML, Cloud, and Data Engineering across the US and Canada."
        highlights={[
          'AI-powered career tools for consulting and contract professionals',
          'Managed recruiter services layered on top of the platform',
          'Real-time job board intelligence with live feeds and market analytics',
        ]}
        externalUrl="https://www.starworkforcesolutions.com"
      />
    </>
  )
}
