import { PageContentJson } from '@/lib/supabase'
import { HeroSection } from './sections/HeroSection'
import { TwoColumnSection } from './sections/TwoColumnSection'
import { StatsSection } from './sections/StatsSection'
import { FeaturesGrid } from './sections/FeaturesGrid'
import { FAQSection } from './sections/FAQSection'
import { CTA } from './CTA'

interface DynamicRendererProps {
    content: PageContentJson
}

export function DynamicRenderer({ content }: DynamicRendererProps) {
    const { sections, layoutType } = content

    return (
        <div className={`dynamic-page layout-${layoutType}`}>
            {sections.map((section, idx) => {
                const data = section.data as Record<string, unknown>

                switch (section.type) {
                    case 'hero':
                        return (
                            <HeroSection
                                key={idx}
                                headline={data.headline as string}
                                subheadline={data.subheadline as string}
                                ctaText={data.ctaText as string}
                                ctaHref={(data.ctaHref as string) || '/contact'}
                                badge={data.badge as string}
                            />
                        )

                    case 'two-column':
                        return (
                            <TwoColumnSection
                                key={idx}
                                eyebrow={data.eyebrow as string}
                                headline={data.headline as string}
                                body={data.body as string}
                                bullets={data.bullets as string[]}
                                imageUrl={data.imageUrl as string}
                                imageAlt={data.imageAlt as string}
                                reverse={!!data.reverse}
                            />
                        )

                    case 'stats': {
                        const statsData = data as { title?: string; subtitle?: string; stats: { value: string; label: string; icon?: string }[] }
                        return (
                            <StatsSection
                                key={idx}
                                title={statsData.title}
                                subtitle={statsData.subtitle}
                                stats={statsData.stats}
                            />
                        )
                    }

                    case 'features-grid': {
                        const featData = data as { title?: string; subtitle?: string; features: { icon?: string; title: string; description: string }[] }
                        return (
                            <FeaturesGrid
                                key={idx}
                                title={featData.title}
                                subtitle={featData.subtitle}
                                features={featData.features}
                            />
                        )
                    }

                    case 'faq': {
                        const faqData = data as { title?: string; items: { q: string; a: string }[] }
                        return (
                            <FAQSection
                                key={idx}
                                title={faqData.title}
                                items={faqData.items}
                            />
                        )
                    }

                    case 'cta': {
                        const ctaData = data as { headline?: string; subheadline?: string; primaryCta?: string; primaryHref?: string; secondaryCta?: string; secondaryHref?: string }
                        return (
                            <CTA
                                key={idx}
                                headline={ctaData.headline}
                                subheadline={ctaData.subheadline}
                                primaryCta={ctaData.primaryCta}
                                primaryHref={ctaData.primaryHref}
                                secondaryCta={ctaData.secondaryCta}
                                secondaryHref={ctaData.secondaryHref}
                                variant={idx === sections.length - 1 ? 'orange' : 'dark'}
                            />
                        )
                    }

                    default:
                        return null
                }
            })}
        </div>
    )
}
