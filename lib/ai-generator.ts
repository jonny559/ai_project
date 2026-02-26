import { PageContentJson } from './supabase'

const LAYOUT_TYPES = ['story', 'grid', 'split', 'dark-ai', 'case-study', 'minimal'] as const

interface AIGeneratorOptions {
    slug: string
    title: string
    category: string
    layoutType?: string
}

// Multi-provider AI content generator with fallback chain
export async function generatePageContent(options: AIGeneratorOptions): Promise<PageContentJson> {
    const { slug, title, category, layoutType } = options
    const selectedLayout = layoutType || LAYOUT_TYPES[Math.floor(Math.random() * LAYOUT_TYPES.length)]

    const prompt = buildPrompt({ slug, title, category, layoutType: selectedLayout })

    // Try providers in order: OpenRouter → Gemini → Grok → fallback
    try {
        if (process.env.OPENROUTER_API_KEY) {
            return await callOpenRouter(prompt)
        }
    } catch (e) {
        console.warn('OpenRouter failed, trying Gemini...', e)
    }

    try {
        if (process.env.GEMINI_API_KEY) {
            return await callGemini(prompt)
        }
    } catch (e) {
        console.warn('Gemini failed, trying Grok...', e)
    }

    try {
        if (process.env.GROK_API_KEY) {
            return await callGrok(prompt)
        }
    } catch (e) {
        console.warn('Grok failed, using fallback template...', e)
    }

    // Deterministic fallback so pages always render
    return buildFallbackContent({ slug, title, category, layoutType: selectedLayout })
}

function buildPrompt(options: { slug: string; title: string; category: string; layoutType: string }): string {
    const { title, category, layoutType } = options
    return `You are an expert SEO content writer and UI designer.

Generate a complete page content JSON for a digital marketing agency page about "${title}" (Category: ${category}).

Rules:
- Layout type must be: "${layoutType}"
- Do NOT use generic headings like "Introduction" or "Overview"
- Mix storytelling, stats, bullets, and real examples
- Include strong CTAs and FAQs
- Vary tone: confident, data-driven, results-focused
- Generate realistic stats (percentages, ROI numbers, timeframes)
- Response MUST be valid JSON only, no markdown

Required JSON structure:
{
  "meta": {
    "title": "SEO optimized title (60 chars max)",
    "description": "Compelling meta description (155 chars max)"
  },
  "layoutType": "${layoutType}",
  "sections": [
    {
      "type": "hero",
      "data": {
        "headline": "Bold, punchy headline",
        "subheadline": "Supporting statement with value prop",
        "ctaText": "Call to action text",
        "ctaHref": "/contact",
        "badge": "Short badge text"
      }
    },
    {
      "type": "stats",
      "data": {
        "title": "Results that speak",
        "stats": [
          { "value": "X%", "label": "Stat label", "icon": "trending-up" },
          { "value": "X+", "label": "Stat label", "icon": "users" },
          { "value": "$XM", "label": "Stat label", "icon": "dollar-sign" },
          { "value": "Xs", "label": "Stat label", "icon": "clock" }
        ]
      }
    },
    {
      "type": "two-column",
      "data": {
        "eyebrow": "Why Choose Us",
        "headline": "Section headline",
        "body": "2-3 paragraphs of engaging content about this service",
        "bullets": ["Key benefit 1", "Key benefit 2", "Key benefit 3", "Key benefit 4"],
        "imageAlt": "Service image description",
        "imageUrl": "/images/service-placeholder.jpg",
        "reverse": false
      }
    },
    {
      "type": "features-grid",
      "data": {
        "title": "What We Deliver",
        "subtitle": "Comprehensive solutions tailored to your goals",
        "features": [
          { "icon": "zap", "title": "Feature 1", "description": "Feature description" },
          { "icon": "target", "title": "Feature 2", "description": "Feature description" },
          { "icon": "bar-chart", "title": "Feature 3", "description": "Feature description" },
          { "icon": "shield", "title": "Feature 4", "description": "Feature description" },
          { "icon": "globe", "title": "Feature 5", "description": "Feature description" },
          { "icon": "cpu", "title": "Feature 6", "description": "Feature description" }
        ]
      }
    },
    {
      "type": "faq",
      "data": {
        "title": "Common Questions About ${title}",
        "items": [
          { "q": "Realistic question 1?", "a": "Detailed answer 1" },
          { "q": "Realistic question 2?", "a": "Detailed answer 2" },
          { "q": "Realistic question 3?", "a": "Detailed answer 3" },
          { "q": "Realistic question 4?", "a": "Detailed answer 4" },
          { "q": "Realistic question 5?", "a": "Detailed answer 5" }
        ]
      }
    },
    {
      "type": "cta",
      "data": {
        "headline": "Strong closing CTA headline",
        "subheadline": "Urgency-driven supporting text",
        "primaryCta": "Get Started Today",
        "primaryHref": "/contact",
        "secondaryCta": "View Case Studies",
        "secondaryHref": "/blog"
      }
    }
  ]
}`
}

async function callOpenRouter(prompt: string): Promise<PageContentJson> {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'https://thegetnow.com',
        },
        body: JSON.stringify({
            model: 'google/gemini-flash-1.5',
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
            max_tokens: 3000,
        }),
    })

    if (!res.ok) throw new Error(`OpenRouter API error: ${res.status}`)
    const data = await res.json()
    return JSON.parse(data.choices[0].message.content)
}

