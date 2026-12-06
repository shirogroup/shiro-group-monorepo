import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'AICourseHubPro - AI Skills Courses for Non-Technical Professionals'
const description = 'AICourseHubPro is an AI-powered workplace learning platform helping non-technical professionals build AI skills through courses and assessments.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/apps/aicoursehubpro',
  keywords: 'AICourseHubPro, AI skills training, workplace learning, AI courses',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={appPageJsonLd({
          title,
          description,
          path: '/apps/aicoursehubpro',
          name: 'AICourseHubPro',
          applicationCategory: 'Learning',
          applicationUrl: 'https://aicoursehubpro.com',
        })}
      />
      <AppDetailTemplate
        name="AICourseHubPro"
        tagline="AI skills courses for non-technical professionals."
        category="Learning"
        status="Live"
        description="AICourseHubPro is a B2C online learning marketplace purpose-built for AI skill adoption among non-technical professionals — HR, operations, marketing, government, and non-profit workers. The platform delivers structured, text-based courses, assessments, and verifiable completion certificates."
        highlights={[
          'MCQ assessments and verifiable completion certificates',
          'One-time pricing per course, differentiated from subscription competitors',
        ]}
        externalUrl="https://aicoursehubpro.com"
      />
    </>
  )
}
