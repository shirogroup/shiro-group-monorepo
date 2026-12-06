import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'Mukha.ai - AI-Generated Professional Headshots'
const description = 'Mukha.ai transforms ordinary selfies into studio-quality professional headshots using generative AI, at a fraction of the cost of traditional photography.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/apps/mukha-ai',
  keywords: 'Mukha.ai, AI headshot generator, professional headshots, AI photo generation',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={appPageJsonLd({
          title,
          description,
          path: '/apps/mukha-ai',
          name: 'Mukha.ai',
          applicationCategory: 'Creative AI',
          applicationUrl: 'https://www.mukha.ai',
        })}
      />
      <AppDetailTemplate
        name="Mukha.ai"
        tagline="Studio-quality professional headshots from your selfies, in as fast as 15 minutes."
        category="Creative AI"
        status="Live"
        description="Mukha.ai turns selfies into studio-quality professional headshots. Upload 6–20 clear selfies from different angles. Quick Starter packs are ready in as fast as 15 minutes, and full packs in under 60 minutes."
        highlights={[
          'Upload 6–20 clear selfies from different angles',
          'Ready in as fast as 15 minutes; full packs under 60 minutes',
          'Live, revenue-generating production application',
        ]}
        externalUrl="https://www.mukha.ai"
      />
    </>
  )
}
