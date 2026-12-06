import JsonLd from '@/components/JsonLd'
import { pageMetadata, webPageJsonLd } from '@/lib/seo'

const title = 'CloudSourceHRM - Cloud-Based HR Management for Recruiting Teams'
const description = 'CloudSourceHRM is a cloud-based human resource and applicant tracking platform built for modern recruiting teams.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/cloudsourcehrm',
  keywords: 'HR management software, applicant tracking system, cloud HR platform, CloudSourceHRM',
})

export default function Page() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ title, description, path: '/cloudsourcehrm' })} />
      <div>Coming Soon</div>
    </>
  )
}
