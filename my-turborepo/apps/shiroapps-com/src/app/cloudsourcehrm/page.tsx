import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'CloudSourceHRM - Cloud-Based HR Management for Recruiting Teams'
const description = 'CloudSourceHRM is a state-of-the-art staffing and recruitment platform built specifically for staffing companies.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/cloudsourcehrm',
  keywords: 'CloudSourceHRM, staffing platform, recruitment software, email campaigns, candidate hotlists',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={appPageJsonLd({
          title,
          description,
          path: '/cloudsourcehrm',
          name: 'CloudSourceHRM',
          applicationCategory: 'HR / Recruiting',
          applicationUrl: 'https://cloudsourcehrm.us',
        })}
      />
      <AppDetailTemplate
        name="CloudSourceHRM"
        tagline="Everything Staffing. One Platform."
        category="HR / Recruiting"
        status="Live"
        description="CloudSourceHRM is a state-of-the-art staffing and recruitment platform built specifically for staffing companies. Stop juggling job emails, vendor threads, and scattered contact lists — and start running your entire outreach operation from a single, unified workspace."
        highlights={[
          'Email campaigns with delivery, open, and bounce tracking',
          'Candidate hotlists and a platform contact database',
          'Free to start, no credit card required. Standard plan is $95/mo',
        ]}
        externalUrl="https://cloudsourcehrm.us"
      />
    </>
  )
}
