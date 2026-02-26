import { Metadata } from 'next'
import siteConfig from '@/config/site.config.json'

interface SEOOptions {
    title?: string
    description?: string
    slug?: string
    image?: string
    type?: 'website' | 'article'
    publishedTime?: string
    keywords?: string[]
}

export function generateMetadata(options: SEOOptions = {}): Metadata {
    const {
        title,
        description = siteConfig.seo.defaultDescription,
        slug = '',
        image = siteConfig.seo.openGraphImage,
        type = 'website',
        publishedTime,
        keywords = [],
    } = options

    const pageTitle = title
        ? siteConfig.seo.titleTemplate.replace('%s', title)
        : siteConfig.seo.defaultTitle

    const canonicalUrl = `${siteConfig.website}${slug ? `/${slug}` : ''}`
    const imageUrl = image.startsWith('http') ? image : `${siteConfig.website}${image}`

    return {
        title: pageTitle,
        description,
        keywords: keywords.join(', '),
        authors: [{ name: siteConfig.company, url: siteConfig.website }],
        creator: siteConfig.company,
        publisher: siteConfig.company,
        metadataBase: new URL(siteConfig.website),
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: pageTitle,
            description,
            url: canonicalUrl,
            siteName: siteConfig.company,
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: pageTitle,
                },
            ],
            type,
            ...(publishedTime && { publishedTime }),
        },
        twitter: {
            card: 'summary_large_image',
            title: pageTitle,
            description,
            images: [imageUrl],
            creator: siteConfig.seo.twitterHandle,
            site: siteConfig.seo.twitterHandle,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
    }
}

export function generateServiceSchema(options: {
    name: string
    description: string
    url: string
    provider?: string
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: options.name,
        description: options.description,
        url: options.url,
        provider: {
            '@type': 'Organization',
            name: options.provider || siteConfig.company,
            url: siteConfig.website,
        },
    }
}

export function generateOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: siteConfig.company,
        url: siteConfig.website,
        logo: `${siteConfig.website}${siteConfig.logo}`,
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: siteConfig.phone,
            contactType: 'customer service',
            email: siteConfig.email,
        },
        sameAs: Object.values(siteConfig.social),
    }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    }
}
