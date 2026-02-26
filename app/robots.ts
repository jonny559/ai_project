import { MetadataRoute } from 'next'
import siteConfig from '@/config/site.config.json'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/admin/', '/api/'],
            },
        ],
        sitemap: `${siteConfig.website}/sitemap.xml`,
        host: siteConfig.website,
    }
}
