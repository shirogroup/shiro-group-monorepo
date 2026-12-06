import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'Sangra.ai - Shared Infrastructure for AI SaaS Apps'
const description = 'Sangra.ai is a shared-infrastructure platform enabling developers to launch niche AI SaaS apps without rebuilding auth, billing, or AI routing from scratch.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/apps/sangra-ai',
  keywords: 'Sangra.ai, AI app infrastructure, SaaS platform builder, developer tools',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={appPageJsonLd({
          title,
          description,
          path: '/apps/sangra-ai',
          name: 'Sangra.ai',
          applicationCategory: 'Developer Tools',
          applicationUrl: 'https://sangra.ai',
        })}
      />
      <AppDetailTemplate
        name="Sangra.ai"
        tagline="Shared infrastructure for launching niche AI SaaS apps, without rebuilding the basics."
        category="Developer Tools"
        status="Live"
        description="Sangra.ai is an AI App Operating System — a shared-infrastructure platform enabling developers to launch niche AI SaaS apps without rebuilding auth, billing, or AI routing from scratch. It's purpose-built for the consolidation of AI app development onto shared, multi-tenant operating layers."
        highlights={[
          'Shared auth, billing, and AI routing infrastructure',
          'Built for developers launching multiple niche AI apps',
          'Operational beta, live in production',
        ]}
        externalUrl="https://sangra.ai"
      />
    </>
  )
}
