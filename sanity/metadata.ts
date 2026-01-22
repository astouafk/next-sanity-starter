import { Metadata } from 'next'
import { siteConfig } from '@/config/site'

interface CreateMetadataProps {
  title?: string
  description?: string
  image?: string
  noIndex?: boolean
  pathname?: string
}

export function createMetadata({
  title,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  noIndex = false,
  pathname = '',
}: CreateMetadataProps = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name
  const url = pathname ? `${siteConfig.url}${pathname}` : siteConfig.url
  const imageUrl = image.startsWith('http') ? image : `${siteConfig.url}${image}`

  return {
    title: fullTitle,
    description,
    generator: 'v0.app',
    applicationName: siteConfig.name,
    keywords: [
      'IT Manager',
      'Digital Transformation',
      'Cloud Architecture',
      'Team Leadership',
      'Strategic Planning',
      'Technology Leadership',
    ],
    authors: [
      {
        name: siteConfig.creator.name,
      },
    ],
    creator: siteConfig.creator.name,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [imageUrl],
      creator: '@digitalleader', // À remplacer par ton vrai handle Twitter
    },
    icons: {
      icon: [
        {
          url: '/icon-light-32x32.png',
          media: '(prefers-color-scheme: light)',
        },
        {
          url: '/icon-dark-32x32.png',
          media: '(prefers-color-scheme: dark)',
        },
        {
          url: '/icon.svg',
          type: 'image/svg+xml',
        },
      ],
      apple: '/apple-icon.png',
    },
    metadataBase: new URL(siteConfig.url),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  }
}