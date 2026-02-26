import { notFound } from 'next/navigation'
import { DynamicRenderer } from '@/components/DynamicRenderer'
import { getOrGeneratePage } from '@/lib/page-generator'
import { getAllServiceSlugs } from '@/lib/page-generator'
import { generateMetadata as genMeta, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import type { Metadata } from 'next'
import Script from 'next/script'
import siteConfig from '@/config/site.config.json'

interface PageProps {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const page = await getOrGeneratePage(slug)

    if (!page) return genMeta({ title: 'Page Not Found' })

    return genMeta({
        title: page.meta_title || page.title,
        description: page.meta_description,
        slug: `services/${slug}`,
    })
}

export async function generateStaticParams() {
    const services = getAllServiceSlugs()
    return services.map((s) => ({ slug: s.slug }))
}

export default async function ServicePage({ params }: PageProps) {
    const { slug } = await params
    const page = await getOrGeneratePage(slug)

    if (!page) notFound()

    const serviceSchema = generateServiceSchema({
        name: page.title,
        description: page.meta_description,
        url: `${siteConfig.website}/services/${slug}`,
    })

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteConfig.website },
        { name: 'Services', url: `${siteConfig.website}/services` },
        { name: page.title, url: `${siteConfig.website}/services/${slug}` },
    ])

    return (
        <>
            <Script id="service-schema" type="application/ld+json">
                {JSON.stringify(serviceSchema)}
            </Script>
            <Script id="breadcrumb-schema" type="application/ld+json">
                {JSON.stringify(breadcrumbSchema)}
            </Script>
            <DynamicRenderer content={page.content_json} />
        </>
    )
}

export const dynamic = 'force-dynamic'
export const revalidate = 3600
