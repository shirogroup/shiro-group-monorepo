import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  INSIGHT_ARTICLES,
  getInsightBySlug,
  getInsightPath,
} from '@/lib/insights'

const SITE_URL = 'https://www.shirotechnologies.com'

type InsightArticlePageProps = {
  params: { slug: string }
}

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({ slug: article.slug }))
}

export const dynamicParams = false

export function generateMetadata({ params }: InsightArticlePageProps): Metadata {
  const article = getInsightBySlug(params.slug)

  if (!article) {
    return {
      title: 'Insight not found',
    }
  }

  const url = `${SITE_URL}${getInsightPath(article.slug)}`

  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      siteName: 'SHIRO Technologies',
      type: 'article',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
    },
  }
}

export default function InsightArticlePage({ params }: InsightArticlePageProps) {
  const article = getInsightBySlug(params.slug)

  if (!article) {
    notFound()
  }

  const related = INSIGHT_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 3)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    author: {
      '@type': 'Organization',
      name: 'SHIRO Technologies',
    },
    publisher: {
      '@type': 'Organization',
      name: 'SHIRO Technologies LLC',
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}${getInsightPath(article.slug)}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <section className="gradient-hero py-16 md:py-20 text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/insights"
            className="inline-flex items-center text-sm font-semibold text-gray-300 hover:text-white transition-colors mb-6"
          >
            ← Back to Insights
          </Link>
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="bg-shiro-red text-white text-xs font-bold px-3 py-1 rounded-full">
              {article.category}
            </span>
            <span className="text-sm text-gray-300">{article.date}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            {article.title}
          </h1>
          <p className="text-lg md:text-xl text-gray-300">{article.summary}</p>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-shiro-black mb-4">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-lg text-gray-600 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start text-gray-700">
                        <span className="text-shiro-red mr-2">✓</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link
              href="/insights"
              className="text-shiro-red hover:text-shiro-red-dark font-semibold"
            >
              ← Back to Insights
            </Link>
          </div>
        </div>
      </article>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-bold text-shiro-black mb-6">More Insights</h2>
          <div className="grid gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={getInsightPath(item.slug)}
                className="block bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-shiro-red hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-shiro-red text-white text-xs font-bold px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-sm text-gray-500">{item.date}</span>
                </div>
                <h3 className="text-xl font-bold text-shiro-black mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gradient-cta py-16 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Want to Discuss Your AI Strategy?
          </h2>
          <p className="text-lg mb-8 text-gray-200 max-w-2xl mx-auto">
            Let's explore how these trends apply to your specific business challenges and opportunities.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-shiro-red hover:bg-gray-100 px-8 py-4 rounded-md font-bold text-lg transition-all"
          >
            Schedule Consultation
          </Link>
        </div>
      </section>
    </>
  )
}
