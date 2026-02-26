import menuConfig from '@/config/menu.json'

interface ServiceItem {
    label: string
    slug: string
    description: string
    icon: string
}

interface MenuColumn {
    title: string
    icon: string
    color: string
    featured?: boolean
    items: ServiceItem[]
}

// Collect all service slugs from menu config
export function getAllServiceSlugs(): { slug: string; title: string; category: string }[] {
    const services: { slug: string; title: string; category: string }[] = []
        ; (menuConfig.megaMenu.columns as MenuColumn[]).forEach((col) => {
            col.items.forEach((item) => {
                services.push({
                    slug: item.slug,
                    title: item.label,
                    category: col.title,
                })
            })
        })
    return services
}
