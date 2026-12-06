import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'Rebuix - AI/ML Job Board with a Relevance Score'
const description = 'Rebuix is a job board built exclusively for genuine AI, ML, and GenAI professionals, enforcing a proprietary AI Relevance Score on every listing.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/apps/rebuix',
  keywords: 'Rebuix, AI job board, ML jobs, GenAI careers, AI relevance score',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={appPageJsonLd({
          title,
          description,
          path: '/apps/rebuix',
          name: 'Rebuix',
          applicationCategory: 'HR / Recruiting',
          applicationUrl: 'https://www.rebuix.com',
        })}
      />
      <AppDetailTemplate
        name="Rebuix"
        tagline="The only job board built exclusively for genuine AI, ML, and GenAI professionals."
        category="HR / Recruiting"
        status="Live"
        description="Rebuix enforces a proprietary AI Relevance Score on every listing, filtering out AI-washed job posts so hiring managers and candidates can tell genuine AI/ML roles apart from generic listings dressed up with AI buzzwords."
        highlights={[
          'AI Relevance Score applied to every job listing',
          'Built specifically for AI, ML, and GenAI roles',
          'Live and generating revenue',
        ]}
        externalUrl="https://www.rebuix.com"
      />
    </>
  )
}
