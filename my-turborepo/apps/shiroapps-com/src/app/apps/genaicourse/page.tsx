import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'GenAICourse - AI and Tech Education Platform'
const description = 'GenAICourse is a Learning Management System built for AI and technology education, covering the full student lifecycle from enrollment to certification.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/apps/genaicourse',
  keywords: 'GenAICourse, AI education platform, tech education LMS, online learning',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={appPageJsonLd({
          title,
          description,
          path: '/apps/genaicourse',
          name: 'GenAICourse',
          applicationCategory: 'Learning',
          applicationUrl: 'https://genaicourse.io',
        })}
      />
      <AppDetailTemplate
        name="GenAICourse"
        tagline="A Learning Management System built for AI and technology education."
        category="Learning"
        status="Live"
        description="GenAICourse is a Learning Management System covering the full student lifecycle — enroll, learn, assess, certify, pay — with an API-first architecture. The platform targets B2C learners with nascent B2B potential."
        highlights={[
          'Full student lifecycle: enrollment through certification',
          'API-first architecture with modern CI/CD',
          'Online generative AI courses with a certificate of completion',
        ]}
        externalUrl="https://genaicourse.io"
      />
    </>
  )
}
