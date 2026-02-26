import { MetadataRoute } from 'next'
import { supabaseAdmin } from '@/lib/supabase-server'
import siteConfig from '@/config/site.config.json'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = siteConfig.website

    // Static pages
    const staticPages: MetadataRoute.Sitemap = [
        { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
        { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
        { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
        { url: `${baseUrl}/legal/privacy-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        { url: `${baseUrl}/legal/terms-of-service`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        { url: `${baseUrl}/legal/cookie-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    ]

    // Dynamic service pages from Supabase
    try {
        const { data: pages } = await supabaseAdmin
            .from('pages')
            .select('slug, created_at')
            .order('created_at', { ascending: false })

        const servicePages: MetadataRoute.Sitemap = (pages || []).map((page) => ({
            url: `${baseUrl}/services/${page.slug}`,
            lastModified: new Date(page.created_at),
            changeFrequency: 'weekly',
            priority: 0.8,
        }))

        // Blog pages
        const { data: blogs } = await supabaseAdmin
            .from('blogs')
            .select('slug, created_at')

        const blogPages: MetadataRoute.Sitemap = (blogs || []).map((blog) => ({
            url: `${baseUrl}/blog/${blog.slug}`,
            lastModified: new Date(blog.created_at),
            changeFrequency: 'weekly',
            priority: 0.7,
        }))

        return [...staticPages, ...servicePages, ...blogPages]
    } catch {
        return staticPages
    }
}
