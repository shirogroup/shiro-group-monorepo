import AppDetailTemplate from '@/components/AppDetailTemplate'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'Revalidate.ai - Real-Time Email Verification'
const description = 'Revalidate.ai verifies email addresses in real time — syntax, DNS/MX, SMTP, disposable, role-based, and catch-all checks — to protect sender reputation.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/apps/revalidate',
  keywords: 'Revalidate.ai, email validation, email verification, sender reputation, SMTP check',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={appPageJsonLd({
          title,
          description,
          path: '/apps/revalidate',
          name: 'Revalidate.ai',
          applicationCategory: 'HR / Recruiting',
          applicationUrl: 'https://revalidate.ai',
        })}
      />
      <AppDetailTemplate
        name="Revalidate.ai"
        tagline="Real-time email verification to protect sender reputation."
        category="HR / Recruiting"
        status="Live"
        description="Revalidate.ai checks an email address in real time: syntax, DNS/MX, SMTP, disposable, role-based, and catch-all. The live site presents it as a deliverability tool for sender reputation, including marketing teams and campaigns, with pay-as-you-go credits rather than a monthly subscription."
        highlights={[
          'Syntax, DNS/MX, SMTP, disposable, role-based, and catch-all checks',
          'Free tier and pay-as-you-go credit packs',
          'No monthly subscription required',
        ]}
        externalUrl="https://revalidate.ai"
      />
    </>
  )
}
