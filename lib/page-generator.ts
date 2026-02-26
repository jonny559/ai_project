import { supabaseAdmin } from './supabase'
import { generatePageContent, getNextLayoutType } from './ai-generator'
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

export interface BulkGenerateResult {
    success: number
    failed: number
    skipped: number
    errors: string[]
}

// Bulk generate pages with rate limiting and duplicate prevention
export async function bulkGeneratePages(
    progressCallback?: (current: number, total: number, slug: string) => void
): Promise<BulkGenerateResult> {
    const services = getAllServiceSlugs()
    const result: BulkGenerateResult = { success: 0, failed: 0, skipped: 0, errors: [] }
    const usedLayouts: string[] = []

    // Fetch existing slugs to skip duplicates
    const { data: existingPages } = await supabaseAdmin
        .from('pages')
        .select('slug')

    const existingSlugs = new Set(existingPages?.map((p) => p.slug) || [])

    for (let i = 0; i < services.length; i++) {
        const service = services[i]

        progressCallback?.(i + 1, services.length, service.slug)

        // Skip if already exists
        if (existingSlugs.has(service.slug)) {
            result.skipped++
            continue
        }

        try {
            const layoutType = getNextLayoutType(usedLayouts)
            usedLayouts.push(layoutType)

            const content = await generatePageContent({
                slug: service.slug,
                title: service.title,
                category: service.category,
                layoutType,
            })

            await supabaseAdmin.from('pages').insert({
                title: service.title,
                slug: service.slug,
                category: service.category,
                layout_type: layoutType,
                content_json: content,
                meta_title: content.meta.title,
                meta_description: content.meta.description,
            })

            result.success++

            // Rate limit: wait 500ms between AI calls to avoid API limits
            if (i < services.length - 1) {
                await new Promise((r) => setTimeout(r, 500))
            }
        } catch (error) {
            result.failed++
            result.errors.push(`Failed: ${service.slug} – ${error}`)
            console.error(`Failed to generate page for ${service.slug}:`, error)
        }
    }

    return result
}

// Generate or fetch a single page
export async function getOrGeneratePage(slug: string) {
    // 1. Check Supabase
    const { data: existing } = await supabaseAdmin
        .from('pages')
        .select('*')
        .eq('slug', slug)
        .single()

    if (existing) return existing

    // 2. Find service info from menu config
    const services = getAllServiceSlugs()
    const service = services.find((s) => s.slug === slug)

    if (!service) return null

    // 3. Generate via AI
    const content = await generatePageContent({
        slug: service.slug,
        title: service.title,
        category: service.category,
    })

    // 4. Save to Supabase
    const { data: newPage } = await supabaseAdmin
        .from('pages')
        .insert({
            title: service.title,
            slug: service.slug,
            category: service.category,
            layout_type: content.layoutType,
            content_json: content,
            meta_title: content.meta.title,
            meta_description: content.meta.description,
        })
        .select()
        .single()

    return newPage
}
