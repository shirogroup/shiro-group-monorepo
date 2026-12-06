import type { Metadata } from 'next'
import { CATALOG_APPS } from '@/lib/catalog'

export const SITE_URL = 'https://www.shiroapps.com'

type PageMetaInput = {
  title: string
  description: string
  path: string
  keywords?: string
}

export function pageMetadata({ title, description, path, keywords }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'ShiroApps',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'ShiroApps',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/twitter-image'],
    },
  }
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    name: 'ShiroApps',
    url: SITE_URL,
  }
}

export function webPageJsonLd({
  title,
  description,
  path,
  type = 'WebPage',
}: {
  title: string
  description: string
  path: string
  type?: 'WebPage' | 'ContactPage'
}) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: title,
    description,
    url: `${SITE_URL}${path}`,
    isPartOf: websiteNode(),
  }
}

export function appPageJsonLd({
  title,
  description,
  path,
  name,
  applicationCategory,
  applicationUrl,
  offers,
}: {
  title: string
  description: string
  path: string
  name: string
  applicationCategory: string
  applicationUrl: string
  offers?: { name: string; price: string; description?: string }[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: `${SITE_URL}${path}`,
    isPartOf: websiteNode(),
    mainEntity: {
      '@type': 'SoftwareApplication',
      name,
      description,
      applicationCategory,
      url: applicationUrl,
      ...(offers
        ? {
            offers: offers.map((offer) => ({
              '@type': 'Offer',
              name: offer.name,
              price: offer.price,
              priceCurrency: 'USD',
              ...(offer.description ? { description: offer.description } : {}),
            })),
          }
        : {}),
    },
  }
}

export function appsCollectionJsonLd(title: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: `${SITE_URL}/apps`,
    isPartOf: websiteNode(),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: CATALOG_APPS.length,
      itemListElement: CATALOG_APPS.map((app, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: app.name,
          description: app.desc,
          applicationCategory: app.tag,
          url: `${SITE_URL}${app.href}`,
        },
      })),
    },
  }
}