async function callGemini(prompt: string): Promise<PageContentJson> {
    const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    responseMimeType: 'application/json',
                    maxOutputTokens: 3000,
                },
            }),
        }
    )

    if (!res.ok) throw new Error(`Gemini API error: ${res.status}`)
    const data = await res.json()
    const text = data.candidates[0].content.parts[0].text
    return JSON.parse(text)
}

async function callGrok(prompt: string): Promise<PageContentJson> {
    const res = await fetch('https://api.x.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${process.env.GROK_API_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: 'grok-beta',
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
            max_tokens: 3000,
        }),
    })

    if (!res.ok) throw new Error(`Grok API error: ${res.status}`)
    const data = await res.json()
    return JSON.parse(data.choices[0].message.content)
}

function buildFallbackContent(options: {
    slug: string
    title: string
    category: string
    layoutType: string
}): PageContentJson {
    const { title, category, layoutType } = options
    return {
        meta: {
            title: `${title} – Expert ${category} Services | TheGetNow`,
            description: `Discover TheGetNow's ${title} services. We deliver measurable results through cutting-edge strategies, AI-driven automation, and proven execution.`,
        },
        layoutType: layoutType as PageContentJson['layoutType'],
        sections: [
            {
                type: 'hero',
                data: {
                    headline: `${title} That Actually Works`,
                    subheadline: `Stop guessing. Start growing. Our ${title} service is engineered for measurable ROI.`,
                    ctaText: 'Get a Free Strategy Call',
                    ctaHref: '/contact',
                    badge: `${category} Expert`,
                },
            },
            {
                type: 'stats',
                data: {
                    title: 'Results We Deliver',
                    stats: [
                        { value: '340%', label: 'Average ROI Increase', icon: 'trending-up' },
                        { value: '500+', label: 'Happy Clients', icon: 'users' },
                        { value: '$12M+', label: 'Revenue Generated', icon: 'dollar-sign' },
                        { value: '48h', label: 'Average Turnaround', icon: 'clock' },
                    ],
                },
            },
            {
                type: 'two-column',
                data: {
                    eyebrow: 'Why TheGetNow',
                    headline: `The ${title} Approach That Sets You Apart`,
                    body: `Our ${title} service is built on data, creativity, and relentless optimization. We don't do cookie-cutter — every strategy is engineered for your specific goals, audience, and competitive landscape.\n\nWith TheGetNow, you get a team of specialists who live and breathe ${category}. We combine AI-powered insights with battle-tested execution to deliver results that compound over time.`,
                    bullets: [
                        'AI-powered strategy and execution',
                        `Dedicated ${category} specialists`,
                        'Real-time reporting and analytics',
                        '30-day results guarantee',
                    ],
                    imageAlt: `${title} service`,
                    imageUrl: '/images/service-placeholder.jpg',
                    reverse: false,
                },
            },
            {
                type: 'features-grid',
                data: {
                    title: 'What You Get',
                    subtitle: 'A complete, battle-tested system for growth',
                    features: [
                        { icon: 'zap', title: 'Fast Execution', description: 'Launch campaigns in 48 hours, not weeks.' },
                        { icon: 'target', title: 'Precision Targeting', description: 'Reach your ideal customers at the right moment.' },
                        { icon: 'bar-chart', title: 'Data-Driven', description: 'Every decision backed by real analytics.' },
                        { icon: 'shield', title: 'Risk-Free Start', description: '30-day money-back guarantee on all services.' },
                        { icon: 'globe', title: 'Scalable System', description: 'Built to grow with your business.' },
                        { icon: 'cpu', title: 'AI-Powered', description: 'Cutting-edge AI tools for maximum efficiency.' },
                    ],
                },
            },
            {
                type: 'faq',
                data: {
                    title: `Common Questions About ${title}`,
                    items: [
                        { q: `How quickly can I see results from ${title}?`, a: 'Most clients see measurable results within 30-60 days, with significant ROI gains by month three.' },
                        { q: `How much does ${title} cost?`, a: 'Pricing is customized based on your goals, market, and scale. We offer packages starting from entry-level to enterprise.' },
                        { q: `Do I need any existing setup to get started?`, a: 'No. We handle everything from strategy to execution. Just bring your goals — we\'ll handle the rest.' },
                        { q: `What makes TheGetNow different?`, a: 'We combine AI-powered tools with human expertise and a relentless focus on ROI. No fluff, just results.' },
                        { q: `Can I track my campaign performance in real time?`, a: 'Absolutely. You get access to a live dashboard showing your key metrics 24/7.' },
                    ],
                },
            },
            {
                type: 'cta',
                data: {
                    headline: 'Ready to Execute Growth?',
                    subheadline: 'Join 500+ businesses growing with TheGetNow. First strategy call is free.',
                    primaryCta: 'Book Your Free Call',
                    primaryHref: '/contact',
                    secondaryCta: 'See Our Work',
                    secondaryHref: '/blog',
                },
            },
        ],
    }
}

export function getNextLayoutType(usedLayouts: string[]): string {
    const available = LAYOUT_TYPES.filter(l => !usedLayouts.includes(l))
    if (available.length === 0) return LAYOUT_TYPES[Math.floor(Math.random() * LAYOUT_TYPES.length)]
    return available[Math.floor(Math.random() * available.length)]
}
