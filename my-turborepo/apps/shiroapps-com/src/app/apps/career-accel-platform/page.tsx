import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'Career Accel Platform - AI Career Tools & Recruiter Services'
const description = 'AI career tools and managed recruiter services for consulting and contract tech professionals, with a job feed and a basic market snapshot.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/apps/career-accel-platform',
  keywords: 'career accel platform, AI career tools, recruiter services, job feed, STAR Workforce Solutions',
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
        tagline="AI career tools and managed recruiter services, with a job feed and a basic market snapshot."
        category="HR / Recruiting"
        status="Live"
        description="Career Accel Platform brings together AI career tools and managed recruiter services under the STAR Workforce Solutions brand. It's built for consulting and contract professionals in Software, AI/ML, Cloud, and Data Engineering across the US and Canada. The live pricing page includes a job feed and a basic market snapshot."
        highlights={[
          'AI-powered career tools for consulting and contract professionals',
          'Managed recruiter services layered on top of the platform',
          'A job feed and a basic market snapshot',
        ]}
        externalUrl="https://www.starworkforcesolutions.com"
      />
    </>
  )
}
