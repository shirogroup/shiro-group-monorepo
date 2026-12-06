import JsonLd from '@/components/JsonLd'
import { pageMetadata, webPageJsonLd } from '@/lib/seo'

const title = 'ResumeBlast - AI-Powered Resume Distribution to Recruiters'
const description = 'ResumeBlast automates resume distribution to a verified recruiter database via AI-analyzed, multi-wave email campaigns.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/resumeblast',
  keywords: 'resume distribution, recruiter outreach, job application automation, ResumeBlast',
})

export default function Page() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ title, description, path: '/resumeblast' })} />
      <div>Coming Soon</div>
    </>
  )
}
