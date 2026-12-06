import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'ResumeBlast - AI-Powered Resume Distribution to Recruiters'
const description = 'ResumeBlast.ai sends your resume directly to verified recruiters via AI-powered 3-wave email campaigns. Reach 250–500 recruiters automatically. Start free — no credit card needed.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/resumeblast',
  keywords: 'AI recruiter outreach, send resume to recruiters, resume distribution, 3-wave recruiter campaign, ResumeBlast',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={appPageJsonLd({
          title,
          description,
          path: '/resumeblast',
          name: 'ResumeBlast',
          applicationCategory: 'HR / Recruiting',
          applicationUrl: 'https://resumeblast.ai',
        })}
      />
      <AppDetailTemplate
        name="ResumeBlast"
        tagline="Send your resume directly to verified recruiters."
        category="HR / Recruiting"
        status="Live"
        description={description}
        highlights={[
          'AI-powered 3-wave email campaigns to verified recruiters',
          'Reach 250–500 recruiters automatically',
          'Start free — no credit card needed',
        ]}
        externalUrl="https://resumeblast.ai"
      />
    </>
  )
}
